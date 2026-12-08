const express = require('express')
const router = express.Router()
const db = require('../utils/db')
const bodegaModel = require('../models/bodegaModel')

function httpError (res, err) {
  const status = err.status || 500
  console.error('❌ [bodega]', err.message || err)
  return res.status(status).json({ error: err.message || 'Error interno' })
}

async function requireClienteFromUsuario (usuarioId) {
  const cliente = await bodegaModel.getClienteByUsuarioId(usuarioId)
  if (!cliente) {
    const err = new Error('No eres un cliente de bodega')
    err.status = 403
    throw err
  }
  if (!cliente.activo) {
    const err = new Error('Cuenta de bodega inactiva')
    err.status = 403
    throw err
  }
  return cliente
}

// ─── Admin: resumen ───────────────────────────────────────────
router.get('/admin/bodega/stats', async (req, res) => {
  try {
    const [bodegas, clientes, items, cuotas, contratos] = await Promise.all([
      db.query('SELECT COUNT(*)::int AS total FROM bodegas WHERE activo = TRUE'),
      db.query('SELECT COUNT(*)::int AS total FROM bodega_clientes WHERE activo = TRUE'),
      db.query("SELECT COUNT(*)::int AS total FROM bodega_items WHERE estado = 'almacenado'"),
      db.query("SELECT COUNT(*)::int AS total FROM bodega_cuotas WHERE estado IN ('pendiente','mora')"),
      db.query("SELECT COUNT(*)::int AS total FROM bodega_contratos WHERE estado = 'activo'")
    ])
    res.json({
      bodegasActivas: bodegas.rows[0].total,
      clientesActivos: clientes.rows[0].total,
      itemsAlmacenados: items.rows[0].total,
      cuotasPendientes: cuotas.rows[0].total,
      contratosActivos: contratos.rows[0].total
    })
  } catch (err) {
    httpError(res, err)
  }
})

// ─── Admin: bodegas (sedes) ───────────────────────────────────
router.get('/admin/bodega/bodegas', async (req, res) => {
  try {
    const r = await db.query(
      `SELECT b.*,
        (SELECT COUNT(*)::int FROM bodega_contratos c WHERE c.bodega_id = b.id AND c.estado = 'activo') AS contratos_activos
       FROM bodegas b
       ORDER BY b.creado_en DESC`
    )
    res.json({ bodegas: r.rows })
  } catch (err) {
    httpError(res, err)
  }
})

