const express = require('express');
const router = express.Router();
const db = require('../utils/db');

let tablasListas = null;

function ensureTablas() {
  if (!tablasListas) {
    tablasListas = db.query(`
      CREATE TABLE IF NOT EXISTS whatsapp_clics (
        id bigserial PRIMARY KEY,
        creado_en timestamptz NOT NULL DEFAULT now(),
        pagina text,
        origen text,
        sesion text,
        href text
      );
      CREATE INDEX IF NOT EXISTS whatsapp_clics_fecha_idx ON whatsapp_clics (creado_en);
      CREATE TABLE IF NOT EXISTS whatsapp_mensajes (
        id bigserial PRIMARY KEY,
        creado_en timestamptz NOT NULL DEFAULT now(),
        telefono text,
        preview text
      );
      CREATE INDEX IF NOT EXISTS whatsapp_mensajes_fecha_idx ON whatsapp_mensajes (creado_en);
    `);
  }
  return tablasListas;
}

const recientes = new Map();

function repetido(clave) {
  const ahora = Date.now();
  const previo = recientes.get(clave) || 0;
  if (ahora - previo < 2500) return true;
  recientes.set(clave, ahora);
  if (recientes.size > 5000) {
    for (const [k, t] of recientes) {
      if (ahora - t > 10000) recientes.delete(k);
    }
  }
  return false;
}

async function registrarMensajeEntrante(message) {
  try {
    const desde = String(message?.from || '');
    if (!desde || desde.endsWith('@g.us') || desde === 'status@broadcast') return;
    await ensureTablas();
    const telefono = desde.replace(/@.*/, '');
    const preview = String(message.body || message.type || '').slice(0, 160);
    await db.query(
      'INSERT INTO whatsapp_mensajes (telefono, preview) VALUES ($1, $2)',
      [telefono, preview]
    );
  } catch (err) {
    console.error('No se pudo guardar el mensaje de WhatsApp:', err.message);
  }
}

router.post('/whatsapp/clic', async (req, res) => {
  try {
    const pagina = String(req.body?.pagina || '').slice(0, 300);
    const origen = String(req.body?.origen || 'enlace').slice(0, 40);
    const sesion = String(req.body?.sesion || '').slice(0, 80);
    const href = String(req.body?.href || '').slice(0, 500);
    if (repetido(`${sesion}|${pagina}|${origen}`)) {
      return res.json({ ok: true, duplicado: true });
    }
    await ensureTablas();
    await db.query(
      'INSERT INTO whatsapp_clics (pagina, origen, sesion, href) VALUES ($1, $2, $3, $4)',
      [pagina, origen, sesion, href]
    );
    res.json({ ok: true });
  } catch (err) {
    console.error('No se pudo guardar el clic de WhatsApp:', err.message);
    res.status(500).json({ error: 'No se pudo registrar el clic' });
  }
});

router.get('/admin/whatsapp', async (req, res) => {
  try {
    await ensureTablas();
    const [clics, mensajes, sesion] = await Promise.all([
      db.query(`
        SELECT
          to_char((creado_en AT TIME ZONE 'America/Santiago')::date, 'YYYY-MM-DD') AS dia,
          origen,
          pagina,
          sesion,
          creado_en
        FROM whatsapp_clics
        WHERE creado_en >= NOW() - INTERVAL '400 days'
        ORDER BY creado_en DESC
      `),
      db.query(`
        SELECT telefono, preview, creado_en
        FROM whatsapp_mensajes
        WHERE creado_en >= NOW() - INTERVAL '400 days'
        ORDER BY creado_en DESC
      `),
      estadoSesion(req.whatsapp)
    ]);
    const hoy = fechaChile(new Date());
    const hace7 = sumarDias(hoy, -6);
    const mes = hoy.slice(0, 7);
    const filas = clics.rows;
    const en = (desde, hasta) => filas.filter((f) => f.dia >= desde && f.dia <= hasta);
    const delMes = filas.filter((f) => String(f.dia).startsWith(mes));
    const porOrigen = contar(delMes, 'origen');
    const porPagina = contar(delMes, 'pagina').slice(0, 12);
    const porDia = [];
    for (let i = 29; i >= 0; i -= 1) {
      const dia = sumarDias(hoy, -i);
      const lista = filas.filter((f) => f.dia === dia);
      porDia.push({ dia, clics: lista.length, personas: unicos(lista) });
    }
    const msgs = mensajes.rows;
    const msgsMes = msgs.filter((m) => fechaChile(m.creado_en).startsWith(mes));
    res.json({
      hoy: resumen(en(hoy, hoy)),
      semana: resumen(en(hace7, hoy)),
      mes: resumen(delMes),
      porOrigen,
      porPagina,
      porDia,
      eventos: [
        ...filas.map((f) => ({
          tipo: 'clic',
          dia: f.dia,
          hora: horaChile(f.creado_en),
          origen: f.origen,
          pagina: f.pagina
        })),
        ...msgs.map((m) => ({
          tipo: 'mensaje',
          dia: fechaChile(m.creado_en),
          hora: horaChile(m.creado_en),
          telefono: m.telefono,
          preview: m.preview
        }))
      ],
      mensajes: {
        totalMes: msgsMes.length,
        personasMes: new Set(msgsMes.map((m) => m.telefono)).size,
        recientes: msgs.slice(0, 30).map((m) => ({
          telefono: m.telefono,
          preview: m.preview,
          cuando: fechaHoraChile(m.creado_en)
        }))
      },
      sesion,
      business: {
        conectado: false,
        nota: 'La API oficial de WhatsApp Business se conecta en este mismo lugar. Mientras tanto, los mensajes que llegan a la sesión ya vinculada se cuentan aquí.'
      }
    });
  } catch (err) {
    console.error('Error en estadísticas de WhatsApp:', err);
    res.status(500).json({ error: 'No se pudieron cargar las estadísticas de WhatsApp' });
  }
});

