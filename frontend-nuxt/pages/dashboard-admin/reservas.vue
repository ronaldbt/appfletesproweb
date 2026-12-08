<template>
  <div class="mx-auto max-w-6xl">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <h1 class="text-2xl font-black tracking-tight text-slate-900">Reservas</h1>
      <button @click="loadReservas" class="inline-flex items-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-teal-500/30 transition-colors">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
        Actualizar reservas
      </button>
    </div>

    <ReservasCalendario :events="eventosCalendario" :conductores="conductores" :show-price="esAdmin" class="mb-8" @crear="abrirVentanaFlete" @editar="editarDesdeCalendario" @eliminar="eliminarDesdeCalendario" />

    <div v-if="ventanaFlete" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50" @click.self="cerrarVentanaFlete">
      <div class="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
        <h3 class="text-lg font-black text-slate-900 mb-4">{{ editingFleteId ? 'Editar flete' : 'Nuevo flete' }}</h3>
        <form @submit.prevent="guardarFleteAgenda" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label class="md:col-span-2">
            <span class="text-xs font-bold text-slate-500 uppercase">Nombre persona o empresa</span>
            <input v-model="nuevoFlete.nombre" type="text" required class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none" />
          </label>
          <label v-if="esAdmin">
            <span class="text-xs font-bold text-slate-500 uppercase">Precio ($)</span>
            <input v-model="nuevoFlete.precio" type="text" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none" />
          </label>
          <label>
            <span class="text-xs font-bold text-slate-500 uppercase">Fecha</span>
            <input v-model="nuevoFlete.fecha" type="date" required :min="fechaMinima" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none" />
          </label>
          <label>
            <span class="text-xs font-bold text-slate-500 uppercase">Hora</span>
            <input v-model="nuevoFlete.hora" type="time" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none" />
          </label>
          <label>
            <span class="text-xs font-bold text-slate-500 uppercase">Teléfono</span>
            <input v-model="nuevoFlete.telefono" type="tel" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none" />
          </label>
          <label>
            <span class="text-xs font-bold text-slate-500 uppercase">Conductor</span>
            <select v-model="nuevoFlete.conductorId" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none">
              <option value="">Sin asignar</option>
              <option v-for="c in conductores" :key="c.id" :value="String(c.id)">{{ c.nombre }}</option>
            </select>
          </label>
          <label class="md:col-span-2">
            <span class="text-xs font-bold text-slate-500 uppercase">Origen</span>
            <input v-model="nuevoFlete.origen" type="text" required class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none" />
          </label>
          <label class="md:col-span-2">
            <span class="text-xs font-bold text-slate-500 uppercase">Destino</span>
            <input v-model="nuevoFlete.destino" type="text" required class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none" />
          </label>
          <label>
            <span class="text-xs font-bold text-slate-500 uppercase">¿Con ayudante?</span>
            <select v-model="nuevoFlete.conAyudante" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none">
              <option value="no">No</option>
              <option value="si">Sí</option>
            </select>
          </label>
          <label>
            <span class="text-xs font-bold text-slate-500 uppercase">Camión</span>
            <select v-model="nuevoFlete.vehiculoId" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none">
              <option value="">Sin asignar</option>
              <option v-for="v in vehiculos" :key="v.id" :value="v.id">{{ v.patente }} – {{ v.nombre || v.tipo || 'Camión' }}</option>
            </select>
          </label>
          <label class="md:col-span-2">
            <span class="text-xs font-bold text-slate-500 uppercase">Qué llevar (carga)</span>
            <input v-model="nuevoFlete.carga" type="text" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none" />
          </label>
          <label class="md:col-span-2">
            <span class="text-xs font-bold text-slate-500 uppercase">Comentario</span>
            <textarea v-model="nuevoFlete.comentario" rows="3" placeholder="Cualquier dato extra del flete" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"></textarea>
          </label>
          <div class="md:col-span-2 flex flex-wrap gap-2">
            <button type="submit" class="rounded-xl bg-teal-600 hover:bg-teal-700 px-4 py-2.5 text-sm font-bold text-white">{{ editingFleteId ? 'Guardar cambios' : 'Guardar flete' }}</button>
            <button type="button" @click="cerrarVentanaFlete" class="rounded-xl border-2 border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-600">Cancelar</button>
          </div>
        </form>
      </div>
    </div>

    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm mb-8">
      <h2 class="text-lg font-black text-slate-900 mb-1">Notas por día</h2>
      <p class="text-sm text-slate-500 mb-4">Elige cualquier día desde hoy, anota la hora, el precio y una nota. Queda en la agenda para completarla después.</p>
      <form @submit.prevent="agregarNotaDesdeInicio" class="flex flex-col lg:flex-row gap-2 mb-5 p-3 rounded-xl bg-slate-50 border border-slate-200">
        <input v-model="diaNota" type="date" required :min="fechaHoyChile()" @change="recordarDia(diaNota)" class="rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none" />
        <input v-model="notaInicio.hora" type="time" aria-label="Hora" class="rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none lg:w-32" />
        <input v-if="esAdmin" v-model="notaInicio.precio" type="text" inputmode="numeric" placeholder="Precio" aria-label="Precio" class="rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none lg:w-32" />
        <input v-model="notaInicio.texto" type="text" required placeholder="Nota rápida: cliente, dirección o lo que sea" class="flex-1 rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none" />
        <button type="submit" class="rounded-xl bg-teal-600 hover:bg-teal-700 px-4 py-2 text-sm font-bold text-white">Agregar a la agenda</button>
      </form>
      <div class="space-y-4">
        <article v-for="dia in diasNotas" :key="dia.fecha" class="rounded-xl border border-slate-200 overflow-hidden">
          <header class="bg-slate-50 px-4 py-2 border-b border-slate-200">
            <h3 class="text-sm font-black text-slate-900 capitalize">{{ dia.titulo }}</h3>
          </header>
          <ul v-if="dia.items.length" class="divide-y divide-slate-100">
            <li v-for="f in dia.items" :key="f.id" class="px-4 py-3 flex flex-wrap items-start justify-between gap-2">
              <div>
                <p class="text-sm font-bold text-slate-900">
                  <span v-if="f.hora" class="text-teal-700">{{ formatTime(f.hora) }}</span>
                  <span v-if="esAdmin && f.precio" class="text-slate-700">{{ formatPrecio(f.precio) === '—' ? '' : '$' + formatPrecio(f.precio) }}</span>
                  {{ f.nombre || 'Nota' }}
                </p>
                <p v-if="f.comentario && f.comentario !== f.nombre" class="text-sm text-slate-600">{{ f.comentario }}</p>
                <p v-if="notaIncompleta(f)" class="text-xs font-bold text-amber-700 mt-1">Falta completar</p>
              </div>
              <div class="flex items-center gap-3">
                <button type="button" @click="completarNota(f)" class="text-xs font-bold text-teal-700 hover:underline">Completar</button>
                <button type="button" @click="eliminarFleteAgenda(f.id)" class="text-xs font-bold text-red-600 hover:underline">Eliminar</button>
              </div>
            </li>
          </ul>
          <form @submit.prevent="agregarNotaRapida(dia.fecha)" class="flex flex-col sm:flex-row gap-2 p-3 bg-white">
            <input v-model="borrador(dia.fecha).hora" type="time" aria-label="Hora" class="rounded-xl border-2 border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none sm:w-32" />
            <input v-if="esAdmin" v-model="borrador(dia.fecha).precio" type="text" inputmode="numeric" placeholder="Precio" aria-label="Precio" class="rounded-xl border-2 border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none sm:w-32" />
            <input v-model="borrador(dia.fecha).texto" type="text" required placeholder="Nota rápida: cliente, dirección o lo que sea" class="flex-1 rounded-xl border-2 border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none" />
            <button type="submit" class="rounded-xl bg-teal-600 hover:bg-teal-700 px-4 py-2 text-sm font-bold text-white">Agregar</button>
          </form>
        </article>
      </div>
    </section>

    <!-- Agenda de fletes (anotados por teléfono) -->
    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm mb-8">
      <h2 class="text-lg font-black text-slate-900 mb-4">Agenda de fletes</h2>
      <p class="text-sm text-slate-500 mb-4">Anota aquí los fletes que te confirman por teléfono. Se borran solos después de un mes. 24 h antes puedes enviarte un recordatorio por WhatsApp.</p>

      <!-- Fletes mañana: recordatorio WhatsApp -->
      <div v-if="fletesManana.length > 0" class="mb-6 p-4 rounded-xl bg-teal-50 border border-teal-200">
        <h3 class="text-sm font-black text-teal-800 uppercase tracking-wider mb-3">Fletes mañana – recordatorio</h3>
        <div class="space-y-2">
          <a v-for="f in fletesManana" :key="f.id" :href="whatsappRecordatorioUrl(f)" target="_blank" rel="noopener"
             class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-white border border-teal-100 hover:border-teal-300 transition-colors">
            <span class="text-sm font-medium text-slate-800">{{ f.nombre || '—' }} · {{ f.origen }} → {{ f.destino }}</span>
            <span class="text-xs text-slate-500">Tel: {{ f.telefono }}{{ esAdmin && f.precio ? ' · $' + formatPrecio(f.precio) : '' }}</span>
            <span class="inline-flex items-center gap-1 text-xs font-bold text-teal-600">Abrir WhatsApp</span>
          </a>
        </div>
      </div>

      <!-- Formulario nuevo / editar flete -->
      <form id="form-agenda" @submit.prevent="guardarFleteAgenda" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200" :class="{ 'ring-2 ring-teal-300': editingFleteId }">
        <label class="md:col-span-2">
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Nombre persona o empresa</span>
          <input v-model="nuevoFlete.nombre" type="text" required placeholder="Ej: Juan Pérez / Empresa XYZ" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none" />
        </label>
        <label v-if="esAdmin">
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Precio del flete ($)</span>
          <input v-model="nuevoFlete.precio" type="text" placeholder="Ej: 45000" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none" />
        </label>
        <label>
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Fecha del flete</span>
          <input v-model="nuevoFlete.fecha" type="date" required :min="fechaMinima" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none" />
        </label>
        <label>
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Hora del flete</span>
          <input v-model="nuevoFlete.hora" type="time" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none" />
        </label>
        <label>
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Teléfono cliente</span>
          <input v-model="nuevoFlete.telefono" type="tel" required placeholder="+56912345678" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none" />
        </label>
        <label class="md:col-span-2">
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Origen</span>
          <input v-model="nuevoFlete.origen" type="text" required placeholder="Dirección origen" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none" />
        </label>
        <label class="md:col-span-2">
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Destino</span>
          <input v-model="nuevoFlete.destino" type="text" required placeholder="Dirección destino" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none" />
        </label>
        <label>
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">¿Con ayudante?</span>
          <select v-model="nuevoFlete.conAyudante" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none">
            <option value="no">No</option>
            <option value="si">Sí</option>
          </select>
        </label>
        <label>
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Conductor</span>
          <select v-model="nuevoFlete.conductorId" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none">
            <option value="">Sin asignar</option>
            <option v-for="c in conductores" :key="c.id" :value="String(c.id)">{{ c.nombre }}</option>
          </select>
        </label>
        <label>
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Camión (flota propia)</span>
          <select v-model="nuevoFlete.vehiculoId" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none">
            <option value="">Sin asignar</option>
            <option v-for="v in vehiculos" :key="v.id" :value="v.id">{{ v.patente }} – {{ v.nombre || v.tipo || 'Camión' }}</option>
          </select>
        </label>
        <label class="md:col-span-2 lg:col-span-3">
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Qué llevar (carga)</span>
          <input v-model="nuevoFlete.carga" type="text" placeholder="Ej: muebles, cajas, refrigerador" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none" />
        </label>
        <label class="md:col-span-2 lg:col-span-3">
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Comentario</span>
          <textarea v-model="nuevoFlete.comentario" rows="2" placeholder="Cualquier dato extra del flete" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none"></textarea>
        </label>
        <label v-if="esAdmin" class="md:col-span-2 lg:col-span-3 flex items-center gap-2">
          <input v-model="nuevoFlete.ivaIncluido" type="checkbox" class="rounded border-slate-300 text-teal-600 focus:ring-teal-500" />
          <span class="text-sm font-medium text-slate-700">El precio incluye IVA</span>
        </label>
        <div class="md:col-span-2 lg:col-span-3 flex flex-wrap gap-2">
          <button type="submit" class="rounded-xl bg-teal-600 hover:bg-teal-700 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-teal-500/30 transition-colors">
            {{ editingFleteId ? 'Guardar cambios' : 'Guardar flete en agenda' }}
          </button>
          <button v-if="editingFleteId" type="button" @click="cancelarEdicionFlete" class="rounded-xl border-2 border-slate-300 hover:border-slate-400 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors">
            Cancelar
          </button>
        </div>
      </form>

      <!-- Lista de fletes guardados (futuros, sin pasar 1 mes) -->
      <div class="overflow-x-auto rounded-xl border border-slate-200">
        <table class="min-w-full text-sm">
          <thead>
            <tr class="bg-slate-50 text-slate-700">
              <th class="px-4 py-3 text-left font-bold">Fecha</th>
              <th class="px-4 py-3 text-left font-bold">Hora</th>
              <th class="px-4 py-3 text-left font-bold">Nombre</th>
              <th class="px-4 py-3 text-left font-bold">Origen → Destino</th>
              <th class="px-4 py-3 text-left font-bold">Carga</th>
              <th v-if="esAdmin" class="px-4 py-3 text-left font-bold">Precio</th>
              <th class="px-4 py-3 text-left font-bold">Camión</th>
              <th class="px-4 py-3 text-left font-bold">Ayudante</th>
              <th class="px-4 py-3 text-left font-bold">Teléfono</th>
              <th class="px-4 py-3 text-left font-bold">Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="f in agendaFletes" :key="f.id" class="border-t border-slate-200 hover:bg-slate-50/80">
              <td class="px-4 py-3 font-medium text-slate-800">{{ formatDate(f.fecha) }}</td>
              <td class="px-4 py-3 text-slate-700">{{ formatTime(f.hora) }}</td>
              <td class="px-4 py-3 font-medium text-slate-800">{{ f.nombre || '—' }}</td>
              <td class="px-4 py-3 text-slate-700">{{ f.origen }} → {{ f.destino }}</td>
              <td class="px-4 py-3 text-slate-600">{{ f.carga || '—' }}</td>
              <td v-if="esAdmin" class="px-4 py-3 font-bold text-slate-900">{{ f.precio ? '$' + formatPrecio(f.precio) : '—' }}</td>
              <td class="px-4 py-3 text-slate-600">{{ getVehiculoLabel(f.vehiculoId) }}</td>
              <td class="px-4 py-3">{{ f.conAyudante === 'si' ? 'Sí' : 'No' }}</td>
              <td class="px-4 py-3"><a v-if="f.telefono" :href="`https://wa.me/${(f.telefono || '').replace(/\D/g, '')}`" target="_blank" rel="noopener" class="text-teal-600 font-bold hover:underline">{{ f.telefono }}</a><span v-else class="text-slate-400">—</span></td>
              <td class="px-4 py-3 flex flex-wrap gap-2">
                <button type="button" @click="editarFleteAgenda(f)" class="text-teal-600 hover:text-teal-700 font-bold text-xs">Editar</button>
                <button type="button" @click="eliminarFleteAgenda(f.id)" class="text-red-600 hover:text-red-700 font-bold text-xs">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>
        <p v-if="agendaFletes.length === 0" class="p-6 text-center text-slate-500 text-sm">No hay fletes de hoy ni próximos. Los anteriores siguen en el calendario, en la vista Por mes.</p>
      </div>
    </section>

    <!-- Reservas del sistema (API) -->
    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 class="text-lg font-black text-slate-900 mb-4">Reservas del sistema</h2>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div class="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p class="text-xs font-bold text-slate-500 uppercase">Total</p>
          <p class="text-2xl font-black text-slate-900">{{ reservasStats.total }}</p>
        </div>
        <div class="rounded-xl border border-slate-200 bg-amber-50 p-4">
          <p class="text-xs font-bold text-slate-500 uppercase">Pendientes</p>
          <p class="text-2xl font-black text-amber-700">{{ reservasStats.pendientes }}</p>
        </div>
        <div class="rounded-xl border border-slate-200 bg-teal-50 p-4">
          <p class="text-xs font-bold text-slate-500 uppercase">Completadas</p>
          <p class="text-2xl font-black text-teal-700">{{ reservasStats.completadas }}</p>
        </div>
        <div v-if="esAdmin" class="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p class="text-xs font-bold text-slate-500 uppercase">Ingresos</p>
          <p class="text-xl font-black text-slate-900">${{ reservasStats.ingresos.toLocaleString('es-CL') }}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <input v-model="searchTerm" placeholder="Buscar..." class="md:col-span-2 rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none" />
        <select v-model="filterEstado" class="rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none">
          <option value="">Todos los estados</option>
          <option value="pendiente">Pendiente</option>
          <option value="confirmado">Confirmado</option>
          <option value="en_proceso">En Proceso</option>
          <option value="completado">Completado</option>
          <option value="cancelado">Cancelado</option>
        </select>
        <input v-model="filterFecha" type="date" class="rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none" />
      </div>

      <div class="overflow-x-auto rounded-xl border border-slate-200">
        <table class="min-w-full text-sm">
          <thead>
            <tr class="bg-slate-50 text-slate-700">
              <th class="px-4 py-3 text-left font-bold">ID</th>
              <th class="px-4 py-3 text-left font-bold">Cliente</th>
              <th class="px-4 py-3 text-left font-bold">Ruta</th>
              <th v-if="esAdmin" class="px-4 py-3 text-left font-bold">Precio</th>
              <th v-if="esAdmin" class="px-4 py-3 text-left font-bold">IVA</th>
              <th class="px-4 py-3 text-left font-bold">Estado</th>
              <th v-if="esAdmin" class="px-4 py-3 text-left font-bold">Cobrado</th>
              <th class="px-4 py-3 text-left font-bold">Fecha y hora</th>
              <th class="px-4 py-3 text-left font-bold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="reserva in filteredReservas" :key="(reserva.source || 'reserva') + '-' + reserva.id" class="border-t border-slate-200 hover:bg-slate-50/80">
              <td class="px-4 py-3 font-mono text-slate-600">#{{ String(reserva.id).slice(0, 8) }}{{ reserva.source === 'flete' ? '…' : '' }}</td>
              <td class="px-4 py-3">
                <div class="font-medium text-slate-900">{{ reserva.usuario_nombre || '—' }}</div>
                <div class="text-xs text-slate-500">{{ reserva.usuario_email || '' }}</div>
              </td>
              <td class="px-4 py-3 text-slate-700">
                <div>{{ reserva.origen }}</div>
                <div class="text-teal-600">→ {{ reserva.destino }}</div>
              </td>
              <td v-if="esAdmin" class="px-4 py-3 font-bold text-slate-900">${{ (reserva.precio != null ? reserva.precio : 0).toLocaleString('es-CL') }}</td>
              <td v-if="esAdmin" class="px-4 py-3 text-slate-600">{{ reserva.iva_incluido === true ? 'Sí' : 'No' }}</td>
              <td class="px-4 py-3">
                <span class="px-2 py-1 text-xs font-bold rounded-full" :class="getEstadoClass(reserva.estado)">{{ getEstadoText(reserva.estado) }}</span>
              </td>
              <td v-if="esAdmin" class="px-4 py-3">
                <span v-if="reserva.estado !== 'completado'" class="text-slate-400">—</span>
                <span v-else-if="reserva.cobrado !== false" class="text-emerald-600 font-medium">Sí</span>
                <span v-else class="text-amber-600 font-medium">Por cobrar</span>
              </td>
              <td class="px-4 py-3 text-slate-600">{{ formatDate(reserva.fecha) }} {{ reserva.hora || '' }}</td>
              <td class="px-4 py-3 flex flex-wrap gap-2">
                <button v-if="reserva.estado !== 'completado' && !estadoEsCancelado(reserva.estado)" @click="marcarCompletado(reserva)" class="text-teal-600 hover:text-teal-700 font-bold text-xs">Completado</button>
                <button v-if="esAdmin && reserva.estado === 'completado' && reserva.cobrado === false" @click="marcarCobrado(reserva)" class="text-emerald-600 hover:underline font-bold text-xs">Marcar cobrado</button>
                <button v-if="!estadoEsCancelado(reserva.estado)" @click="cancelarReserva(reserva)" class="text-amber-600 hover:underline font-bold text-xs">Cancelar</button>
                <button @click="viewReserva(reserva)" class="text-slate-600 hover:underline font-bold text-xs">Ver</button>
                <button type="button" @click="eliminarDesdeCalendario({ rawId: reserva.id, source: reserva.source || 'reserva', titulo: reserva.usuario_nombre })" class="text-red-600 hover:underline font-bold text-xs">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="mt-4 text-sm text-slate-500">Mostrando {{ filteredReservas.length }} de {{ reservasDesdeHoy.length }} reservas</p>
    </section>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'admin' })