router.post('/admin/bodega/bodegas', async (req, res) => {
  try {
    const { nombre, direccion, capacidad_m3, notas, activo = true } = req.body
    if (!nombre) return res.status(400).json({ error: 'Nombre obligatorio' })
    const r = await db.query(
      `INSERT INTO bodegas (nombre, direccion, capacidad_m3, notas, activo)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [nombre, direccion || null, capacidad_m3 || null, notas || null, !!activo]
    )
    res.status(201).json({ bodega: r.rows[0] })
  } catch (err) {
    httpError(res, err)
  }
})

router.put('/admin/bodega/bodegas/:id', async (req, res) => {
  try {
    const { nombre, direccion, capacidad_m3, notas, activo } = req.body
    const r = await db.query(
      `UPDATE bodegas SET
         nombre = COALESCE($1, nombre),
         direccion = COALESCE($2, direccion),
         capacidad_m3 = COALESCE($3, capacidad_m3),
         notas = COALESCE($4, notas),
         activo = COALESCE($5, activo),
         actualizado_en = NOW()
       WHERE id = $6 RETURNING *`,
      [
        nombre || null,
        direccion !== undefined ? direccion : null,
        capacidad_m3 !== undefined ? capacidad_m3 : null,
        notas !== undefined ? notas : null,
        typeof activo === 'boolean' ? activo : null,
        req.params.id
      ]
    )
    if (!r.rows[0]) return res.status(404).json({ error: 'Bodega no encontrada' })
    res.json({ bodega: r.rows[0] })
  } catch (err) {
    httpError(res, err)
  }
})

router.delete('/admin/bodega/bodegas/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM bodegas WHERE id = $1', [req.params.id])
    res.json({ success: true })
  } catch (err) {
    httpError(res, err)
  }
})

// ─── Admin: clientes (usuarios tenant) ────────────────────────
router.get('/admin/bodega/usuarios', async (req, res) => {
  try {
    const data = await bodegaModel.listClientes({
      busqueda: req.query.busqueda || '',
      activo: req.query.activo || 'todos',
      page: req.query.page || 1,
      limit: req.query.limit || 20
    })
    res.json(data)
  } catch (err) {
    httpError(res, err)
  }
})

router.get('/admin/bodega/usuarios/:id', async (req, res) => {
  try {
    const cliente = await bodegaModel.getClienteById(req.params.id)
    if (!cliente) return res.status(404).json({ error: 'Cliente no encontrado' })
    const [contratos, items, cuotas] = await Promise.all([
      db.query('SELECT * FROM bodega_contratos WHERE cliente_id = $1 ORDER BY creado_en DESC', [cliente.id]),
      db.query(
        `SELECT i.*,
          COALESCE(json_agg(f.*) FILTER (WHERE f.id IS NOT NULL), '[]') AS fotos
         FROM bodega_items i
         LEFT JOIN bodega_item_fotos f ON f.item_id = i.id
         WHERE i.cliente_id = $1
         GROUP BY i.id
         ORDER BY i.creado_en DESC`,
        [cliente.id]
      ),
      db.query('SELECT * FROM bodega_cuotas WHERE cliente_id = $1 ORDER BY fecha_vencimiento DESC', [cliente.id])
    ])
    res.json({
      cliente,
      contratos: contratos.rows,
      items: items.rows,
      cuotas: cuotas.rows
    })
  } catch (err) {
    httpError(res, err)
  }
})

router.post('/admin/bodega/usuarios', async (req, res) => {
  try {
    const { nombre, email, telefono, password, rut, direccion, notas } = req.body
    if (!nombre || !password || (!email && !telefono)) {
      return res.status(400).json({ error: 'Nombre, contraseña y email o teléfono son obligatorios' })
    }
    if (String(password).length < 6) {
      return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' })
    }
    const cliente = await bodegaModel.createCliente({
      nombre, email, telefono, password, rut, direccion, notas
    })
    res.status(201).json({
      mensaje: cliente.vinculado_existente
        ? 'Cliente de bodega creado (usuario existente vinculado)'
        : 'Cliente de bodega creado',
      cliente: {
        id: cliente.id,
        usuario_id: cliente.usuario_id,
        nombre: cliente.nombre,
        email: cliente.email,
        telefono: cliente.telefono,
        rut: cliente.rut,
        direccion: cliente.direccion,
        activo: cliente.activo,
        tipo: 'cliente_bodega',
        vinculado_existente: !!cliente.vinculado_existente
      }
    })
  } catch (err) {
    httpError(res, err)
  }
})

router.put('/admin/bodega/usuarios/:id', async (req, res) => {
  try {
    const cliente = await bodegaModel.updateCliente(req.params.id, req.body)
    res.json({ mensaje: 'Cliente actualizado', cliente })
  } catch (err) {
    httpError(res, err)
  }
})

// ─── Admin: contratos ─────────────────────────────────────────
router.get('/admin/bodega/contratos', async (req, res) => {
  try {
    const r = await db.query(
      `SELECT c.*,
              bc.usuario_id,
              u.nombre AS cliente_nombre,
              u.email AS cliente_email,
              b.nombre AS bodega_nombre
       FROM bodega_contratos c
       JOIN bodega_clientes bc ON bc.id = c.cliente_id
       JOIN usuarios u ON u.id = bc.usuario_id
       LEFT JOIN bodegas b ON b.id = c.bodega_id
       ORDER BY c.creado_en DESC`
    )
    res.json({ contratos: r.rows })
  } catch (err) {
    httpError(res, err)
  }
})

router.post('/admin/bodega/contratos', async (req, res) => {
  try {
    const {
      bodega_id, cliente_id, unidad_codigo, tarifa_mensual,
      volumen_m3, fecha_inicio, fecha_fin, estado = 'activo', notas
    } = req.body
    if (!cliente_id || !fecha_inicio) {
      return res.status(400).json({ error: 'cliente_id y fecha_inicio son obligatorios' })
    }
    const r = await db.query(
      `INSERT INTO bodega_contratos
        (bodega_id, cliente_id, unidad_codigo, tarifa_mensual, volumen_m3, fecha_inicio, fecha_fin, estado, notas)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [
        bodega_id || null, cliente_id, unidad_codigo || null,
        tarifa_mensual || 0, volumen_m3 || null, fecha_inicio,
        fecha_fin || null, estado, notas || null
      ]
    )
    res.status(201).json({ contrato: r.rows[0] })
  } catch (err) {
    httpError(res, err)
  }
})

