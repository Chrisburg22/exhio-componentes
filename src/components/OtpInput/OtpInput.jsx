import { useRef } from 'react'
import { clean, mask } from './otp'
import './OtpInput.css'

export function OtpInput(props) {
  const { value, onChange, state, len = 6 } = props
  const ref = useRef(null)
  const focus = () => ref.current.focus()
  const type = (e) => onChange(clean(e.target.value, len))
  return (
    <div className={`otp ${state || ''}`} onClick={focus}>
      <input
        ref={ref}
        className="otp-field"
        value={value}
        inputMode="numeric"
        autoComplete="one-time-code"
        aria-label={`Código de ${len} dígitos`}
        onChange={type}
      />
      {mask(value, len).map((d, i) => (
        <span key={i} className={box(i, value)}>
          {d}
        </span>
      ))}
    </div>
  )
}

const box = (i, v) => 'otp-box' + (i === v.length ? ' on' : '')
