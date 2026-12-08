const express = require('express');
const router = express.Router();
const db = require('../utils/db');
const { enviarSolicitudAConductores } = require('../chatbots/conductorBot');

function fechaHoyChile (d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Santiago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(d);
}

function combineFechaHora (fecha, hora) {
  if (!fecha) return null;
  const time = (hora && String(hora).trim()) || '12:00';
  const parts = time.split(':');
  const hh = String(Math.min(23, Math.max(0, parseInt(parts[0], 10) || 12))).padStart(2, '0');
  const mm = String(Math.min(59, Math.max(0, parseInt(parts[1], 10) || 0))).padStart(2, '0');
  const fechaStr = String(fecha).slice(0, 10);
  return instanteChile(fechaStr, hh, mm);
}

function instanteChile (fechaStr, hh, mm) {
  const deseado = Date.parse(`${fechaStr}T${hh}:${mm}:00Z`);
  if (Number.isNaN(deseado)) return null;
  let utc = deseado;
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Santiago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  });
  for (let i = 0; i < 3; i += 1) {
    const partes = Object.fromEntries(fmt.formatToParts(new Date(utc)).filter((p) => p.type !== 'literal').map((p) => [p.type, p.value]));
    const visto = Date.parse(`${partes.year}-${partes.month}-${partes.day}T${partes.hour}:${partes.minute}:00Z`);
    const diff = deseado - visto;
    if (!diff) break;
    utc += diff;
  }
  const d = new Date(utc);
  return Number.isNaN(d.getTime()) ? null : d;
}

function fechaClaveChile (valor) {
  if (!valor) return '';
  const d = new Date(valor);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Santiago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(d);
}