import { ref, reactive, computed, onMounted } from 'vue'
import { apiUrl } from '../../config/api.js'

const WHATSAPP_NUMERO = '56983420052'
const UN_MES_MS = 30 * 24 * 60 * 60 * 1000

const esAdmin = ref(false)
const reservas = ref([])
const vehiculos = ref([])
const conductores = ref([])
const searchTerm = ref('')
const filterEstado = ref('')
const filterFecha = ref('')

const editingFleteId = ref(null)
const ventanaFlete = ref(false)
const borradores = reactive({})
const diaNota = ref(fechaHoyChile())
const notaInicio = reactive({ texto: '', hora: '', precio: '' })
const diasElegidos = ref([])
const fechaOriginal = ref('')
const nuevoFlete = ref({
  nombre: '',
  precio: '',
  fecha: '',
  hora: '',
  origen: '',
  destino: '',
  carga: '',
  conAyudante: 'no',
  telefono: '',
  vehiculoId: '',
  conductorId: '',
  comentario: '',
  ivaIncluido: false
})

// Agenda de fletes desde la base de datos (API), sincronizada en todos los dispositivos
function mapReservaToAgendaFlete(r) {
  const fechaIso = r.fecha ? (typeof r.fecha === 'string' ? r.fecha : new Date(r.fecha).toISOString()) : ''
  return {
    id: r.id,
    nombre: r.usuario_nombre ?? '',
    telefono: (r.usuario_telefono ?? '').toString().replace(/\D/g, '').replace(/^0/, '56') || '',
    fecha: fechaIso,
    hora: r.hora ?? '',
    origen: r.origen ?? '',
    destino: r.destino ?? '',
    carga: r.carga ?? '',
    precio: r.precio != null ? parseFloat(r.precio) : null,
    vehiculoId: r.vehiculo_id ?? null,
    conductorId: r.conductor_usuario_id ?? null,
    comentario: r.nota || '',
    conAyudante: r.ayudante ? 'si' : 'no',
    ivaIncluido: r.iva_incluido === true
  }
}

