import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './components/Login'
import EmployeeDashboard from './components/EmployeeDashboard'
import ChatbotWidget from './components/chat/ChatbotWidget'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Footer from './components/Footer'

export default function App() {
  const [user, setUser] = useState(null)

  // Mock login: simply set a user object
  if (!user) return <Login onLogin={(u) => setUser(u)} />

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={
          <div>
            <Hero />
            <Features />
          </div>
        } />
        <Route path="/dashboard" element={<EmployeeDashboard />} />
      </Routes>
      <Footer />
      <ChatbotWidget />
    </BrowserRouter>
  )
}
