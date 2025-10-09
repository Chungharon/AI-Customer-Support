'use client'
import Link from 'next/link'
import React from 'react'

export default function Header() {
  return (
    <header className='header'>
      <div className='header-content'>
        <div className="logo">
          <img src="https://i.imgur.com/eR9pfcL.png" alt="June Logo" className='logo-img'/>
        </div>
        <nav className="nav-menu">
          <a href="#how-it-works" className="nav-link">How it works</a>
          <a href="#testimonials" className="nav-link">Stories</a>
          <a href="#caregivers" className="nav-link">For caregivers</a>
          <a href="#pricing" className="nav-link">Pricing</a>
        </nav>
        <div className="header-cta">
          <Link href="/auth?mode=login" className="btn btn-secondary">Login</Link>
          <Link href="/auth?mode=signup" className="btn btn-primary">Get Started</Link>
        </div>

      </div>
     </header>
  )
}
