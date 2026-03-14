import React from 'react'
import './Header.css'

export default function Header() {
  return (
    <header className="sanrio-header" id=''>
        <div className="logo">Sanrio</div>
            <nav>
            <a href="#hero">Inicio</a>
            <a href="#sanrio">Sanrio Productos</a>
        </nav>
    </header>
  )
}
