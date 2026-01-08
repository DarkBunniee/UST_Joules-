import React, { useState } from 'react'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')

  return (
    <div style={{ display:'flex', minHeight:'100vh', alignItems:'center', justifyContent:'center' }}>
      <div style={{ width: 360, padding: 24, border: '1px solid #eee', borderRadius:8 }}>
        <h3>Login (mock)</h3>
        <input value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="Enter username" style={{ width:'100%', padding:8, marginBottom:8 }} />
        <button style={{ width:'100%', padding: 10 }} onClick={() => onLogin({ name: username || 'demo.user' })}>Login</button>
      </div>
    </div>
  )
}