function fechaClave(fecha) {
  if (!fecha) return ''
  const d = new Date(fecha)
  if (Number.isNaN(d.getTime())) {
    const m = String(fecha).match(/^(\d{4}-\d{2}-\d{2})/)
    return m ? m[1] : ''
  }
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Santiago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(d)
}

function esHoyODespues(fecha) {
  const key = fechaClave(fecha)
  return !!key && key >= fechaHoyChile()
}

const reservasDesdeHoy = computed(() => reservas.value.filter(r => esHoyODespues(r.fecha)))

function addDaysClave (clave, n) {
  const [y, m, d] = clave.split('-').map(Number)
  const dt = new Date(y, m - 1, d)
  dt.setDate(dt.getDate() + n)
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`
}

function tituloDiaNota (clave) {
  const [y, m, d] = clave.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })
}

function borrador (fecha) {
  if (!borradores[fecha]) borradores[fecha] = { texto: '', hora: '', precio: '' }
  return borradores[fecha]
}

function notaIncompleta (f) {
  const tel = String(f.telefono || '').replace(/\D/g, '')
  return !tel || f.origen === 'Por definir' || f.destino === 'Por definir'
}

const diasNotas = computed(() => {
  const hoy = fechaHoyChile()
  const claves = []
  for (let i = 0; i < 7; i++) claves.push(addDaysClave(hoy, i))
  diasElegidos.value.forEach((k) => { if (k >= hoy && !claves.includes(k)) claves.push(k) })
  agendaFletes.value.forEach((f) => {
    const k = (f.fecha || '').slice(0, 10)
    if (k >= hoy && !claves.includes(k)) claves.push(k)
  })
  claves.sort()
  return claves.map((fecha) => ({
    fecha,
    titulo: tituloDiaNota(fecha),
    items: agendaFletes.value
      .filter((f) => (f.fecha || '').slice(0, 10) === fecha)
      .slice()
      .sort((a, b) => String(a.hora || '99:99').localeCompare(String(b.hora || '99:99')))
  }))
})

function recordarDia (fecha) {
  if (!fecha || fecha < fechaHoyChile()) return
  if (!diasElegidos.value.includes(fecha)) diasElegidos.value = [...diasElegidos.value, fecha].sort()
}

async function guardarNota ({ fecha, texto, hora, precio, alTerminar }) {
  const nota = (texto || '').trim()
  if (!nota) return
  if (!fecha || fecha < fechaHoyChile()) {
    alert('Elige un día de hoy en adelante.')
    return
  }
  recordarDia(fecha)
  const precioLimpio = esAdmin.value ? String(precio || '').replace(/\D/g, '') : ''
  try {
    const res = await fetch(apiUrl('/api/admin/fletes'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre: nota.slice(0, 120),
        comentario: nota,
        fecha,
        hora: hora || null,
        precio: precioLimpio || null,
        telefono: '',
        origen: 'Por definir',
        destino: 'Por definir',
        carga: '',
        ayudante: false
      })
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || 'No se pudo guardar la nota')
    if (alTerminar) alTerminar()
    await loadReservas()
  } catch (err) {
    alert(err.message || 'No se pudo guardar la nota')
  }
}

async function agregarNotaRapida (fecha) {
  const b = borrador(fecha)
  await guardarNota({
    fecha,
    texto: b.texto,
    hora: b.hora,
    precio: b.precio,
    alTerminar: () => {
      b.texto = ''
      b.hora = ''
      b.precio = ''
    }
  })
}

async function agregarNotaDesdeInicio () {
  await guardarNota({
    fecha: diaNota.value,
    texto: notaInicio.texto,
    hora: notaInicio.hora,
    precio: notaInicio.precio,
    alTerminar: () => {
      notaInicio.texto = ''
      notaInicio.hora = ''
      notaInicio.precio = ''
    }
  })
}

function completarNota (f) {
  editarFleteAgenda(f)
  const form = document.getElementById('form-agenda')
  if (form) form.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const agendaFletes = computed(() => {
  return reservasDesdeHoy.value
    .filter(r => r.source === 'flete')
    .map(mapReservaToAgendaFlete)
})

const fletesManana = computed(() => {
  const manana = new Date()
  manana.setDate(manana.getDate() + 1)
  const mananaStr = `${manana.getFullYear()}-${String(manana.getMonth() + 1).padStart(2, '0')}-${String(manana.getDate()).padStart(2, '0')}`
  return agendaFletes.value.filter(f => (f.fecha || '').slice(0, 10) === mananaStr)
})

function formatPrecio(val) {
  if (val == null || val === '') return '—'
  const n = parseInt(String(val).replace(/\D/g, ''), 10)
  if (isNaN(n)) return String(val)
  return n.toLocaleString('es-CL')
}

function whatsappRecordatorioUrl(f) {
  const precioStr = esAdmin.value && f.precio ? `\n• Precio: $${formatPrecio(f.precio)}` : ''
  const horaStr = f.hora ? `\n• Hora: ${formatTime(f.hora)}` : ''
  const msg = `Recordatorio FletesPro: Tienes un flete mañana.\n• Cliente: ${f.nombre || '—'}\n• Origen: ${f.origen}\n• Destino: ${f.destino}\n• Carga: ${f.carga || '—'}${horaStr}${precioStr}\n• Teléfono: ${f.telefono}\n• Ayudante: ${f.conAyudante === 'si' ? 'Sí' : 'No'}`
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(msg)}`
}

