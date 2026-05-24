import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Login.css'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })

  function update(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function submit(e) {
    e.preventDefault()
    console.log('Login payload', form)
    alert('Login successful (demo)')
  }

  return (
    <div className="card small">
      <h2>Log In</h2>
      <form onSubmit={submit} className="form">
        <input name="email" placeholder="Email" value={form.email} onChange={update} />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={update} />
        <button className="btn" type="submit">Login</button>
      </form>
      <div className="row muted">
        <span>Don't have an account? <Link to="/signup">Sign Up</Link></span>
        <span className="divider">•</span>
        <span><a href="#">Forgot Password?</a></span>
      </div>
      <div className="socials">
        <button className="social">
          <span>Continue with Google</span>
        </button>
        <button className="social">
          <span>Continue with Apple</span>
        </button>
      </div>
    </div>
  )
}
