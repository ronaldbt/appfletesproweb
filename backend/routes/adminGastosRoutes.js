const express = require('express');
const router = express.Router();
const db = require('../utils/db');

router.get('/admin/gastos', async (req, res) => {
  try {
    const { rows } = await db.query(
      'SELECT * FROM gastos ORDER BY fecha DESC, created_at DESC LIMIT 2000'
    );
    res.json(rows);
  } catch (err) {
    console.error('❌ [GASTOS] listado:', err);
    res.status(500).json({ error: 'Error listando gastos' });
  }
});

router.post('/admin/gastos', async (req, res) => {
  try {
    const { tipo, monto, fecha, descripcion } = req.body || {};
    if (!tipo || monto == null) {
      return res.status(400).json({ error: 'tipo y monto requeridos' });
    }
    const m = Number(monto);
    if (Number.isNaN(m) || m <= 0) {
      return res.status(400).json({ error: 'monto inválido' });
    }
    const f = fecha ? String(fecha).slice(0, 10) : new Date().toISOString().slice(0, 10);
    const { rows } = await db.query(
      `INSERT INTO gastos (tipo, monto, fecha, descripcion)
       VALUES ($1, $2, $3::date, $4) RETURNING *`,
      [String(tipo), m, f, descripcion || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('❌ [GASTOS] crear:', err);
    res.status(500).json({ error: 'Error creando gasto' });
  }
});

router.delete('/admin/gastos/:id', async (req, res) => {
  try {
    const r = await db.query('DELETE FROM gastos WHERE id=$1', [req.params.id]);
    if (!r.rowCount) return res.status(404).json({ error: 'No encontrado' });
    res.json({ success: true });
  } catch (err) {
    console.error('❌ [GASTOS] borrar:', err);
    res.status(500).json({ error: 'Error eliminando gasto' });
  }
});

module.exports = router;
