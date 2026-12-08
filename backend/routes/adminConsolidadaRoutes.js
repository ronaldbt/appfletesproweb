const express = require('express')
const router = express.Router()
const db = require('../utils/db')

const ESTADOS_VIAJE = ['abierto', 'lleno', 'en_camino', 'completado', 'cancelado']
const ESTADOS_PAGO = ['pendiente', 'parcial', 'pagado']

function httpError (res, err) {
  const status = err.status || 500
  console.error('❌ [consolidada]', err.message || err)
  return res.status(status).json({ error: err.message || 'Error interno' })
}

function num (v, fallback = 0) {
  const n = Number(v)
  return Number.isFinite(n) ? n : fallback
}

function texto (v) {
  if (v == null) return ''
  return String(v).trim()
}

function resumenViaje (viaje, cargas) {
  const lista = Array.isArray(cargas) ? cargas : []
  const m3 = lista.reduce((s, c) => s + num(c.metros_cubicos), 0)
  const cobrado = lista.reduce((s, c) => s + num(c.precio), 0)
  const capacidad = num(viaje.capacidad_m3 != null ? viaje.capacidad_m3 : viaje.ruta_capacidad_m3, 12)
  return {
    ...viaje,
    cargas: lista,
    total_m3: Math.round(m3 * 100) / 100,
    total_cobrado: Math.round(cobrado),
    capacidad_m3: capacidad,
    libre_m3: Math.round((capacidad - m3) * 100) / 100,
    clientes: lista.length
  }
}

// ─── Rutas ────────────────────────────────────────────────────
router.get('/admin/consolidada/rutas', async (req, res) => {
  try {
    const r = await db.query(
      `SELECT r.*,
        (SELECT COUNT(*)::int FROM consolidada_viajes v WHERE v.ruta_id = r.id) AS viajes_total,
        (SELECT COUNT(*)::int FROM consolidada_viajes v
          WHERE v.ruta_id = r.id AND v.estado IN ('abierto','lleno','en_camino')) AS viajes_activos
       FROM consolidada_rutas r
       ORDER BY r.activa DESC, r.nombre ASC`
    )
    res.json({ rutas: r.rows })
  } catch (err) {
    httpError(res, err)
  }
})