function getVehiculoLabel(vehiculoId) {
  if (!vehiculoId) return '—'
  const v = vehiculos.value.find(x => x.id === vehiculoId)
  return v ? (v.patente + (v.nombre ? ' ' + v.nombre : '')) : '—'
}

function fechaHoyChile() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Santiago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date())
}

const fechaMinima = computed(() => {
  const hoy = fechaHoyChile()
  if (editingFleteId.value && fechaOriginal.value && fechaOriginal.value < hoy) return fechaOriginal.value
  return hoy
})

async function guardarFleteAgenda() {
  const hoy = fechaHoyChile()
  if (nuevoFlete.value.fecha && nuevoFlete.value.fecha < hoy && nuevoFlete.value.fecha !== fechaOriginal.value) {
    alert('No se pueden anotar reservas en días que ya pasaron. El historial sigue guardado.')
    return
  }
  const f = {
    nombre: (nuevoFlete.value.nombre || '').trim(),
    precio: (nuevoFlete.value.precio || '').trim().replace(/\D/g, '') || null,
    fecha: nuevoFlete.value.fecha,
    hora: (nuevoFlete.value.hora || '').trim() || null,
    origen: nuevoFlete.value.origen,
    destino: nuevoFlete.value.destino,
    carga: nuevoFlete.value.carga,
    conAyudante: nuevoFlete.value.conAyudante,
    telefono: nuevoFlete.value.telefono.replace(/\D/g, '').replace(/^0/, '56'),
    vehiculoId: nuevoFlete.value.vehiculoId || null,
    conductorId: nuevoFlete.value.conductorId || null,
    comentario: (nuevoFlete.value.comentario || '').trim(),
    ivaIncluido: nuevoFlete.value.ivaIncluido !== false
  }
  console.log('📋 [Reservas] Flete a guardar:', f)

  if (editingFleteId.value) {
    try {
      const url = apiUrl(`/api/admin/fletes/${editingFleteId.value}`)
      const payload = {
        nombre: f.nombre,
        telefono: f.telefono,
        origen: f.origen,
        destino: f.destino,
        carga: f.carga || '',
        ayudante: f.conAyudante === 'si',
        fecha: f.fecha,
        hora: f.hora,
        vehiculoId: f.vehiculoId || null,
        conductorId: f.conductorId || null,
        comentario: f.comentario
      }
      if (esAdmin.value) {
        payload.precio = f.precio
        payload.ivaIncluido = f.ivaIncluido !== false
      }
      const res = await fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Error actualizando flete')
      console.log('✅ [Reservas] Flete actualizado en BD.')
    } catch (err) {
      console.error('❌ [Reservas] Error actualizando flete:', err)
      alert('Error al actualizar: ' + (err.message || 'Error desconocido'))
      return
    }
  } else {
    try {
      const url = apiUrl('/api/admin/fletes')
      const payload = {
        nombre: f.nombre,
        telefono: f.telefono,
        origen: f.origen,
        destino: f.destino,
        carga: f.carga || '',
        ayudante: f.conAyudante === 'si',
        fecha: f.fecha,
        hora: f.hora,
        vehiculoId: f.vehiculoId || null,
        conductorId: f.conductorId || null,
        comentario: f.comentario
      }
      if (esAdmin.value) {
        payload.precio = f.precio
        payload.ivaIncluido = f.ivaIncluido !== false
      }
      console.log('📋 [Reservas] POST URL:', url)
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const data = await res.json().catch(() => ({}))
      console.log('📋 [Reservas] Respuesta status:', res.status)
      if (!res.ok) throw new Error(data.error || 'Error creando flete')
      console.log('✅ [Reservas] Flete guardado en BD.')
    } catch (err) {
      console.error('❌ [Reservas] Error guardando en backend:', err)
      alert('Error al guardar: ' + (err.message || 'Error desconocido'))
      return
    }
  }
  await loadReservas()
  cancelarEdicionFlete()
  ventanaFlete.value = false
}