router.put('/admin/bodega/contratos/:id', async (req, res) => {
  try {
    const {
      bodega_id, unidad_codigo, tarifa_mensual, volumen_m3,
      fecha_inicio, fecha_fin, estado, notas
    } = req.body
    const r = await db.query(
      `UPDATE bodega_contratos SET
         bodega_id = COALESCE($1, bodega_id),
         unidad_codigo = COALESCE($2, unidad_codigo),
         tarifa_mensual = COALESCE($3, tarifa_mensual),
         volumen_m3 = COALESCE($4, volumen_m3),
         fecha_inicio = COALESCE($5, fecha_inicio),
         fecha_fin = COALESCE($6, fecha_fin),
         estado = COALESCE($7, estado),
         notas = COALESCE($8, notas),
         actualizado_en = NOW()
       WHERE id = $9 RETURNING *`,
      [
        bodega_id !== undefined ? bodega_id : null,
        unidad_codigo !== undefined ? unidad_codigo : null,
        tarifa_mensual !== undefined ? tarifa_mensual : null,
        volumen_m3 !== undefined ? volumen_m3 : null,
        fecha_inicio || null,
        fecha_fin !== undefined ? fecha_fin : null,
        estado || null,
        notas !== undefined ? notas : null,
        req.params.id
      ]
    )
    if (!r.rows[0]) return res.status(404).json({ error: 'Contrato no encontrado' })
    res.json({ contrato: r.rows[0] })
  } catch (err) {
    httpError(res, err)
  }
})

// ─── Admin: items / almacenaje ────────────────────────────────
router.get('/admin/bodega/items', async (req, res) => {
  try {
    const { cliente_id } = req.query
    const params = []
    let where = ''
    if (cliente_id) {
      params.push(cliente_id)
      where = 'WHERE i.cliente_id = $1'
    }
    const r = await db.query(
      `SELECT i.*,
              u.nombre AS cliente_nombre,
              COALESCE(json_agg(f.*) FILTER (WHERE f.id IS NOT NULL), '[]') AS fotos
       FROM bodega_items i
       JOIN bodega_clientes bc ON bc.id = i.cliente_id
       JOIN usuarios u ON u.id = bc.usuario_id
       LEFT JOIN bodega_item_fotos f ON f.item_id = i.id
       ${where}
       GROUP BY i.id, u.nombre
       ORDER BY i.creado_en DESC`,
      params
    )
    res.json({ items: r.rows })
  } catch (err) {
    httpError(res, err)
  }
})

