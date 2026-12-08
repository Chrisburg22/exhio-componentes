import { useState } from 'react'
import { clean } from './otp'

export function useOtp(verify, len = 6) {
  const [value, setValue] = useState('')
  const [state, setState] = useState('idle')

  async function change(next) {
    const v = clean(next, len)
    setValue(v)
    if (v.length < len) return setState('idle')
    setState('checking')
    const ok = await verify(v)
    setState(ok ? 'ok' : 'error')
    if (!ok) setValue('')
  }
  return { value, state, change }
}