function editarFleteAgenda(f) {
  editingFleteId.value = f.id
  fechaOriginal.value = fechaClave(f.fecha)
  nuevoFlete.value = {
    nombre: f.nombre || '',
    precio: f.precio != null ? String(f.precio) : '',
    fecha: fechaClave(f.fecha),
    hora: f.hora || '',
    origen: f.origen || '',
    destino: f.destino || '',
    carga: f.carga || '',
    conAyudante: f.conAyudante === 'si' ? 'si' : 'no',
    telefono: f.telefono ? (String(f.telefono).startsWith('56') ? String(f.telefono) : '56' + String(f.telefono)) : '',
    vehiculoId: f.vehiculoId || '',
    conductorId: f.conductorId ? String(f.conductorId) : '',
    comentario: f.comentario || '',
    ivaIncluido: f.ivaIncluido !== false
  }
}

function abrirVentanaFlete ({ fecha, hora, conductorId }) {
  const hoy = fechaHoyChile()
  if (fecha && fecha < hoy) {
    alert('No se pueden anotar reservas en días que ya pasaron.')
    return
  }
  cancelarEdicionFlete()
  nuevoFlete.value.fecha = fecha || hoy
  nuevoFlete.value.hora = hora || ''
  nuevoFlete.value.conductorId = conductorId ? String(conductorId) : ''
  ventanaFlete.value = true
}

