const express = require('express');
const router = express.Router();
const db = require('../utils/db');

function mapAdminFleteRow (row) {
  const dt = row.programado_para ? new Date(row.programado_para) : null;
  let hora = null;
  if (dt && !isNaN(dt.getTime())) {
    const partes = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Santiago',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(dt).filter((p) => p.type !== 'literal').map((p) => [p.type, p.value]));
    hora = `${partes.hour}:${partes.minute}`;
  }
  return {
    id: row.id,
    source: 'flete',
    usuario_nombre: row.cliente_nombre || '—',
    usuario_email: null,
    usuario_telefono: row.cliente_telefono,
    origen: row.origen,
    destino: row.destino,
    precio: row.precio != null ? Number(row.precio) : null,
    carga: row.carga,
    nota: row.nota || '',
    ayudante: !!row.ayudante,
    iva_incluido: row.iva_incluido === true,
    estado: row.estado,
    cobrado: row.cobrado !== false,
    fecha: row.programado_para || row.created_at,
    hora,
    vehiculo_id: row.vehiculo_id,
    conductor_usuario_id: row.conductor_usuario_id || null,
    conductor_nombre: row.conductor_nombre || null
  };
}

async function ensureConductorColumn () {
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS conductor_usuario_id INTEGER;`);
  await db.query(`ALTER TABLE reservas ADD COLUMN IF NOT EXISTS conductor_usuario_id INTEGER;`);
  await db.query(`
    UPDATE admin_fletes f
    SET conductor_usuario_id = sub.usuario_id
    FROM (
      SELECT DISTINCT ON (v.id) v.id AS vehiculo_id, c.usuario_id
      FROM vehiculos v
      JOIN conductores c ON c.usuario_id IS NOT NULL
        AND (
          lower(regexp_replace(coalesce(c.vehiculo_placa, ''), '\\s', '', 'g'))
            = lower(regexp_replace(coalesce(v.patente, ''), '\\s', '', 'g'))
          OR lower(trim(coalesce(c.nombre, ''))) = lower(trim(coalesce(v.nombre, '')))
        )
      WHERE length(trim(coalesce(c.vehiculo_placa, ''))) > 0
         OR length(trim(coalesce(v.nombre, ''))) > 0
      ORDER BY v.id,
        CASE
          WHEN lower(regexp_replace(coalesce(c.vehiculo_placa, ''), '\\s', '', 'g'))
             = lower(regexp_replace(coalesce(v.patente, ''), '\\s', '', 'g'))
          THEN 0 ELSE 1
        END
    ) sub
    WHERE f.vehiculo_id = sub.vehiculo_id
      AND f.conductor_usuario_id IS NULL
  `);
}

function patenteLimpia (valor) {
  return String(valor || '').replace(/\s+/g, '').toUpperCase();
}

/** GET /api/admin/vehiculos */
router.get('/admin/vehiculos', async (req, res) => {
  try {
    const { rows } = await db.query(
      'SELECT * FROM vehiculos WHERE activo = true ORDER BY patente ASC'
    );
    res.json(rows);
  } catch (err) {
    console.error('❌ [VEHICULOS] listado:', err);
    res.status(500).json({ error: 'Error listando vehículos' });
  }
});

router.post('/admin/vehiculos', async (req, res) => {
  try {
    const patente = patenteLimpia(req.body?.patente);
    const nombre = String(req.body?.nombre || '').trim();
    const tipo = String(req.body?.tipo || '').trim();
    if (!patente) return res.status(400).json({ error: 'La patente es obligatoria' });
    const dup = await db.query(
      `SELECT id FROM vehiculos WHERE upper(regexp_replace(patente, '\\s', '', 'g')) = $1 AND activo = true LIMIT 1`,
      [patente]
    );
    if (dup.rowCount) return res.status(409).json({ error: 'Ya existe un camión con esa patente' });
    const { rows } = await db.query(
      `INSERT INTO vehiculos (patente, nombre, tipo, activo) VALUES ($1, $2, $3, true) RETURNING *`,
      [patente, nombre || null, tipo || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('❌ [VEHICULOS] crear:', err);
    res.status(500).json({ error: 'Error creando camión' });
  }
});

router.put('/admin/vehiculos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const patente = patenteLimpia(req.body?.patente);
    const nombre = String(req.body?.nombre || '').trim();
    const tipo = String(req.body?.tipo || '').trim();
    const activo = req.body?.activo !== false;
    if (!patente) return res.status(400).json({ error: 'La patente es obligatoria' });
    const dup = await db.query(
      `SELECT id FROM vehiculos WHERE upper(regexp_replace(patente, '\\s', '', 'g')) = $1 AND id <> $2 AND activo = true LIMIT 1`,
      [patente, id]
    );
    if (dup.rowCount) return res.status(409).json({ error: 'Ya existe un camión con esa patente' });
    const r = await db.query(
      `UPDATE vehiculos SET patente=$1, nombre=$2, tipo=$3, activo=$4, updated_at=NOW() WHERE id=$5 RETURNING *`,
      [patente, nombre || null, tipo || null, activo, id]
    );
    if (!r.rowCount) return res.status(404).json({ error: 'Camión no encontrado' });
    res.json(r.rows[0]);
  } catch (err) {
    console.error('❌ [VEHICULOS] actualizar:', err);
    res.status(500).json({ error: 'Error actualizando camión' });
  }
});

router.delete('/admin/vehiculos/:id', async (req, res) => {
  try {
    const r = await db.query(
      `UPDATE vehiculos SET activo=false, updated_at=NOW() WHERE id=$1 RETURNING id`,
      [req.params.id]
    );
    if (!r.rowCount) return res.status(404).json({ error: 'Camión no encontrado' });
    res.json({ success: true });
  } catch (err) {
    console.error('❌ [VEHICULOS] eliminar:', err);
    res.status(500).json({ error: 'Error eliminando camión' });
  }
});

/**
 * Listado unificado: admin_fletes (source=flete) + reservas (source=reserva).
 * Usado por dashboard reservas (?unificado=1) y contabilidad (espera { reservas }).
 */
router.get('/admin/reservas-conductores', async (req, res) => {
  try {
    const { rows } = await db.query(
      `SELECT id, nombre FROM usuarios WHERE tipo = 'conductor' ORDER BY nombre ASC`
    );
    res.json(rows);
  } catch (err) {
    console.error('❌ [ADMIN RESERVAS] conductores:', err);
    res.status(500).json({ error: 'Error listando conductores' });
  }
});

router.get('/admin/reservas', async (req, res) => {
  try {
    await ensureConductorColumn();
    const [fletes, reservas] = await Promise.all([
      db.query(`
        SELECT f.*, cu.nombre AS conductor_nombre
        FROM admin_fletes f
        LEFT JOIN usuarios cu ON cu.id = f.conductor_usuario_id
        ORDER BY COALESCE(f.programado_para, f.created_at) DESC NULLS LAST
        LIMIT 2000
      `),
      db.query(`
        SELECT r.*, u.nombre AS u_nombre, u.email AS u_email, cu.nombre AS conductor_nombre
        FROM reservas r
        LEFT JOIN usuarios u ON r.usuario_id = u.id
        LEFT JOIN usuarios cu ON cu.id = r.conductor_usuario_id
        ORDER BY r.fecha DESC NULLS LAST
        LIMIT 2000
      `)
    ]);

    const merged = [
      ...fletes.rows.map(mapAdminFleteRow),
      ...reservas.rows.map((r) => ({
        id: r.id,
        source: 'reserva',
        usuario_nombre: r.nombre || r.u_nombre || '—',
        usuario_email: r.email || r.u_email || null,
        usuario_telefono: r.telefono,
        origen: r.origen,
        destino: r.destino,
        precio: r.precio != null ? Number(r.precio) : null,
        carga: r.carga,
        ayudante: !!r.ayudante,
        iva_incluido: r.iva_incluido === true,
        estado: r.estado,
        cobrado: r.cobrado !== false,
        fecha: r.fecha,
        hora: r.hora,
        vehiculo_id: r.vehiculo_id,
        conductor_usuario_id: r.conductor_usuario_id || null,
        conductor_nombre: r.conductor_nombre || null
      }))
    ];

    merged.sort((a, b) => {
      const ta = new Date(a.fecha || 0).getTime();
      const tb = new Date(b.fecha || 0).getTime();
      return tb - ta;
    });

    res.json({ reservas: merged });
  } catch (err) {
    console.error('❌ [ADMIN RESERVAS] listado:', err);
    res.status(500).json({ error: 'Error listando reservas' });
  }
});

router.patch('/admin/reservas/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { estado, cobrado } = req.body || {};
    const sets = [];
    const params = [];
    let n = 1;
    if (estado != null) {
      sets.push(`estado=$${n++}`);
      params.push(estado);
    }
    if (typeof cobrado === 'boolean') {
      sets.push(`cobrado=$${n++}`);
      params.push(cobrado);
    }
    if (!sets.length) {
      return res.status(400).json({ error: 'Sin campos para actualizar' });
    }
    sets.push('updated_at=NOW()');
    params.push(id);
    const r = await db.query(
      `UPDATE reservas SET ${sets.join(', ')} WHERE id=$${n} RETURNING id`,
      params
    );
    if (!r.rowCount) return res.status(404).json({ error: 'No encontrado' });
    res.json({ success: true });
  } catch (err) {
    console.error('❌ [ADMIN RESERVAS] patch:', err);
    res.status(500).json({ error: 'Error actualizando reserva' });
  }
});

router.delete('/admin/reservas/:id', async (req, res) => {
  try {
    const r = await db.query('DELETE FROM reservas WHERE id=$1', [req.params.id]);
    if (!r.rowCount) return res.status(404).json({ error: 'No encontrado' });
    res.json({ success: true });
  } catch (err) {
    console.error('❌ [ADMIN RESERVAS] delete:', err);
    res.status(500).json({ error: 'Error eliminando reserva' });
  }
});

module.exports = router;