router.get('/admin/estadisticas', async (req, res) => {
  try {
    await ensureTablas();
    const [fletes, clics] = await Promise.all([
      db.query(`
        SELECT precio, ayudante, estado,
          to_char((COALESCE(programado_para, created_at) AT TIME ZONE 'America/Santiago')::date, 'YYYY-MM-DD') AS dia
        FROM admin_fletes
        WHERE COALESCE(programado_para, created_at) >= (date_trunc('month', (NOW() AT TIME ZONE 'America/Santiago')) AT TIME ZONE 'America/Santiago')
      `),
      db.query(`
        SELECT sesion, creado_en
        FROM whatsapp_clics
        WHERE creado_en >= date_trunc('month', (NOW() AT TIME ZONE 'America/Santiago'))
      `)
    ]);
    const hoy = fechaChile(new Date());
    const mes = hoy.slice(0, 7);
    const vivos = fletes.rows.filter((f) => {
      const e = String(f.estado || '');
      return !e.startsWith('cancelado') && e !== 'expirado' && String(f.dia).startsWith(mes);
    });
    const hechos = vivos.filter((f) => f.dia <= hoy);
    const futuros = vivos.filter((f) => f.dia > hoy);
    let ventas = 0;
    let plataforma = 0;
    let chofer = 0;
    let ayudante = 0;
    const porDia = {};
    hechos.forEach((f) => {
      const neto = Number(f.precio || 0);
      const p = Math.round(neto * 0.2);
      const c = Math.round(neto * 0.2);
      const a = f.ayudante ? Math.round(neto * 0.1) : 0;
      ventas += neto;
      plataforma += p;
      chofer += c;
      ayudante += a;
      if (!porDia[f.dia]) porDia[f.dia] = { dia: f.dia, fletes: 0, ventas: 0 };
      porDia[f.dia].fletes += 1;
      porDia[f.dia].ventas += neto;
    });
    const personas = unicos(clics.rows.map((c) => ({ sesion: c.sesion })));
    const clicsMes = clics.rows.length;
    res.json({
      mes,
      fletesHechos: hechos.length,
      fletesPorHacer: futuros.length,
      ventas,
      plataforma,
      chofer,
      ayudante,
      empresa: ventas - plataforma - chofer - ayudante,
      clicsWhatsapp: clicsMes,
      personasWhatsapp: personas,
      conversion: personas ? Math.round((hechos.length / personas) * 1000) / 10 : 0,
      porDia: Object.values(porDia).sort((a, b) => a.dia.localeCompare(b.dia))
    });
  } catch (err) {
    console.error('Error en estadísticas:', err);
    res.status(500).json({ error: 'No se pudieron cargar las estadísticas' });
  }
});

function resumen(lista) {
  return { clics: lista.length, personas: unicos(lista) };
}

function unicos(lista) {
  return new Set(lista.map((f) => f.sesion).filter(Boolean)).size;
}

function contar(lista, campo) {
  const map = {};
  lista.forEach((f) => {
    const k = f[campo] || 'sin dato';
    map[k] = (map[k] || 0) + 1;
  });
  return Object.entries(map)
    .map(([nombre, total]) => ({ nombre, total }))
    .sort((a, b) => b.total - a.total);
}

function fechaChile(valor) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Santiago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date(valor));
}

function horaChile(valor) {
  return new Intl.DateTimeFormat('es-CL', {
    timeZone: 'America/Santiago',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date(valor));
}

function fechaHoraChile(valor) {
  return `${fechaChile(valor)} ${horaChile(valor)}`;
}

function sumarDias(clave, dias) {
  const [y, m, d] = clave.split('-').map(Number);
  const fecha = new Date(Date.UTC(y, m - 1, d));
  fecha.setUTCDate(fecha.getUTCDate() + dias);
  return fecha.toISOString().slice(0, 10);
}

async function estadoSesion(client) {
  if (!client) return 'desconectada';
  try {
    const estado = await Promise.race([
      client.getState(),
      new Promise((resolve) => setTimeout(() => resolve('desconocida'), 800))
    ]);
    return estado || 'desconectada';
  } catch (_) {
    return 'desconectada';
  }
}

module.exports = router;
module.exports.registrarMensajeEntrante = registrarMensajeEntrante;
