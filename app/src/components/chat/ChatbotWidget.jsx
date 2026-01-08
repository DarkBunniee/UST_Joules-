import React, { useState } from 'react'
import ChatWindow from './ChatWindow'
import '../../styles.css'

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {open && <ChatWindow onClose={() => setOpen(false)} />}
      <button
        className="ust-chat-fab"
        title="Ask our AI agent"
        onClick={() => setOpen(true)}
        aria-label="Ask our AI agent"
      >
        <span className="ust-chat-fab-icon" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="12" fill="#fff"/>
            <path d="M7 10.5C7 9.11929 8.11929 8 9.5 8H14.5C15.8807 8 17 9.11929 17 10.5V13.5C17 14.8807 15.8807 16 14.5 16H10.4142L8.70711 17.7071C8.07714 18.3371 7 17.8906 7 17.0001V10.5Z" fill="#008080"/>
          </svg>
        </span>
        <span className="ust-chat-fab-label">Ask our AI agent</span>
      </button>
    </>
  )
}