router.post('/admin/consolidada/rutas', async (req, res) => {
  try {
    const nombre = texto(req.body.nombre)
    const origen = texto(req.body.origen)
    const destino = texto(req.body.destino)
    const capacidad = num(req.body.capacidad_m3, 12)
    const notas = texto(req.body.notas) || null
    if (!nombre || !origen || !destino) {
      return res.status(400).json({ error: 'Nombre, origen y destino son obligatorios' })
    }
    if (capacidad <= 0) {
      return res.status(400).json({ error: 'La capacidad en m³ debe ser mayor a 0' })
    }
    const r = await db.query(
      `INSERT INTO consolidada_rutas (nombre, origen, destino, capacidad_m3, notas)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [nombre, origen, destino, capacidad, notas]
    )
    res.status(201).json({ ruta: r.rows[0] })
  } catch (err) {
    httpError(res, err)
  }
})

router.put('/admin/consolidada/rutas/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const actual = await db.query('SELECT * FROM consolidada_rutas WHERE id = $1', [id])
    if (!actual.rows.length) return res.status(404).json({ error: 'Ruta no encontrada' })
    const prev = actual.rows[0]
    const nombre = texto(req.body.nombre) || prev.nombre
    const origen = texto(req.body.origen) || prev.origen
    const destino = texto(req.body.destino) || prev.destino
    const capacidad = req.body.capacidad_m3 != null ? num(req.body.capacidad_m3, prev.capacidad_m3) : num(prev.capacidad_m3)
    const activa = req.body.activa != null ? !!req.body.activa : prev.activa
    const notas = req.body.notas != null ? (texto(req.body.notas) || null) : prev.notas
    if (capacidad <= 0) return res.status(400).json({ error: 'La capacidad en m³ debe ser mayor a 0' })
    const r = await db.query(
      `UPDATE consolidada_rutas
       SET nombre = $1, origen = $2, destino = $3, capacidad_m3 = $4, activa = $5, notas = $6, actualizado_en = NOW()
       WHERE id = $7
       RETURNING *`,
      [nombre, origen, destino, capacidad, activa, notas, id]
    )
    res.json({ ruta: r.rows[0] })
  } catch (err) {
    httpError(res, err)
  }
})

// ─── Viajes ───────────────────────────────────────────────────
router.get('/admin/consolidada/viajes', async (req, res) => {
  try {
    const params = []
    const filtros = []
    if (req.query.ruta_id) {
      params.push(Number(req.query.ruta_id))
      filtros.push(`v.ruta_id = $${params.length}`)
    }
    if (req.query.estado) {
      params.push(String(req.query.estado))
      filtros.push(`v.estado = $${params.length}`)
    }
    const where = filtros.length ? `WHERE ${filtros.join(' AND ')}` : ''
    const r = await db.query(
      `SELECT v.id, v.ruta_id, v.hora_salida, v.estado, v.capacidad_m3, v.conductor_usuario_id, v.notas,
        v.creado_en, v.actualizado_en,
        to_char(v.fecha_salida, 'YYYY-MM-DD') AS fecha_salida,
        r.nombre AS ruta_nombre,
        r.origen AS ruta_origen,
        r.destino AS ruta_destino,
        r.capacidad_m3 AS ruta_capacidad_m3,
        COALESCE((SELECT SUM(c.metros_cubicos) FROM consolidada_cargas c WHERE c.viaje_id = v.id), 0) AS total_m3,
        COALESCE((SELECT SUM(c.precio) FROM consolidada_cargas c WHERE c.viaje_id = v.id), 0) AS total_cobrado,
        (SELECT COUNT(*)::int FROM consolidada_cargas c WHERE c.viaje_id = v.id) AS clientes
       FROM consolidada_viajes v
       JOIN consolidada_rutas r ON r.id = v.ruta_id
       ${where}
       ORDER BY v.fecha_salida DESC, v.id DESC`,
      params
    )
    const viajes = r.rows.map((v) => {
      const capacidad = num(v.capacidad_m3 != null ? v.capacidad_m3 : v.ruta_capacidad_m3, 12)
      const m3 = num(v.total_m3)
      return {
        ...v,
        capacidad_m3: capacidad,
        total_m3: Math.round(m3 * 100) / 100,
        total_cobrado: Math.round(num(v.total_cobrado)),
        libre_m3: Math.round((capacidad - m3) * 100) / 100
      }
    })
    res.json({ viajes })
  } catch (err) {
    httpError(res, err)
  }
})

router.get('/admin/consolidada/viajes/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const r = await db.query(
      `SELECT v.id, v.ruta_id, v.hora_salida, v.estado, v.capacidad_m3, v.conductor_usuario_id, v.notas,
        v.creado_en, v.actualizado_en,
        to_char(v.fecha_salida, 'YYYY-MM-DD') AS fecha_salida,
        r.nombre AS ruta_nombre,
        r.origen AS ruta_origen,
        r.destino AS ruta_destino,
        r.capacidad_m3 AS ruta_capacidad_m3
       FROM consolidada_viajes v
       JOIN consolidada_rutas r ON r.id = v.ruta_id
       WHERE v.id = $1`,
      [id]
    )
    if (!r.rows.length) return res.status(404).json({ error: 'Viaje no encontrado' })
    const cargas = await db.query(
      `SELECT * FROM consolidada_cargas WHERE viaje_id = $1 ORDER BY id ASC`,
      [id]
    )
    res.json({ viaje: resumenViaje(r.rows[0], cargas.rows) })
  } catch (err) {
    httpError(res, err)
  }
})

router.post('/admin/consolidada/viajes', async (req, res) => {
  try {
    const rutaId = Number(req.body.ruta_id)
    const fecha = texto(req.body.fecha_salida)
    const hora = texto(req.body.hora_salida) || null
    const notas = texto(req.body.notas) || null
    const estado = texto(req.body.estado) || 'abierto'
    if (!rutaId || !fecha) return res.status(400).json({ error: 'Ruta y fecha de salida son obligatorias' })
    if (!ESTADOS_VIAJE.includes(estado)) return res.status(400).json({ error: 'Estado de viaje inválido' })

    const ruta = await db.query('SELECT * FROM consolidada_rutas WHERE id = $1', [rutaId])
    if (!ruta.rows.length) return res.status(404).json({ error: 'Ruta no encontrada' })

    const capacidad = req.body.capacidad_m3 != null
      ? num(req.body.capacidad_m3)
      : num(ruta.rows[0].capacidad_m3, 12)
    if (capacidad <= 0) return res.status(400).json({ error: 'La capacidad en m³ debe ser mayor a 0' })

    const conductor = req.body.conductor_usuario_id ? Number(req.body.conductor_usuario_id) : null

    const r = await db.query(
      `INSERT INTO consolidada_viajes
        (ruta_id, fecha_salida, hora_salida, estado, capacidad_m3, conductor_usuario_id, notas)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [rutaId, fecha, hora, estado, capacidad, conductor, notas]
    )
    res.status(201).json({ viaje: resumenViaje({ ...r.rows[0], ruta_capacidad_m3: capacidad }, []) })
  } catch (err) {
    httpError(res, err)
  }
})