// Asegurar tabla admin_fletes sin colisiones de tipo
async function ensureTable() {
  await db.query(`CREATE EXTENSION IF NOT EXISTS pgcrypto;`);
  await db.query(`
    CREATE TABLE IF NOT EXISTS admin_fletes (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid()
    );
  `);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS origen TEXT;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS destino TEXT;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS carga TEXT;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS ayudante BOOLEAN NOT NULL DEFAULT false;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS precio INTEGER;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS nota TEXT;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS cliente_nombre TEXT;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS cliente_telefono TEXT;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS programado_para TIMESTAMPTZ;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS estado TEXT NOT NULL DEFAULT 'enviado';`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS conductor_asignado TEXT;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS conductor_usuario_id INTEGER;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS enviados_a JSONB;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS creado_por TEXT;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS iva_incluido BOOLEAN NOT NULL DEFAULT false;`);
  await db.query(`ALTER TABLE admin_fletes ALTER COLUMN iva_incluido SET DEFAULT false;`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();`);
  await db.query(`ALTER TABLE admin_fletes ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();`);
}

router.use('/admin/fletes', async (req, res, next) => {
  try { await ensureTable(); next(); } catch (err) {
    console.error('❌ [ADMIN FLETES] Error asegurando tabla:', err);
    res.status(500).json({ error: 'DB init error' });
  }
});

router.post('/admin/fletes/send', async (req, res) => {
  try {
    const client = req.whatsapp;
    if (!client || typeof client.sendMessage !== 'function') {
      return res.status(500).json({ error: 'WhatsApp no disponible' });
    }

    const {
      origen,
      destino,
      carga,
      ayudante = false,
      precio = null,
      nota = null,
      creadoPor = null,
      clienteNombre = null,
      clienteTelefono = null,
      programadoPara = null
    } = req.body || {};

    if (!origen || !destino || !carga) {
      return res.status(400).json({ error: 'Campos requeridos: origen, destino, carga' });
    }

    const insertSql = `
      INSERT INTO admin_fletes (
        origen, destino, carga, ayudante, precio, nota,
        cliente_nombre, cliente_telefono, programado_para,
        estado, creado_por
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'enviado',$10)
      RETURNING *
    `;
    const params = [
      origen,
      destino,
      carga,
      !!ayudante,
      precio,
      nota,
      clienteNombre,
      clienteTelefono,
      programadoPara ? new Date(programadoPara) : null,
      creadoPor
    ];
    const { rows } = await db.query(insertSql, params);
    const flete = rows[0];

    await enviarSolicitudAConductores({
      id: flete.id,
      origen: flete.origen,
      destino: flete.destino,
      carga: flete.carga,
      ayudante: flete.ayudante,
      precio: flete.precio,
      nombre: flete.cliente_nombre || 'Cliente',
      telefono: flete.cliente_telefono || '',
      programadoPara: flete.programado_para
    }, req.whatsapp);

    await db.query('UPDATE admin_fletes SET enviados_a = $1, updated_at = NOW() WHERE id = $2', [JSON.stringify({ broadcast: true, at: new Date().toISOString() }), flete.id]);

    res.status(201).json({ success: true, fleteId: flete.id, estado: 'enviado' });
  } catch (err) {
    console.error('❌ [ADMIN FLETES] Error en send:', err);
    res.status(500).json({ error: 'Error enviando a conductores' });
  }
});

router.post('/admin/fletes/:id/estado', async (req, res) => {
  try {
    const { id } = req.params;
    const { estado, cobrado } = req.body || {};
    const valid = ['pendiente', 'enviado', 'asignado', 'en_progreso', 'completado', 'cancelado_admin', 'cancelado_conductor', 'cancelado_cliente', 'expirado'];
    if (!valid.includes(estado)) return res.status(400).json({ error: 'Estado inválido' });
    if (typeof cobrado === 'boolean') {
      await db.query(
        'UPDATE admin_fletes SET estado=$1, cobrado=$2, updated_at=NOW() WHERE id=$3',
        [estado, cobrado, id]
      );
    } else {
      await db.query('UPDATE admin_fletes SET estado=$1, updated_at=NOW() WHERE id=$2', [estado, id]);
    }
    res.json({ success: true });
  } catch (err) {
    console.error('❌ [ADMIN FLETES] Error actualizando estado:', err);
    res.status(500).json({ error: 'Error actualizando estado' });
  }
});

/** Agenda manual (panel reservas): sin broadcast WhatsApp */
router.post('/admin/fletes', async (req, res) => {
  try {
    const {
      nombre, telefono, origen, destino, carga, ayudante, precio, fecha, hora, vehiculoId, ivaIncluido, conductorId, comentario, nota
    } = req.body || {};
    const notaTexto = String(comentario ?? nota ?? '').trim();
    const nombreFinal = String(nombre || '').trim() || notaTexto.slice(0, 120);
    if (!nombreFinal) {
      return res.status(400).json({ error: 'Escribe al menos una nota o un nombre' });
    }
    if (String(fecha || '').slice(0, 10) < fechaHoyChile()) {
      return res.status(400).json({ error: 'No se pueden anotar reservas en días que ya pasaron' });
    }
    const pre = combineFechaHora(fecha, hora);
    const precioInt = precio != null && precio !== ''
      ? parseInt(String(precio).replace(/\D/g, ''), 10)
      : null;
    const { rows } = await db.query(
      `INSERT INTO admin_fletes (
        cliente_nombre, cliente_telefono, origen, destino, carga, ayudante, precio,
        programado_para, estado, vehiculo_id, iva_incluido, conductor_usuario_id, nota
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING *`,
      [
        nombreFinal,
        String(telefono || '').trim(),
        String(origen || '').trim() || 'Por definir',
        String(destino || '').trim() || 'Por definir',
        carga || '',
        !!ayudante,
        Number.isFinite(precioInt) ? precioInt : null,
        pre,
        'pendiente',
        vehiculoId || null,
        ivaIncluido === true,
        conductorId ? parseInt(conductorId, 10) : null,
        String(comentario ?? nota ?? '').trim()
      ]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('❌ [ADMIN FLETES] crear agenda:', err);
    res.status(500).json({ error: 'Error creando flete' });
  }
});

router.patch('/admin/fletes/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const b = req.body || {};
    const sets = [];
    const params = [];
    let n = 1;
    if (b.nombre != null) { sets.push(`cliente_nombre=$${n++}`); params.push(b.nombre); }
    if (b.telefono != null) { sets.push(`cliente_telefono=$${n++}`); params.push(b.telefono); }
    if (b.origen != null) { sets.push(`origen=$${n++}`); params.push(b.origen); }
    if (b.destino != null) { sets.push(`destino=$${n++}`); params.push(b.destino); }
    if (b.carga != null) { sets.push(`carga=$${n++}`); params.push(b.carga); }
    if (b.comentario !== undefined || b.nota !== undefined) {
      sets.push(`nota=$${n++}`);
      params.push(String(b.comentario ?? b.nota ?? '').trim());
    }
    if (typeof b.ayudante === 'boolean') { sets.push(`ayudante=$${n++}`); params.push(b.ayudante); }
    if (b.precio != null && b.precio !== '') {
      const precioInt = parseInt(String(b.precio).replace(/\D/g, ''), 10);
      sets.push(`precio=$${n++}`); params.push(Number.isFinite(precioInt) ? precioInt : null);
    }
    if (b.fecha != null || b.hora != null) {
      const fechaStr = String(b.fecha || '').slice(0, 10);
      if (fechaStr && fechaStr < fechaHoyChile()) {
        const actual = await db.query('SELECT programado_para FROM admin_fletes WHERE id=$1', [id]);
        const guardada = fechaClaveChile(actual.rows[0]?.programado_para);
        if (fechaStr !== guardada) {
          return res.status(400).json({ error: 'No se pueden anotar reservas en días que ya pasaron' });
        }
      }
      const pre = combineFechaHora(b.fecha, b.hora);
      sets.push(`programado_para=$${n++}`); params.push(pre);
    }
    if (b.vehiculoId !== undefined) { sets.push(`vehiculo_id=$${n++}`); params.push(b.vehiculoId || null); }
    if (b.conductorId !== undefined) {
      const cid = b.conductorId ? parseInt(b.conductorId, 10) : null;
      sets.push(`conductor_usuario_id=$${n++}`);
      params.push(Number.isFinite(cid) ? cid : null);
    }
    if (typeof b.ivaIncluido === 'boolean') { sets.push(`iva_incluido=$${n++}`); params.push(b.ivaIncluido); }
    if (typeof b.cobrado === 'boolean') { sets.push(`cobrado=$${n++}`); params.push(b.cobrado); }
    if (!sets.length) return res.status(400).json({ error: 'Sin campos para actualizar' });
    sets.push('updated_at=NOW()');
    params.push(id);
    const r = await db.query(
      `UPDATE admin_fletes SET ${sets.join(', ')} WHERE id=$${n} RETURNING *`,
      params
    );
    if (!r.rowCount) return res.status(404).json({ error: 'No encontrado' });
    res.json(r.rows[0]);
  } catch (err) {
    console.error('❌ [ADMIN FLETES] patch:', err);
    res.status(500).json({ error: 'Error actualizando flete' });
  }
});

router.delete('/admin/fletes/:id', async (req, res) => {
  try {
    const r = await db.query('DELETE FROM admin_fletes WHERE id=$1', [req.params.id]);
    if (!r.rowCount) return res.status(404).json({ error: 'No encontrado' });
    res.json({ success: true });
  } catch (err) {
    console.error('❌ [ADMIN FLETES] delete:', err);
    res.status(500).json({ error: 'Error eliminando flete' });
  }
});

router.get('/admin/fletes', async (req, res) => {
  try {
    const { estado } = req.query; let sql = 'SELECT * FROM admin_fletes'; const params = [];
    if (estado) { sql += ' WHERE estado = $1'; params.push(estado); }
    sql += ' ORDER BY created_at DESC LIMIT 200';
    const { rows } = await db.query(sql, params); res.json(rows);
  } catch (err) {
    console.error('❌ [ADMIN FLETES] Error listando:', err);
    res.status(500).json({ error: 'Error listando fletes' });
  }
});

router.get('/admin/fletes/:id', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM admin_fletes WHERE id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'No encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error('❌ [ADMIN FLETES] Error obteniendo detalle:', err);
    res.status(500).json({ error: 'Error obteniendo detalle' });
  }
});

module.exports = router;
