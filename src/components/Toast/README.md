# Toast con deshacer

Borrar sin miedo: el usuario puede arrepentirse durante 5 segundos.

Componente #53 de la serie de código de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/). React y CSS, sin librerías.

## Uso

```jsx
import { Toast } from './Toast/Toast.jsx'

<Toast message onUndo />
```

## Archivos

- `Toast.jsx`: Un toast accesible. role="status" lo anuncia a los lectores de pantalla.
- `Toast.css`: Cuenta regresiva visual. La barra se vacía en el mismo tiempo que el temporizador.
- `useUndo.js`: Borrar con retraso

## Por qué así

- **Deshacer en vez de confirmar.** Un "¿seguro?" interrumpe siempre; un deshacer solo estorba cuando te equivocas.
- **El borrado real espera.** commit() se ejecuta hasta que termina el tiempo: si deshaces, nunca se borró.
- **Limpia el temporizador.** clearTimeout evita que un borrado viejo se ejecute encima de uno nuevo.

## En un negocio

Quien administra un negocio borra cosas sin querer, y ahí aparece el miedo a usar el sistema. Un botón de deshacer le quita ese miedo, y un sistema que no da miedo se usa de verdad.

---

¿Lo quieres armado completo para tu negocio? Escríbeme por WhatsApp al 33 1880 6723.
