import { useState } from 'react'
import { Topbar } from './shared.jsx'

const CATS = ['Kue & Bolu', 'Kopi', 'Camilan']

export function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Nama toko wajib diisi'
  if (!f.cat) e.cat = 'Pilih kategori produk'
  if (!f.addr.trim()) e.addr = 'Alamat toko wajib diisi'
  if (!f.file) e.file = 'Unggah KTP atau foto produk'
  else if (!/\.(jpe?g|png|pdf)$/i.test(f.file.name)) e.file = 'Format harus JPG, PNG, atau PDF'
  else if (f.file.size > 5 * 1024 * 1024) e.file = 'Ukuran maksimal 5MB'
  return e
}

export default function SellerRegister({ onBack, onDone }) {
  const [f, setF] = useState({ name: '', cat: '', addr: '', nib: '', file: null })
  const [err, setErr] = useState({})
  const set = (k) => (e) => setF({ ...f, [k]: k === 'file' ? e.target.files[0] : e.target.value })
  // shortcut: dokumen hanya divalidasi di browser, belum diunggah; sambungkan ke storage + verifikasi admin nanti.
  const submit = (e) => {
    e.preventDefault()
    const v = validate(f)
    setErr(v)
    if (Object.keys(v).length === 0) onDone(f.name.trim())
  }

  return (
    <>
      <Topbar onHome={onBack} />
      <main className="page narrow">
        <button className="link back" onClick={onBack}>‹ Kembali</button>
        <h1>Daftar sebagai penjual</h1>
        <form className="card" onSubmit={submit} noValidate>
          <Field label="Nama toko / UMKM" error={err.name}><input value={f.name} onChange={set('name')} placeholder="cth. Toko Bika Ambon Zulaikha" /></Field>
          <Field label="Kategori produk" error={err.cat}>
            <select value={f.cat} onChange={set('cat')}>
              <option value="">Pilih kategori</option>
              {CATS.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Alamat toko" error={err.addr}><input value={f.addr} onChange={set('addr')} placeholder="Kota Medan, Sumatera Utara" /></Field>
          <Field label="Nomor NIB / izin usaha (opsional)"><input value={f.nib} onChange={set('nib')} placeholder="Opsional untuk UMKM perorangan" /></Field>
          <Field label="Dokumen KTP & foto produk" error={err.file}>
            <input type="file" accept=".jpg,.jpeg,.png,.pdf" onChange={set('file')} />
            <span className="sub">JPG, PNG, atau PDF maks. 5MB</span>
          </Field>
          <button className="btn" type="submit">Daftar sekarang</button>
        </form>
      </main>
    </>
  )
}

export function Field({ label, error, children }) {
  return (
    <label className="field">
      <span className="flabel">{label}</span>
      {children}
      {error && <span className="err" role="alert">{error}</span>}
    </label>
  )
}
