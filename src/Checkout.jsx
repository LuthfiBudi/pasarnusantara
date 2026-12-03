import { useState, useEffect } from 'react'
import { rp, calc, Header } from './shared.jsx'

const METHODS = [
  { id: 'QRIS', desc: 'Bayar instan lewat e-wallet/m-banking' },
  { id: 'Transfer bank', desc: 'BCA, Mandiri, BNI, BRI' },
  { id: 'E-wallet', desc: 'GoPay, OVO, DANA' },
]

export default function Checkout({ items, onBack, onReset }) {
  const [method, setMethod] = useState('QRIS')
  const [status, setStatus] = useState('idle') // idle | processing | paid
  const [orderNo, setOrderNo] = useState('')

  const { subtotal, shipping, total } = calc(items)

  // Simulasi: gateway "memproses" 1,8 detik lalu sukses. Belum ada backend/payment gateway asli.
  useEffect(() => {
    if (status !== 'processing') return
    const t = setTimeout(() => {
      setOrderNo('PN-' + Date.now().toString().slice(-9))
      setStatus('paid')
    }, 1800)
    return () => clearTimeout(t)
  }, [status])

  if (status === 'paid') {
    return (
      <>
        <Header step={3} />
        <main className="page done">
          <div className="check">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg>
          </div>
          <h1>Pembayaran berhasil</h1>
          <p className="sub">Pesananmu sudah diteruskan ke penjual dan akan segera diproses.</p>
          <div className="card">
            <div className="row"><span>No. pesanan</span><b>{orderNo}</b></div>
            <div className="row"><span>Metode bayar</span><b>{method}</b></div>
            <div className="row"><span>Total bayar</span><b>{rp(total)}</b></div>
            <div className="row"><span>Estimasi tiba</span><b>2–3 hari kerja</b></div>
          </div>
          <button className="btn" onClick={onReset}>Ulangi simulasi</button>
        </main>
      </>
    )
  }

  const busy = status === 'processing'
  return (
    <>
      <Header step={busy ? 3 : 2} />
      <main className="page">
        <button className="link back" onClick={onBack} disabled={busy}>‹ Kembali ke keranjang</button>
        <h1>Checkout</h1>
        <div className="layout">
          <div>
            <section className="card">
              <div className="card-head"><span className="card-title">Alamat pengiriman</span><button className="link">Ubah</button></div>
              <div className="name">Rani Simanjuntak · 0812-3456-7890</div>
              <p className="sub">Jl. Kemang Raya No. 12, Kemang, Jakarta Selatan, DKI Jakarta 12730</p>
            </section>

            <section className="card">
              <div className="card-head"><span className="card-title">Ringkasan pesanan</span></div>
              {items.map((i) => (
                <div className="item" key={i.id}>
                  <div className="thumb" style={{ backgroundImage: `url(${i.img})` }} />
                  <div className="item-info">
                    <div className="item-name">{i.name}</div>
                    <div className="sub">{i.seller} · x{i.qty}</div>
                  </div>
                  <div className="price">{rp(i.price * i.qty)}</div>
                </div>
              ))}
            </section>

            <fieldset className="card" disabled={busy} style={{ border: '1px solid var(--line-soft)' }}>
              <legend className="card-title" style={{ padding: '0 6px' }}>Metode pembayaran</legend>
              {METHODS.map((m) => (
                <label className="method" key={m.id}>
                  <input type="radio" name="method" checked={method === m.id} onChange={() => setMethod(m.id)} />
                  <span><b>{m.id}</b><span className="sub">{m.desc}</span></span>
                </label>
              ))}
            </fieldset>
          </div>

          <aside className="card summary">
            <div className="card-head"><span className="card-title">Ringkasan biaya</span></div>
            {shipping === 0 && <div className="promo">Gratis ongkir tercapai!</div>}
            <div className="row"><span>Subtotal</span><b>{rp(subtotal)}</b></div>
            <div className="row"><span>Ongkos kirim</span><b>{rp(shipping)}</b></div>
            <div className="row total"><span>Total bayar</span><b>{rp(total)}</b></div>
            <button className="btn" disabled={busy} onClick={() => setStatus('processing')} aria-live="polite">
              {busy ? <><span className="spin" />Memproses pembayaran…</> : 'Bayar sekarang'}
            </button>
          </aside>
        </div>
      </main>
    </>
  )
}