router.post('/admin/bodega/items', async (req, res) => {
  try {
    const {
      cliente_id, contrato_id, nombre, descripcion, categoria,
      volumen_m3, ubicacion, codigo_etiqueta, valor_declarado, fotos = []
    } = req.body
    if (!cliente_id || !nombre) {
      return res.status(400).json({ error: 'cliente_id y nombre son obligatorios' })
    }
    const r = await db.query(
      `INSERT INTO bodega_items
        (cliente_id, contrato_id, nombre, descripcion, categoria, volumen_m3, ubicacion, codigo_etiqueta, valor_declarado)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [
        cliente_id, contrato_id || null, nombre, descripcion || null, categoria || null,
        volumen_m3 || null, ubicacion || null, codigo_etiqueta || null, valor_declarado || null
      ]
    )
    const item = r.rows[0]
    const savedFotos = []
    for (const foto of fotos) {
      if (foto?.dataUrl) {
        savedFotos.push(await bodegaModel.saveFotoFromBase64(item.id, foto.dataUrl, foto.caption))
      }
    }
    res.status(201).json({ item: { ...item, fotos: savedFotos } })
  } catch (err) {
    httpError(res, err)
  }
})

router.post('/admin/bodega/items/:id/fotos', async (req, res) => {
  try {
    const { dataUrl, caption } = req.body
    const foto = await bodegaModel.saveFotoFromBase64(req.params.id, dataUrl, caption)
    res.status(201).json({ foto })
  } catch (err) {
    httpError(res, err)
  }
})

router.put('/admin/bodega/items/:id', async (req, res) => {
  try {
    const {
      nombre, descripcion, categoria, volumen_m3, ubicacion,
      codigo_etiqueta, valor_declarado, estado, contrato_id
    } = req.body
    const r = await db.query(
      `UPDATE bodega_items SET
         nombre = COALESCE($1, nombre),
         descripcion = COALESCE($2, descripcion),
         categoria = COALESCE($3, categoria),
         volumen_m3 = COALESCE($4, volumen_m3),
         ubicacion = COALESCE($5, ubicacion),
         codigo_etiqueta = COALESCE($6, codigo_etiqueta),
         valor_declarado = COALESCE($7, valor_declarado),
         estado = COALESCE($8, estado),
         contrato_id = COALESCE($9, contrato_id),
         actualizado_en = NOW()
       WHERE id = $10 RETURNING *`,
      [
        nombre || null,
        descripcion !== undefined ? descripcion : null,
        categoria !== undefined ? categoria : null,
        volumen_m3 !== undefined ? volumen_m3 : null,
        ubicacion !== undefined ? ubicacion : null,
        codigo_etiqueta !== undefined ? codigo_etiqueta : null,
        valor_declarado !== undefined ? valor_declarado : null,
        estado || null,
        contrato_id !== undefined ? contrato_id : null,
        req.params.id
      ]
    )
    if (!r.rows[0]) return res.status(404).json({ error: 'Ítem no encontrado' })
    res.json({ item: r.rows[0] })
  } catch (err) {
    httpError(res, err)
  }
})

// ─── Admin: cuotas / pagos ────────────────────────────────────
router.get('/admin/bodega/cuotas', async (req, res) => {
  try {
    const { cliente_id, estado } = req.query
    const filters = []
    const params = []
    let n = 0
    if (cliente_id) {
      filters.push(`c.cliente_id = $${++n}`)
      params.push(cliente_id)
    }
    if (estado && estado !== 'todos') {
      filters.push(`c.estado = $${++n}`)
      params.push(estado)
    }
    const where = filters.length ? `WHERE ${filters.join(' AND ')}` : ''
    const r = await db.query(
      `SELECT c.*, u.nombre AS cliente_nombre, u.email AS cliente_email
       FROM bodega_cuotas c
       JOIN bodega_clientes bc ON bc.id = c.cliente_id
       JOIN usuarios u ON u.id = bc.usuario_id
       ${where}
       ORDER BY c.fecha_vencimiento DESC`,
      params
    )
    res.json({ cuotas: r.rows })
  } catch (err) {
    httpError(res, err)
  }
})

router.post('/admin/bodega/cuotas', async (req, res) => {
  try {
    const { contrato_id, cliente_id, periodo, monto, fecha_vencimiento, estado = 'pendiente', notas } = req.body
    if (!contrato_id || !cliente_id || !periodo || !fecha_vencimiento) {
      return res.status(400).json({ error: 'contrato_id, cliente_id, periodo y fecha_vencimiento son obligatorios' })
    }
    const r = await db.query(
      `INSERT INTO bodega_cuotas (contrato_id, cliente_id, periodo, monto, fecha_vencimiento, estado, notas)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [contrato_id, cliente_id, periodo, monto || 0, fecha_vencimiento, estado, notas || null]
    )
    res.status(201).json({ cuota: r.rows[0] })
  } catch (err) {
    httpError(res, err)
  }
})

router.put('/admin/bodega/cuotas/:id', async (req, res) => {
  try {
    const { monto, fecha_vencimiento, fecha_pago, estado, notas } = req.body
    const r = await db.query(
      `UPDATE bodega_cuotas SET
         monto = COALESCE($1, monto),
         fecha_vencimiento = COALESCE($2, fecha_vencimiento),
         fecha_pago = COALESCE($3, fecha_pago),
         estado = COALESCE($4, estado),
         notas = COALESCE($5, notas),
         actualizado_en = NOW()
       WHERE id = $6 RETURNING *`,
      [
        monto !== undefined ? monto : null,
        fecha_vencimiento || null,
        fecha_pago !== undefined ? fecha_pago : null,
        estado || null,
        notas !== undefined ? notas : null,
        req.params.id
      ]
    )
    if (!r.rows[0]) return res.status(404).json({ error: 'Cuota no encontrada' })
    res.json({ cuota: r.rows[0] })
  } catch (err) {
    httpError(res, err)
  }
})

router.post('/admin/bodega/cuotas/:id/marcar-pagada', async (req, res) => {
  try {
    const r = await db.query(
      `UPDATE bodega_cuotas SET estado = 'pagado', fecha_pago = COALESCE($1, CURRENT_DATE), actualizado_en = NOW()
       WHERE id = $2 RETURNING *`,
      [req.body.fecha_pago || null, req.params.id]
    )
    if (!r.rows[0]) return res.status(404).json({ error: 'Cuota no encontrada' })
    res.json({ cuota: r.rows[0] })
  } catch (err) {
    httpError(res, err)
  }
})

