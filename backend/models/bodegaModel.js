const fs = require('fs')
const path = require('path')
const db = require('../utils/db')
const bcrypt = require('bcryptjs')

const UPLOAD_DIR = path.join(__dirname, '../uploads/bodega')

function ensureUploadDir () {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true })
  }
}

function phoneDigits (value) {
  return String(value || '').replace(/\D/g, '')
}

async function findUsuarioByEmailOrPhone (client, email, telefono) {
  if (email) {
    const r = await client.query(
      'SELECT * FROM usuarios WHERE LOWER(email) = LOWER($1) LIMIT 1',
      [String(email).trim()]
    )
    if (r.rows[0]) return r.rows[0]
  }
  const digits = phoneDigits(telefono)
  if (digits) {
    const last9 = digits.slice(-9)
    const r = await client.query(
      `SELECT * FROM usuarios
       WHERE regexp_replace(COALESCE(telefono, ''), '[^0-9]', '', 'g') = $1
          OR regexp_replace(COALESCE(telefono, ''), '[^0-9]', '', 'g') = $2
       LIMIT 1`,
      [digits, last9]
    )
    if (r.rows[0]) return r.rows[0]
  }
  return null
}

async function getClienteByUsuarioId (usuarioId) {
  const r = await db.query(
    `SELECT bc.*, u.nombre, u.email, u.telefono, u.tipo
     FROM bodega_clientes bc
     JOIN usuarios u ON u.id = bc.usuario_id
     WHERE bc.usuario_id = $1
     LIMIT 1`,
    [usuarioId]
  )
  return r.rows[0] || null
}

async function getClienteById (clienteId) {
  const r = await db.query(
    `SELECT bc.*, u.nombre, u.email, u.telefono, u.tipo
     FROM bodega_clientes bc
     JOIN usuarios u ON u.id = bc.usuario_id
     WHERE bc.id = $1
     LIMIT 1`,
    [clienteId]
  )
  return r.rows[0] || null
}

async function listClientes ({ busqueda = '', activo = 'todos', page = 1, limit = 20 } = {}) {
  const offset = (page - 1) * limit
  const filters = []
  const params = []
  let n = 0

  if (activo === 'activos') {
    filters.push(`bc.activo = $${++n}`)
    params.push(true)
  } else if (activo === 'inactivos') {
    filters.push(`bc.activo = $${++n}`)
    params.push(false)
  }

  if (busqueda) {
    filters.push(`(u.nombre ILIKE $${++n} OR u.email ILIKE $${++n} OR u.telefono ILIKE $${++n} OR bc.rut ILIKE $${++n})`)
    const term = `%${busqueda}%`
    params.push(term, term, term, term)
  }

  const where = filters.length ? `WHERE ${filters.join(' AND ')}` : ''

  const listSql = `
    SELECT bc.id, bc.usuario_id, bc.rut, bc.direccion, bc.notas, bc.activo,
           bc.creado_en, u.nombre, u.email, u.telefono,
           (SELECT COUNT(*)::int FROM bodega_items i WHERE i.cliente_id = bc.id AND i.estado = 'almacenado') AS items_count,
           (SELECT COUNT(*)::int FROM bodega_cuotas c WHERE c.cliente_id = bc.id AND c.estado IN ('pendiente','mora')) AS cuotas_pendientes
    FROM bodega_clientes bc
    JOIN usuarios u ON u.id = bc.usuario_id
    ${where}
    ORDER BY bc.creado_en DESC
    LIMIT $${++n} OFFSET $${++n}
  `
  params.push(parseInt(limit, 10), offset)

  const countSql = `
    SELECT COUNT(*)::int AS total
    FROM bodega_clientes bc
    JOIN usuarios u ON u.id = bc.usuario_id
    ${where}
  `

  const [listRes, countRes] = await Promise.all([
    db.query(listSql, params),
    db.query(countSql, params.slice(0, -2))
  ])

  return {
    clientes: listRes.rows,
    pagination: {
      currentPage: parseInt(page, 10),
      totalItems: countRes.rows[0].total,
      totalPages: Math.ceil(countRes.rows[0].total / limit) || 1,
      itemsPerPage: parseInt(limit, 10)
    }
  }
}