function cerrarVentanaFlete () {
  ventanaFlete.value = false
  cancelarEdicionFlete()
}

function cancelarEdicionFlete() {
  editingFleteId.value = null
  fechaOriginal.value = ''
  nuevoFlete.value = { nombre: '', precio: '', fecha: '', hora: '', origen: '', destino: '', carga: '', conAyudante: 'no', telefono: '', vehiculoId: '', conductorId: '', comentario: '', ivaIncluido: false }
}

function editarDesdeCalendario (ev) {
  const original = reservas.value.find((r) => String(r.id) === String(ev.rawId) && (r.source || 'flete') === (ev.source || 'flete'))
  if (!original) {
    alert('No se encontró el flete.')
    return
  }
  if (original.source === 'reserva') {
    alert('Esa reserva del sistema no se edita desde aquí. Puedes eliminarla con la X.')
    return
  }
  editarFleteAgenda(mapReservaToAgendaFlete(original))
  ventanaFlete.value = true
}

async function eliminarDesdeCalendario (ev) {
  const id = ev?.rawId
  if (!id) return
  const nombre = ev.titulo || 'este flete'
  if (!confirm(`¿Eliminar ${nombre}?\n\nSe borra del calendario, de la agenda y de la base de datos.`)) return
  const source = ev.source === 'reserva' ? 'reserva' : 'flete'
  try {
    const res = await fetch(apiUrl(`/api/admin/${source === 'reserva' ? 'reservas' : 'fletes'}/${id}`), { method: 'DELETE' })
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Error eliminando')
    await loadReservas()
    if (editingFleteId.value === id) {
      cancelarEdicionFlete()
      ventanaFlete.value = false
    }
  } catch (err) {
    console.error('❌ [Reservas] Error eliminando flete:', err)
    alert('Error al eliminar: ' + (err.message || 'Error desconocido'))
  }
}

