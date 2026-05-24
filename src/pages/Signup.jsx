import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/Signup.css'

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '', agree: false })
  const navigate = useNavigate()

  function update(e) {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  function submit(e) {
    e.preventDefault()
    if (!form.agree) return alert('Please agree to the terms')
    if (form.password !== form.confirm) return alert('Passwords do not match')
    console.log('Signup payload', form)
    alert('Signup successful (demo)')
    navigate('/login')
  }

  return (
    <div className="card">
      <h2>Let's get Started</h2>
      <form onSubmit={submit} className="form">
        <input name="name" placeholder="Name" value={form.name} onChange={update} />
        <input name="email" placeholder="Email" value={form.email} onChange={update} />
        <input name="phone" placeholder="Phone Number" value={form.phone} onChange={update} />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={update} />
        <input name="confirm" type="password" placeholder="Confirm Password" value={form.confirm} onChange={update} />
        <label className="checkbox"><input name="agree" type="checkbox" checked={form.agree} onChange={update} /> I agree to the terms & policy</label>
        <button className="btn" type="submit">Sign Up</button>
      </form>
      <p className="muted">Have an account? <Link to="/login">Sign In</Link></p>
    </div>
  )
}
