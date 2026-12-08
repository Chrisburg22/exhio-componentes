# Menú de comandos

Busca y ejecuta acciones desde el teclado. Encuentra aunque escribas sin acentos.

Componente #45 de la serie de código de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/). React y CSS, sin librerías.

## Uso

```jsx
import { CommandMenu } from './CommandMenu/CommandMenu.jsx'

<CommandMenu items query active />
```

## Archivos

- `cmd.js`: Ignora acentos. normalize("NFD") separa la letra de su acento.
- `CommandMenu.jsx`: Lista filtrada
- `CommandMenu.css`: Fila activa. La clase "on" marca la fila que ejecutará Enter.
- `useCommand.js`: Flechas y Enter. El módulo hace que la lista dé la vuelta al llegar al final.

## Por qué así

- **Búsqueda sin acentos.** Quien escribe "configuracion" también encuentra "Configuración".
- **Selección circular.** El módulo (%) hace que la flecha abajo del último vuelva al primero.
- **Todo con el teclado.** Flechas y Enter: se usa sin tocar el mouse, y también con lector de pantalla.

## En un negocio

Cuando un sistema crece, llegar a cada pantalla con clics se vuelve lento. Un menú de comandos le da a quien lo usa todos los días un atajo a cualquier acción en dos segundos.

---

¿Lo quieres armado completo para tu negocio? Escríbeme por WhatsApp al 33 1880 6723.
