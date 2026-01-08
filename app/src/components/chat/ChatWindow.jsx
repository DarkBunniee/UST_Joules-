import React, { useState, useRef, useEffect } from 'react'
import axios from 'axios'

export default function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([
    { who: 'bot', text: 'Hi! I am UST Joule. How can I help you today?' }
  ])
  const [text, setText] = useState('')
  const bodyRef = useRef()

  const append = (who, text) => setMessages(m => [...m, { who, text }])

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [messages])

  const send = async () => {
    if (!text.trim()) return
    const userText = text.trim(); setText('')
    append('user', userText)

    try {
      const res = await axios.post('/chat/respond', { message: userText })
      const reply = (res.data && res.data.reply) ? res.data.reply : 'No response'
      append('bot', reply)
    } catch (e) {
      append('bot', 'Service unreachable. Try again later.')
    }
  }

  return (
    <div className="chat-window" role="dialog" aria-label="chatbot">
      <div className="chat-header">
        <span style={{ fontWeight: 700, letterSpacing: 0.5 }}>UST Joule</span>
        <span style={{ marginLeft: 'auto', cursor: 'pointer', color: '#fff', fontSize: 18 }} onClick={onClose} title="Close">×</span>
      </div>
      <div className="chat-body" ref={bodyRef}>
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.who}`}>
            <div className="bubble">{m.text}</div>
          </div>
        ))}
      </div>
      <div className="chat-footer">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          style={{ flex: 1, padding: 10, borderRadius: 8, border: '1px solid #e0e3e6', fontSize: 16 }}
          placeholder="Ask about leave policy, payroll, onboarding..."
        />
        <button style={{ background: 'var(--ust-primary)', color: '#fff', borderRadius: 8, border: 'none', padding: '0 18px', fontWeight: 600 }} onClick={send}>Send</button>
      </div>
    </div>
  )
}
