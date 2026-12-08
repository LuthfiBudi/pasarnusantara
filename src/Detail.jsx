import { useState } from 'react'
import { rp, Header } from './shared.jsx'

export default function Detail({ product: p, count, onAdd, onBack, onCart, onReviews }) {
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const change = (d) => { setQty(Math.max(1, qty + d)); setAdded(false) }

  return (
    <>
      <Header onHome={onBack} onCart={onCart} count={count} />
      <main className="page">
        <button className="link back" onClick={onBack}>‹ Kembali</button>
        <div className="layout">
          <section>
            <div className="hero" role="img" aria-label={p.name} style={{ backgroundImage: `url(${p.img})` }} />
            <div className="card">
              <div className="card-head"><span className="card-title">Deskripsi produk</span></div>
              <p className="sub">{p.desc}</p>
            </div>
          </section>

          <aside className="card summary">
            <div className="origin">{p.origin} · {p.category}</div>
            <h1 className="dtitle">{p.name}</h1>
            <p className="sub">Dijual oleh {p.seller}</p>
            <button className="rate rate-link" onClick={onReviews}>★ {p.rating.toFixed(1)} · {p.reviews} ulasan ›</button>
            <div className="price big">{rp(p.price)}</div>

            <div className="row" style={{ margin: '18px 0', alignItems: 'center' }}>
              <span>Jumlah</span>
              <div className="stepper">
                <button aria-label="Kurangi jumlah" onClick={() => change(-1)} disabled={qty === 1}>−</button>
                <span aria-live="polite">{qty}</span>
                <button aria-label="Tambah jumlah" onClick={() => change(1)}>+</button>
              </div>
            </div>
            <div className="row total"><span>Total harga</span><b>{rp(p.price * qty)}</b></div>

            <button className="btn" onClick={() => { onAdd(p, qty); setAdded(true) }}>Tambah ke keranjang</button>
            {added && (
              <div className="promo" role="status" style={{ marginTop: 12 }}>
                Ditambahkan ke keranjang. <button className="link" onClick={onCart}>Lihat keranjang</button>
              </div>
            )}
          </aside>
        </div>
      </main>
    </>
  )
}