async function createCliente ({
  nombre,
  email,
  telefono,
  password,
  rut,
  direccion,
  notas
}) {
  const client = await db.pool.connect()
  try {
    await client.query('BEGIN')

    const emailNorm = email ? String(email).trim() : null
    const telNorm = telefono ? String(telefono).trim() : null
    const existing = await findUsuarioByEmailOrPhone(client, emailNorm, telNorm)
    let usuario
    let vinculadoExistente = false

    if (existing) {
      const alreadyBodega = await client.query(
        'SELECT id FROM bodega_clientes WHERE usuario_id = $1 LIMIT 1',
        [existing.id]
      )
      if (alreadyBodega.rows[0]) {
        const err = new Error('Ya existe un cliente de bodega con este email o teléfono')
        err.status = 409
        throw err
      }

      // Reutilizar usuario existente (p. ej. cliente de fletes) y activar portal bodega
      const hashed = await bcrypt.hash(password, 10)
      const upd = await client.query(
        `UPDATE usuarios
         SET nombre = COALESCE(NULLIF($1, ''), nombre),
             email = COALESCE(NULLIF($2, ''), email),
             telefono = COALESCE(NULLIF($3, ''), telefono),
             password = $4,
             tipo = 'cliente_bodega',
             actualizado_en = NOW()
         WHERE id = $5
         RETURNING id, nombre, email, telefono, tipo`,
        [nombre || null, emailNorm, telNorm, hashed, existing.id]
      )
      usuario = upd.rows[0]
      vinculadoExistente = true
    } else {
      const hashed = await bcrypt.hash(password, 10)
      const userRes = await client.query(
        `INSERT INTO usuarios (nombre, email, telefono, password, tipo, creado_en)
         VALUES ($1, $2, $3, $4, 'cliente_bodega', NOW())
         RETURNING id, nombre, email, telefono, tipo`,
        [nombre, emailNorm, telNorm, hashed]
      )
      usuario = userRes.rows[0]
    }

    const clienteRes = await client.query(
      `INSERT INTO bodega_clientes (usuario_id, rut, direccion, notas, activo)
       VALUES ($1, $2, $3, $4, TRUE)
       RETURNING *`,
      [usuario.id, rut || null, direccion || null, notas || null]
    )

    await client.query('COMMIT')
    return {
      id: clienteRes.rows[0].id,
      usuario_id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      telefono: usuario.telefono,
      tipo: 'cliente_bodega',
      rut: clienteRes.rows[0].rut,
      direccion: clienteRes.rows[0].direccion,
      notas: clienteRes.rows[0].notas,
      activo: clienteRes.rows[0].activo,
      creado_en: clienteRes.rows[0].creado_en,
      vinculado_existente: vinculadoExistente
    }
  } catch (e) {
    await client.query('ROLLBACK')
    if (e.code === '23505') {
      const err = new Error('Ya existe un usuario con este email o teléfono')
      err.status = 409
      throw err
    }
    throw e
  } finally {
    client.release()
  }
}

async function updateCliente (clienteId, payload) {
  const cliente = await getClienteById(clienteId)
  if (!cliente) {
    const err = new Error('Cliente de bodega no encontrado')
    err.status = 404
    throw err
  }

  const client = await db.pool.connect()
  try {
    await client.query('BEGIN')

    const {
      nombre,
      email,
      telefono,
      password,
      rut,
      direccion,
      notas,
      activo
    } = payload

    if (nombre || email !== undefined || telefono !== undefined || password) {
      const sets = []
      const params = []
      let n = 0
      if (nombre) {
        sets.push(`nombre = $${++n}`)
        params.push(nombre)
      }
      if (email !== undefined) {
        sets.push(`email = $${++n}`)
        params.push(email || null)
      }
      if (telefono !== undefined) {
        sets.push(`telefono = $${++n}`)
        params.push(telefono || null)
      }
      if (password) {
        const hashed = await bcrypt.hash(password, 10)
        sets.push(`password = $${++n}`)
        params.push(hashed)
      }
      sets.push(`actualizado_en = NOW()`)
      params.push(cliente.usuario_id)
      await client.query(
        `UPDATE usuarios SET ${sets.join(', ')} WHERE id = $${++n}`,
        params
      )
    }

    await client.query(
      `UPDATE bodega_clientes
       SET rut = COALESCE($1, rut),
           direccion = COALESCE($2, direccion),
           notas = COALESCE($3, notas),
           activo = COALESCE($4, activo),
           actualizado_en = NOW()
       WHERE id = $5`,
      [
        rut !== undefined ? rut : null,
        direccion !== undefined ? direccion : null,
        notas !== undefined ? notas : null,
        typeof activo === 'boolean' ? activo : null,
        clienteId
      ]
    )

    await client.query('COMMIT')
    return getClienteById(clienteId)
  } catch (e) {
    await client.query('ROLLBACK')
    throw e
  } finally {
    client.release()
  }
}

async function saveFotoFromBase64 (itemId, dataUrl, caption) {
  ensureUploadDir()
  const match = String(dataUrl || '').match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/)
  if (!match) {
    const err = new Error('Foto inválida (se espera data URL base64)')
    err.status = 400
    throw err
  }
  const ext = match[1].split('/')[1].replace('jpeg', 'jpg')
  const filename = `item-${itemId}-${Date.now()}.${ext}`
  const filepath = path.join(UPLOAD_DIR, filename)
  fs.writeFileSync(filepath, Buffer.from(match[2], 'base64'))
  const url = `/uploads/bodega/${filename}`
  const r = await db.query(
    `INSERT INTO bodega_item_fotos (item_id, url, caption) VALUES ($1, $2, $3) RETURNING *`,
    [itemId, url, caption || null]
  )
  return r.rows[0]
}

module.exports = {
  getClienteByUsuarioId,
  getClienteById,
  listClientes,
  createCliente,
  updateCliente,
  saveFotoFromBase64,
  UPLOAD_DIR
}