async function eliminarFleteAgenda(id) {
  await eliminarDesdeCalendario({ rawId: id, source: 'flete', titulo: 'este flete' })
}

const reservasStats = computed(() => {
  const lista = reservasDesdeHoy.value
  const total = lista.length
  const pendientes = lista.filter(r => r.estado === 'pendiente').length
  const completadas = lista.filter(r => r.estado === 'completado').length
  const ingresos = lista.filter(r => r.estado === 'completado').reduce((sum, r) => sum + parseFloat(r.precio || 0), 0)
  return { total, pendientes, completadas, ingresos }
})

const eventosCalendario = computed(() => {
  return reservas.value.map((r) => {
    const dia = fechaClave(r.fecha)
    if (!dia) return null
    const hora = formatTime(r.hora)
    return {
      id: `${r.source || 'reserva'}-${r.id}`,
      rawId: r.id,
      fecha: dia,
      hora: hora === '—' ? '' : hora,
      titulo: r.usuario_nombre || 'Reserva',
      origen: r.origen || '',
      destino: r.destino || '',
      carga: r.carga || '',
      precio: r.precio,
      estado: r.estado || 'pendiente',
      source: r.source || 'reserva',
      conductorId: r.conductor_usuario_id || null,
      conductorNombre: r.conductor_nombre || '',
      comentario: r.nota || '',
      telefono: r.usuario_telefono || '',
      ayudante: !!r.ayudante,
      ivaIncluido: r.iva_incluido === true
    }
  }).filter(Boolean)
})

const filteredReservas = computed(() => {
  let list = reservasDesdeHoy.value
  if (searchTerm.value) {
    const q = searchTerm.value.toLowerCase()
    list = list.filter(r =>
      (r.usuario_nombre || '').toLowerCase().includes(q) ||
      (r.origen || '').toLowerCase().includes(q) ||
      (r.destino || '').toLowerCase().includes(q)
    )
  }
  if (filterEstado.value) list = list.filter(r => r.estado === filterEstado.value)
  if (filterFecha.value) list = list.filter(r => (r.fecha || '').split('T')[0] === filterFecha.value)
  return list
})

// Parsea YYYY-MM-DD como fecha local (evita que se muestre un día menos por UTC)
function parseDateLocal(dateString) {
  if (!dateString) return null
  const s = String(dateString).trim()
  const match = s.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (match) {
    const [, y, m, d] = match.map(Number)
    return new Date(y, m - 1, d)
  }
  return new Date(s)
}

