import React from 'react'

export default function Footer(){
  return (
    <footer className="ust-footer">
      <div className="ust-footer-inner">
        <div className="col">
          <div className="ust-logo small">UST</div>
          <p>© {new Date().getFullYear()} UST Global. All rights reserved.</p>
        </div>
        <div className="col">
          <h4>Solutions</h4>
          <a href="#">AI Solutions</a>
          <a href="#">Cloud</a>
        </div>
        <div className="col">
          <h4>Company</h4>
          <a href="#">About</a>
          <a href="#">Careers</a>
        </div>
      </div>
    </footer>
  )
}
