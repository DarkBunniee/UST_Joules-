import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className="ust-header">
      <div className="ust-header-inner">
        <div className="ust-logo">UST</div>
        <nav className="ust-nav">
          <a href="#">AI Solutions</a>
          <a href="#">What we do</a>
          <a href="#">Industries</a>
          <a href="#">Our approach</a>
          <a href="#">Who we are</a>
          <a href="#">Insights</a>
          <a href="#">Careers</a>
        </nav>
        <div className="ust-tools">
          <input className="ust-search" placeholder="Search" aria-label="Search" />
          <div className="ust-global">Global ▾</div>
          <Link to="/dashboard" className="ust-portal-link">Portal</Link>
        </div>
      </div>
    </header>
  )
}
