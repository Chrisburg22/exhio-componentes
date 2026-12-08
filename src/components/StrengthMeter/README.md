# Medidor de contraseña

Cuatro reglas visibles y una barra que se llena mientras escribes.

Componente #78 de la serie de código de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/). React y CSS, sin librerías.

## Uso

```jsx
import { StrengthMeter } from './StrengthMeter/StrengthMeter.jsx'

<StrengthMeter password={pw} />
```

## Archivos

- `strength.js`: Reglas como datos. Agregar una regla es agregar una línea a la lista.
- `StrengthMeter.jsx`: Barras y reglas
- `StrengthMeter.css`: El color sube con el nivel. data-score cambia el color sin tocar el componente.
- `password.js`: Y en la API. El front guía; el servidor es quien decide.

## Por qué así

- **Reglas visibles.** Decirle qué falta ayuda más que un "contraseña inválida" sin contexto.
- **El servidor decide.** El medidor es ayuda visual: cualquiera puede saltarse el front, así que la API valida igual.
- **Un contador, no una promesa.** Cumplir 4 reglas no hace una clave irrompible; para producción conviene una librería como zxcvbn.

## En un negocio

Una contraseña débil es la puerta más fácil de un sistema. Explicarle al usuario qué falta, en el momento, ayuda a elegir mejores claves sin regañarlo, y la API se encarga del resto.

---

¿Lo quieres armado completo para tu negocio? Escríbeme por WhatsApp al 33 1880 6723.
