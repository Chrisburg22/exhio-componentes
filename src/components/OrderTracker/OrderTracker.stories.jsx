import { OrderTracker } from './OrderTracker'

export default {
  title: 'Componentes/OrderTracker',
  component: OrderTracker,
  parameters: { layout: 'centered', backgrounds: { default: 'oscuro' } },
  argTypes: { current: { control: { type: 'range', min: 0, max: 3, step: 1 } } },
  decorators: [(Story) => <div style={{ width: 560 }}><Story /></div>],
}

export const Recibido = { args: { current: 0 } }
export const Preparando = { args: { current: 1 } }
export const EnCamino = { args: { current: 2 } }
export const Entregado = { args: { current: 3 } }