// ─── Portal cliente (multitenant: solo sus datos) ─────────────
router.get('/bodega/mi/resumen', async (req, res) => {
  try {
    const usuarioId = req.query.usuario_id || req.headers['x-user-id']
    if (!usuarioId) return res.status(400).json({ error: 'usuario_id requerido' })
    const cliente = await requireClienteFromUsuario(usuarioId)

    const [items, cuotas, contratos] = await Promise.all([
      db.query("SELECT COUNT(*)::int AS total FROM bodega_items WHERE cliente_id = $1 AND estado = 'almacenado'", [cliente.id]),
      db.query("SELECT COUNT(*)::int AS total FROM bodega_cuotas WHERE cliente_id = $1 AND estado IN ('pendiente','mora')", [cliente.id]),
      db.query("SELECT * FROM bodega_contratos WHERE cliente_id = $1 AND estado = 'activo' ORDER BY fecha_inicio DESC LIMIT 1", [cliente.id])
    ])

    const proxima = await db.query(
      `SELECT * FROM bodega_cuotas
       WHERE cliente_id = $1 AND estado IN ('pendiente','mora')
       ORDER BY fecha_vencimiento ASC LIMIT 1`,
      [cliente.id]
    )

    res.json({
      cliente: {
        id: cliente.id,
        usuario_id: cliente.usuario_id,
        nombre: cliente.nombre,
        email: cliente.email,
        telefono: cliente.telefono,
        rut: cliente.rut,
        direccion: cliente.direccion
      },
      stats: {
        itemsAlmacenados: items.rows[0].total,
        cuotasPendientes: cuotas.rows[0].total
      },
      contratoActivo: contratos.rows[0] || null,
      proximaCuota: proxima.rows[0] || null
    })
  } catch (err) {
    httpError(res, err)
  }
})

router.get('/bodega/mi/items', async (req, res) => {
  try {
    const usuarioId = req.query.usuario_id || req.headers['x-user-id']
    if (!usuarioId) return res.status(400).json({ error: 'usuario_id requerido' })
    const cliente = await requireClienteFromUsuario(usuarioId)

    const r = await db.query(
      `SELECT i.*,
         COALESCE(json_agg(f.*) FILTER (WHERE f.id IS NOT NULL), '[]') AS fotos
       FROM bodega_items i
       LEFT JOIN bodega_item_fotos f ON f.item_id = i.id
       WHERE i.cliente_id = $1
       GROUP BY i.id
       ORDER BY i.creado_en DESC`,
      [cliente.id]
    )
    res.json({ items: r.rows })
  } catch (err) {
    httpError(res, err)
  }
})

router.get('/bodega/mi/pagos', async (req, res) => {
  try {
    const usuarioId = req.query.usuario_id || req.headers['x-user-id']
    if (!usuarioId) return res.status(400).json({ error: 'usuario_id requerido' })
    const cliente = await requireClienteFromUsuario(usuarioId)
    const r = await db.query(
      `SELECT * FROM bodega_cuotas WHERE cliente_id = $1 ORDER BY fecha_vencimiento DESC`,
      [cliente.id]
    )
    res.json({ cuotas: r.rows })
  } catch (err) {
    httpError(res, err)
  }
})

router.get('/bodega/mi/contrato', async (req, res) => {
  try {
    const usuarioId = req.query.usuario_id || req.headers['x-user-id']
    if (!usuarioId) return res.status(400).json({ error: 'usuario_id requerido' })
    const cliente = await requireClienteFromUsuario(usuarioId)
    const r = await db.query(
      `SELECT c.*, b.nombre AS bodega_nombre, b.direccion AS bodega_direccion
       FROM bodega_contratos c
       LEFT JOIN bodegas b ON b.id = c.bodega_id
       WHERE c.cliente_id = $1
       ORDER BY c.creado_en DESC`,
      [cliente.id]
    )
    res.json({ contratos: r.rows })
  } catch (err) {
    httpError(res, err)
  }
})

router.get('/bodega/mi/perfil', async (req, res) => {
  try {
    const usuarioId = req.query.usuario_id || req.headers['x-user-id']
    if (!usuarioId) return res.status(400).json({ error: 'usuario_id requerido' })
    const cliente = await requireClienteFromUsuario(usuarioId)
    res.json({
      cliente: {
        id: cliente.id,
        usuario_id: cliente.usuario_id,
        nombre: cliente.nombre,
        email: cliente.email,
        telefono: cliente.telefono,
        rut: cliente.rut,
        direccion: cliente.direccion,
        notas: cliente.notas
      }
    })
  } catch (err) {
    httpError(res, err)
  }
})

module.exports = router
