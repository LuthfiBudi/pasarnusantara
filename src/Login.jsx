import { useState } from 'react'
import { Topbar } from './shared.jsx'
import { Field } from './SellerRegister.jsx'

// shortcut: akun statis di sisi browser (kata sandi terlihat di bundle), ganti ke API + hash saat ada backend.
export const USERS = [
  { email: 'rani@pasarnusantara.id', password: 'pembeli123', name: 'Rani', role: 'pembeli' },
  { email: 'zulaikha@pasarnusantara.id', password: 'penjual123', name: 'Zulaikha', role: 'penjual', shop: 'Toko Bika Ambon Zulaikha' },
]

export function authenticate(email, password) {
  return USERS.find((u) => u.email === email.trim().toLowerCase() && u.password === password) || null
}

export default function Login({ onLogin }) {
  const [f, setF] = useState({ email: '', password: '' })
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    if (!f.email.trim() || !f.password) return setErr('Email dan kata sandi wajib diisi')
    const u = authenticate(f.email, f.password)
    if (!u) return setErr('Email atau kata sandi salah')
    onLogin(u)
  }

  return (
    <>
      <Topbar />
      <main className="page narrow">
        <h1>Masuk</h1>
        <form className="card" onSubmit={submit} noValidate>
          <Field label="Email"><input type="email" autoComplete="username" value={f.email} onChange={set('email')} placeholder="nama@email.com" /></Field>
          <Field label="Kata sandi"><input type="password" autoComplete="current-password" value={f.password} onChange={set('password')} /></Field>
          {err && <p className="err" role="alert" style={{ marginTop: 0, marginBottom: 12 }}>{err}</p>}
          <button className="btn" type="submit">Masuk</button>
        </form>
        <section className="card">
          <div className="card-title" style={{ marginBottom: 8 }}>Akun demo</div>
          {USERS.map((u) => (
            <p className="sub" key={u.email}><b>{u.role === 'pembeli' ? 'Pembeli' : 'Penjual'}:</b> {u.email} / {u.password}</p>
          ))}
        </section>
      </main>
    </>
  )
}