function formatDate(dateString) {
  const d = parseDateLocal(dateString)
  if (!d || isNaN(d.getTime())) return '—'
  return d.toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

function formatTime(hora) {
  if (!hora) return '—'
  const s = String(hora).trim()
  if (!s) return '—'
  if (/^\d{1,2}:\d{2}$/.test(s)) return s
  if (/^\d{1,2}:\d{2}:\d{2}/.test(s)) return s.slice(0, 5)
  return s
}

function formatDateTime(dateString, hora) {
  const d = formatDate(dateString)
  const t = formatTime(hora)
  if (d === '—' && t === '—') return '—'
  if (t === '—') return d
  return `${d} ${t}`
}

function getEstadoClass(estado) {
  const map = {
    pendiente: 'bg-amber-100 text-amber-800',
    confirmado: 'bg-sky-100 text-sky-800',
    en_proceso: 'bg-violet-100 text-violet-800',
    completado: 'bg-teal-100 text-teal-800',
    enviado: 'bg-amber-100 text-amber-800',
    asignado: 'bg-sky-100 text-sky-800',
    cancelado: 'bg-red-100 text-red-800',
    cancelado_admin: 'bg-red-100 text-red-800',
    cancelado_conductor: 'bg-red-100 text-red-800',
    cancelado_cliente: 'bg-red-100 text-red-800',
    expirado: 'bg-slate-200 text-slate-700'
  }
  return map[estado] || 'bg-slate-100 text-slate-800'
}

function getEstadoText(estado) {
  const map = {
    pendiente: 'Pendiente',
    confirmado: 'Confirmado',
    en_proceso: 'En Proceso',
    completado: 'Completado',
    cancelado: 'Cancelado',
    enviado: 'Enviado',
    asignado: 'Asignado',
    cancelado_admin: 'Cancelado',
    cancelado_conductor: 'Cancelado',
    cancelado_cliente: 'Cancelado',
    expirado: 'Expirado'
  }
  return map[estado] || estado
}

function estadoEsCancelado(estado) {
  return !estado || estado === 'cancelado' || (String(estado).startsWith && String(estado).startsWith('cancelado'))
}

async function marcarCompletado(item) {
  if (!confirm('¿Marcar como realizado/completado?')) return
  const cobrado = esAdmin.value
    ? confirm('¿Ya recibiste el pago de este flete?\n\nSí = Cobrado\nNo = Orden de compra / me pagan después')
    : undefined
  try {
    if (item.source === 'flete') {
      const res = await fetch(apiUrl(`/api/admin/fletes/${item.id}/estado`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: 'completado', cobrado })
      })
      if (!res.ok) throw new Error((await res.json()).error || 'Error')
    } else {
      const res = await fetch(apiUrl(`/api/admin/reservas/${item.id}`), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: 'completado', cobrado })
      })
      if (!res.ok) throw new Error((await res.json()).error || 'Error')
    }
    await loadReservas()
  } catch (e) {
    console.error(e)
    alert('Error al marcar como completado')
  }
}

async function marcarCobrado(item) {
  if (!confirm('¿Marcar como cobrado? (Ya recibiste el pago)')) return
  try {
    if (item.source === 'flete') {
      const res = await fetch(apiUrl(`/api/admin/fletes/${item.id}`), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cobrado: true })
      })
      if (!res.ok) throw new Error((await res.json()).error || 'Error')
    } else {
      const res = await fetch(apiUrl(`/api/admin/reservas/${item.id}`), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cobrado: true })
      })
      if (!res.ok) throw new Error((await res.json()).error || 'Error')
    }
    await loadReservas()
  } catch (e) {
    console.error(e)
    alert('Error al marcar como cobrado')
  }
}

async function loadReservas() {
  try {
    const res = await fetch(apiUrl('/api/admin/reservas?unificado=1'))
    const data = await res.json()
    reservas.value = data.reservas || []
  } catch (e) {
    console.error(e)
  }
}

async function loadConductores() {
  try {
    const res = await fetch(apiUrl('/api/admin/reservas-conductores'))
    const data = await res.json()
    conductores.value = Array.isArray(data) ? data : []
  } catch (e) {
    console.error(e)
    conductores.value = []
  }
}

async function loadVehiculos() {
  try {
    const res = await fetch(apiUrl('/api/admin/vehiculos'))
    const data = await res.json()
    vehiculos.value = Array.isArray(data) ? data : []
  } catch (e) {
    console.error(e)
    vehiculos.value = []
  }
}

async function cancelarReserva(item) {
  if (!confirm(`¿Marcar como cancelada?`)) return
  try {
    if (item.source === 'flete') {
      const res = await fetch(apiUrl(`/api/admin/fletes/${item.id}/estado`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: 'cancelado_admin' })
      })
      if (!res.ok) throw new Error((await res.json()).error || 'Error')
    } else {
      const res = await fetch(apiUrl(`/api/admin/reservas/${item.id}`), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: 'cancelado' })
      })
      if (!res.ok) throw new Error(await res.text())
    }
    await loadReservas()
  } catch (e) {
    console.error(e)
    alert('Error al cancelar')
  }
}

function viewReserva(r) { console.log('Ver', r) }
function editReserva(r) { console.log('Editar', r) }
function deleteReserva(r) {
  eliminarDesdeCalendario({ rawId: r.id, source: r.source || 'reserva', titulo: r.usuario_nombre })
}

onMounted(() => {
  try {
    const u = JSON.parse(localStorage.getItem('usuario') || 'null')
    esAdmin.value = u?.tipo === 'admin'
  } catch (_) {}
  loadVehiculos()
  loadConductores()
  loadReservas()
})
</script>
