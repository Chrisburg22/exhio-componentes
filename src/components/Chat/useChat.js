import { useState } from 'react'
import { me, bot, answer } from './chat'

export function useChat() {
  const [messages, setMessages] = useState([])
  const [typing, setTyping] = useState(false)
  async function send(text) {
    setMessages((m) => [...m, me(text)])
    setTyping(true)
    await new Promise((r) => setTimeout(r, 900))
    setMessages((m) => [...m, bot(answer(text))])
    setTyping(false)
  }
  return { messages, typing, send }
}