router.put('/admin/consolidada/viajes/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const actual = await db.query('SELECT * FROM consolidada_viajes WHERE id = $1', [id])
    if (!actual.rows.length) return res.status(404).json({ error: 'Viaje no encontrado' })
    const prev = actual.rows[0]

    const fecha = texto(req.body.fecha_salida) || prev.fecha_salida
    const hora = req.body.hora_salida != null ? (texto(req.body.hora_salida) || null) : prev.hora_salida
    const estado = texto(req.body.estado) || prev.estado
    const notas = req.body.notas != null ? (texto(req.body.notas) || null) : prev.notas
    const capacidad = req.body.capacidad_m3 != null ? num(req.body.capacidad_m3) : num(prev.capacidad_m3)
    const conductor = req.body.conductor_usuario_id !== undefined
      ? (req.body.conductor_usuario_id ? Number(req.body.conductor_usuario_id) : null)
      : prev.conductor_usuario_id

    if (!ESTADOS_VIAJE.includes(estado)) return res.status(400).json({ error: 'Estado de viaje inválido' })
    if (capacidad <= 0) return res.status(400).json({ error: 'La capacidad en m³ debe ser mayor a 0' })

    const fechaSql = (() => {
      if (typeof fecha === 'string' && /^\d{4}-\d{2}-\d{2}/.test(fecha)) return fecha.slice(0, 10)
      if (fecha instanceof Date && !Number.isNaN(fecha.getTime())) {
        const y = fecha.getFullYear()
        const m = String(fecha.getMonth() + 1).padStart(2, '0')
        const d = String(fecha.getDate()).padStart(2, '0')
        return `${y}-${m}-${d}`
      }
      return String(fecha).slice(0, 10)
    })()

    const r = await db.query(
      `UPDATE consolidada_viajes
       SET fecha_salida = $1::date, hora_salida = $2, estado = $3, capacidad_m3 = $4,
           conductor_usuario_id = $5, notas = $6, actualizado_en = NOW()
       WHERE id = $7
       RETURNING id, ruta_id, hora_salida, estado, capacidad_m3, conductor_usuario_id, notas,
         creado_en, actualizado_en, to_char(fecha_salida, 'YYYY-MM-DD') AS fecha_salida`,
      [fechaSql, hora, estado, capacidad, conductor, notas, id]
    )
    const cargas = await db.query('SELECT * FROM consolidada_cargas WHERE viaje_id = $1 ORDER BY id ASC', [id])
    const ruta = await db.query('SELECT capacidad_m3 FROM consolidada_rutas WHERE id = $1', [r.rows[0].ruta_id])
    res.json({
      viaje: resumenViaje(
        { ...r.rows[0], ruta_capacidad_m3: ruta.rows[0]?.capacidad_m3 },
        cargas.rows
      )
    })
  } catch (err) {
    httpError(res, err)
  }
})

