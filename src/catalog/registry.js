import OrderTrackerJsx from '../components/OrderTracker/OrderTracker.jsx?raw'
import OrderTrackerCss from '../components/OrderTracker/OrderTracker.css?raw'
import StateJs from '../components/OrderTracker/state.js?raw'
import HookJs from '../components/OrderTracker/useOrderStatus.js?raw'
import ServerJs from '../api/pedidos/server.js?raw'
import SchemaSql from '../api/pedidos/schema.sql?raw'
import { OrderTracker } from '../components/OrderTracker'

// Para agregar una pieza nueva: sumar un objeto aquí.
// `demo` es opcional: solo los componentes visuales lo llevan.
export const items = [
  {
    id: 'order-tracker',
    categoria: 'Frontend',
    nombre: 'OrderTracker',
    resumen: 'Seguimiento de pedido en 4 pasos, sin librerías.',
    tecnologias: ['React', 'CSS'],
    parte: 'Componente #01',
    demo: { Component: OrderTracker, estados: [0, 1, 2, 3] },
    archivos: [
      { nombre: 'state.js', codigo: StateJs },
      { nombre: 'OrderTracker.jsx', codigo: OrderTrackerJsx },
      { nombre: 'OrderTracker.css', codigo: OrderTrackerCss },
      { nombre: 'useOrderStatus.js', codigo: HookJs },
    ],
  },
  {
    id: 'api-pedidos',
    categoria: 'API y base de datos',
    nombre: 'POST /orders',
    resumen: 'Endpoint con validación (zod) y tabla en Postgres.',
    tecnologias: ['Node', 'Express', 'SQL'],
    parte: 'API #01',
    archivos: [
      { nombre: 'server.js', codigo: ServerJs },
      { nombre: 'schema.sql', codigo: SchemaSql },
    ],
  },
]
