import React from 'react'
import { Outlet, Link } from 'react-router-dom'
import './styles/App.css'

export default function App() {
  return (
    <div className="container">
      <div className="left-panel" />
      <div className="right-panel">
        <header className="brand">
          <Link to="/">
            <img src="/login.png" alt="Logo" className="logo" />
          </Link>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