router.delete('/admin/consolidada/viajes/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const r = await db.query('DELETE FROM consolidada_viajes WHERE id = $1 RETURNING id', [id])
    if (!r.rows.length) return res.status(404).json({ error: 'Viaje no encontrado' })
    res.json({ ok: true })
  } catch (err) {
    httpError(res, err)
  }
})

// ─── Cargas (clientes en un viaje) ────────────────────────────
router.post('/admin/consolidada/viajes/:id/cargas', async (req, res) => {
  try {
    const viajeId = Number(req.params.id)
    const viaje = await db.query(
      `SELECT v.*, r.capacidad_m3 AS ruta_capacidad_m3
       FROM consolidada_viajes v
       JOIN consolidada_rutas r ON r.id = v.ruta_id
       WHERE v.id = $1`,
      [viajeId]
    )
    if (!viaje.rows.length) return res.status(404).json({ error: 'Viaje no encontrado' })

    const clienteNombre = texto(req.body.cliente_nombre)
    const descripcion = texto(req.body.descripcion_carga)
    const m3 = num(req.body.metros_cubicos)
    const precio = Math.round(num(req.body.precio))
    const estadoPago = texto(req.body.estado_pago) || 'pendiente'

    if (!clienteNombre) return res.status(400).json({ error: 'El nombre del cliente es obligatorio' })
    if (m3 <= 0) return res.status(400).json({ error: 'Los metros cúbicos deben ser mayores a 0' })
    if (precio < 0) return res.status(400).json({ error: 'El precio no puede ser negativo' })
    if (!ESTADOS_PAGO.includes(estadoPago)) return res.status(400).json({ error: 'Estado de pago inválido' })

    const usados = await db.query(
      'SELECT COALESCE(SUM(metros_cubicos), 0)::float AS total FROM consolidada_cargas WHERE viaje_id = $1',
      [viajeId]
    )
    const capacidad = num(viaje.rows[0].capacidad_m3 != null ? viaje.rows[0].capacidad_m3 : viaje.rows[0].ruta_capacidad_m3, 12)
    const libre = capacidad - num(usados.rows[0].total)
    if (m3 > libre + 0.001) {
      return res.status(400).json({
        error: `No cabe: quedan ${Math.round(libre * 100) / 100} m³ libres de ${capacidad} m³`
      })
    }

    const r = await db.query(
      `INSERT INTO consolidada_cargas
        (viaje_id, cliente_nombre, cliente_telefono, cliente_email, origen_detalle, destino_detalle,
         descripcion_carga, metros_cubicos, precio, estado_pago, notas)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
       RETURNING *`,
      [
        viajeId,
        clienteNombre,
        texto(req.body.cliente_telefono) || null,
        texto(req.body.cliente_email) || null,
        texto(req.body.origen_detalle) || null,
        texto(req.body.destino_detalle) || null,
        descripcion,
        m3,
        precio,
        estadoPago,
        texto(req.body.notas) || null
      ]
    )

    // Si se llena, marcar viaje
    const nuevoTotal = num(usados.rows[0].total) + m3
    if (viaje.rows[0].estado === 'abierto' && nuevoTotal >= capacidad - 0.01) {
      await db.query(`UPDATE consolidada_viajes SET estado = 'lleno', actualizado_en = NOW() WHERE id = $1`, [viajeId])
    }

    res.status(201).json({ carga: r.rows[0] })
  } catch (err) {
    httpError(res, err)
  }
})

