// Configuración de menús para cada tipo de usuario

// Iconos SVG como strings para mejor rendimiento
const icons = {
  dashboard: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z"></path></svg>',
  
  calculator: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>',
  
  reservations: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>',
  
  profile: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>',
  
  users: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path></svg>',
  
  trucks: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>',
  
  routes: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>',
  
  whatsapp: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>',
  
  stats: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>',
  
  payments: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>',
  
  settings: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>',

  comments: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>',

  warehouse: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"></path></svg>',

  boxes: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>',

  invoice: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>',

  camera: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>',

  contract: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>'
}

// Configuración de menús por rol
const menuConfigs = {
  admin: [
    {
      name: 'Dashboard',
      path: '/dashboard-admin',
      icon: icons.dashboard
    },
    {
      name: 'Usuarios',
      path: '/dashboard-admin/usuarios',
      icon: icons.users
    },
    {
      name: 'Reservas',
      path: '/dashboard-admin/reservas',
      icon: icons.reservations
    },
    {
      name: 'Carga consolidada',
      path: '/dashboard-admin/carga-consolidada',
      icon: icons.boxes
    },
    {
      name: 'Rutas',
      path: '/dashboard-admin/rutas',
      icon: icons.routes
    },
    {
      name: 'Cotización',
      path: '/dashboard-admin/cotizacion',
      icon: icons.calculator
    },
    {
      name: 'Bodega',
      path: '/dashboard-admin/bodega',
      icon: icons.warehouse,
      children: [
        {
          name: 'Resumen',
          path: '/dashboard-admin/bodega',
          icon: icons.dashboard
        },
        {
          name: 'Bodegas',
          path: '/dashboard-admin/bodega/bodegas',
          icon: icons.warehouse
        },
        {
          name: 'Usuarios',
          path: '/dashboard-admin/bodega/usuarios',
          icon: icons.users
        },
        {
          name: 'Almacenaje',
          path: '/dashboard-admin/bodega/almacenaje',
          icon: icons.boxes
        },
        {
          name: 'Contratos',
          path: '/dashboard-admin/bodega/contratos',
          icon: icons.contract
        },
        {
          name: 'Pagos bodega',
          path: '/dashboard-admin/bodega/pagos',
          icon: icons.payments
        }
      ]
    },
    {
      name: 'Comentarios web',
      path: '/dashboard-admin/comentarios',
      icon: icons.comments
    },
    {
      name: 'Conductores',
      path: '/dashboard-admin/conductores',
      icon: icons.trucks
    },
    {
      name: 'Pagos',
      path: '/dashboard-admin/pagos',
      icon: icons.payments
    },
    {
      name: 'Contabilidad',
      path: '/dashboard-admin/contabilidad',
      icon: icons.stats
    },
    {
      name: 'Estadísticas',
      path: '/dashboard-admin/estadisticas',
      icon: icons.stats
    },
    {
      name: 'WhatsApp',
      path: '/dashboard-admin/whatsapp',
      icon: icons.whatsapp
    },
    {
      name: 'Flota',
      path: '/dashboard-admin/flota',
      icon: icons.trucks
    },
    {
      name: 'Configuración',
      path: '/dashboard-admin/configuracion',
      icon: icons.settings
    },
    {
      name: 'Fletes',
      path: '/dashboard-admin/fletes',
      icon: icons.trucks
    }
  ],

  conductor: [
    {
      name: 'Dashboard',
      path: '/dashboard-conductor',
      icon: icons.dashboard
    },
    {
      name: 'Reservas Asignadas',
      path: '/conductor/reservas',
      icon: icons.reservations,
      badge: '3' // Badge dinámico
    },
    {
      name: 'Historial',
      path: '/conductor/historial',
      icon: icons.stats
    },
    {
      name: 'Mi Perfil',
      path: '/conductor/perfil',
      icon: icons.profile
    }
  ],

  cliente: [
    {
      name: 'Dashboard',
      path: '/dashboard-cliente',
      icon: icons.dashboard
    },
    {
      name: 'Calcular Flete',
      path: '/',
      icon: icons.calculator
    },
    {
      name: 'Mis Reservas',
      path: '/cliente/reservas',
      icon: icons.reservations
    },
    {
      name: 'Historial de Pagos',
      path: '/cliente/pagos',
      icon: icons.payments
    },
    {
      name: 'Mi Perfil',
      path: '/cliente/perfil',
      icon: icons.profile
    }
  ],

  cliente_bodega: [
    {
      name: 'Mi bodega',
      path: '/dashboard-bodega',
      icon: icons.warehouse
    },
    {
      name: 'Mis cosas',
      path: '/dashboard-bodega/items',
      icon: icons.boxes
    },
    {
      name: 'Mis pagos',
      path: '/dashboard-bodega/pagos',
      icon: icons.payments
    },
    {
      name: 'Mi contrato',
      path: '/dashboard-bodega/contrato',
      icon: icons.contract
    },
    {
      name: 'Mi perfil',
      path: '/dashboard-bodega/perfil',
      icon: icons.profile
    }
  ],
  agenda: [
    {
      name: 'Reservas',
      path: '/dashboard-admin/reservas',
      icon: icons.reservations
    }
  ]
}

// Función para obtener el menú según el rol
export function getMenuItems(userRole) {
  return menuConfigs[userRole] || menuConfigs.cliente
}

// Función para obtener badges dinámicos (se puede extender)
export function updateMenuBadges(userRole, badges) {
  const menu = getMenuItems(userRole)
  return menu.map(item => ({
    ...item,
    badge: badges[item.path] || item.badge
  }))
}

export default {
  getMenuItems,
  updateMenuBadges
}