router.put('/admin/consolidada/cargas/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const actual = await db.query('SELECT * FROM consolidada_cargas WHERE id = $1', [id])
    if (!actual.rows.length) return res.status(404).json({ error: 'Carga no encontrada' })
    const prev = actual.rows[0]

    const clienteNombre = texto(req.body.cliente_nombre) || prev.cliente_nombre
    const descripcion = req.body.descripcion_carga != null ? texto(req.body.descripcion_carga) : prev.descripcion_carga
    const m3 = req.body.metros_cubicos != null ? num(req.body.metros_cubicos) : num(prev.metros_cubicos)
    const precio = req.body.precio != null ? Math.round(num(req.body.precio)) : Math.round(num(prev.precio))
    const estadoPago = texto(req.body.estado_pago) || prev.estado_pago

    if (m3 <= 0) return res.status(400).json({ error: 'Los metros cúbicos deben ser mayores a 0' })
    if (precio < 0) return res.status(400).json({ error: 'El precio no puede ser negativo' })
    if (!ESTADOS_PAGO.includes(estadoPago)) return res.status(400).json({ error: 'Estado de pago inválido' })

    const viaje = await db.query(
      `SELECT v.*, r.capacidad_m3 AS ruta_capacidad_m3
       FROM consolidada_viajes v
       JOIN consolidada_rutas r ON r.id = v.ruta_id
       WHERE v.id = $1`,
      [prev.viaje_id]
    )
    const usados = await db.query(
      'SELECT COALESCE(SUM(metros_cubicos), 0)::float AS total FROM consolidada_cargas WHERE viaje_id = $1 AND id <> $2',
      [prev.viaje_id, id]
    )
    const capacidad = num(viaje.rows[0].capacidad_m3 != null ? viaje.rows[0].capacidad_m3 : viaje.rows[0].ruta_capacidad_m3, 12)
    const libre = capacidad - num(usados.rows[0].total)
    if (m3 > libre + 0.001) {
      return res.status(400).json({
        error: `No cabe: quedan ${Math.round(libre * 100) / 100} m³ libres de ${capacidad} m³`
      })
    }

    const r = await db.query(
      `UPDATE consolidada_cargas SET
        cliente_nombre = $1,
        cliente_telefono = $2,
        cliente_email = $3,
        origen_detalle = $4,
        destino_detalle = $5,
        descripcion_carga = $6,
        metros_cubicos = $7,
        precio = $8,
        estado_pago = $9,
        notas = $10,
        actualizado_en = NOW()
       WHERE id = $11
       RETURNING *`,
      [
        clienteNombre,
        req.body.cliente_telefono != null ? (texto(req.body.cliente_telefono) || null) : prev.cliente_telefono,
        req.body.cliente_email != null ? (texto(req.body.cliente_email) || null) : prev.cliente_email,
        req.body.origen_detalle != null ? (texto(req.body.origen_detalle) || null) : prev.origen_detalle,
        req.body.destino_detalle != null ? (texto(req.body.destino_detalle) || null) : prev.destino_detalle,
        descripcion,
        m3,
        precio,
        estadoPago,
        req.body.notas != null ? (texto(req.body.notas) || null) : prev.notas,
        id
      ]
    )
    res.json({ carga: r.rows[0] })
  } catch (err) {
    httpError(res, err)
  }
})

router.delete('/admin/consolidada/cargas/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const r = await db.query('DELETE FROM consolidada_cargas WHERE id = $1 RETURNING id, viaje_id', [id])
    if (!r.rows.length) return res.status(404).json({ error: 'Carga no encontrada' })
    res.json({ ok: true, viaje_id: r.rows[0].viaje_id })
  } catch (err) {
    httpError(res, err)
  }
})

module.exports = router
