import { useState } from 'react'
import { rp, Header } from './shared.jsx'
import { CATEGORIES, PRODUCTS } from './products.js'

const Star = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="#c88a3b"><path d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21 7.5 13.5 2 9h7z" /></svg>

export default function Home({ count, onAdd, onCart, onOpen, onSeller, sellerLabel }) {
  const [cat, setCat] = useState('Semua')
  const [q, setQ] = useState('')
  const [wish, setWish] = useState([]) // shortcut: wishlist hilang saat pindah halaman; naikkan ke App saat halaman Wishlist dibuat.
  const list = PRODUCTS.filter(
    (p) => (cat === 'Semua' || p.category === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase()),
  )
  const toggleWish = (id) => setWish(wish.includes(id) ? wish.filter((w) => w !== id) : [...wish, id])

  return (
    <>
      <Header onCart={onCart} count={count} onSeller={onSeller} sellerLabel={sellerLabel} />
      <main className="page">
        <p className="sub">Selamat datang kembali</p>
        <h1>Halo, Rani</h1>

        <input className="search" type="search" placeholder="Cari oleh-oleh khas Medan..." aria-label="Cari produk" value={q} onChange={(e) => setQ(e.target.value)} />

        <div className="chips" role="group" aria-label="Kategori">
          {CATEGORIES.map((c) => (
            <button key={c} className={'chip' + (c === cat ? ' on' : '')} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>

        <section className="banner">
          <div className="banner-dot" />
          <span className="eyebrow">Promo perantau</span>
          <h2>Gratis ongkir kirim ke luar kota bulan ini</h2>
          <p>Min. belanja Rp 100.000</p>
        </section>

        <h2 className="sec">Produk unggulan</h2>
        {list.length === 0 ? (
          <div className="card"><p className="sub">Tidak ada produk yang cocok.</p></div>
        ) : (
          <div className="grid">
            {list.map((p) => (
              <article className="card prod" key={p.id}>
                <div className="pthumb" style={{ backgroundImage: `url(${p.img})` }} onClick={() => onOpen(p)}>
                  <button className={'heart' + (wish.includes(p.id) ? ' on' : '')} aria-pressed={wish.includes(p.id)} aria-label={`Wishlist ${p.name}`} onClick={(e) => { e.stopPropagation(); toggleWish(p.id) }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill={wish.includes(p.id) ? '#c88a3b' : 'none'} stroke="#c88a3b" strokeWidth="2"><path d="M12 21s-7-4.5-9.5-9C.5 8 2 4 6 4c2 0 3.5 1.2 4 2.5C10.5 5.2 12 4 14 4c4 0 5.5 4 3.5 8-2.5 4.5-9.5 9-9.5 9z" /></svg>
                  </button>
                </div>
                <div className="origin">{p.origin}</div>
                <button className="pname" onClick={() => onOpen(p)}>{p.name}</button>
                <div className="rate"><Star /> {p.rating.toFixed(1)} ({p.reviews})</div>
                <div className="pfoot">
                  <span className="price">{rp(p.price)}</span>
                  <button className="add" aria-label={`Tambah ${p.name} ke keranjang`} onClick={() => onAdd(p)}>+</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </>
  )
}

import { useState } from 'react'
import { rp, Header } from './shared.jsx'
import { CATEGORIES, PRODUCTS } from './products.js'

const Star = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="#c88a3b"><path d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21 7.5 13.5 2 9h7z" /></svg>

export default function Home({ count, onAdd, onCart, onOpen, onSeller, sellerLabel, onLogout, name }) {
  const [cat, setCat] = useState('Semua')
  const [q, setQ] = useState('')
  const [wish, setWish] = useState([]) // shortcut: wishlist hilang saat pindah halaman; naikkan ke App saat halaman Wishlist dibuat.
  const list = PRODUCTS.filter(
    (p) => (cat === 'Semua' || p.category === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase()),
  )
  const toggleWish = (id) => setWish(wish.includes(id) ? wish.filter((w) => w !== id) : [...wish, id])

  return (
    <>
      <Header onCart={onCart} count={count} onSeller={onSeller} sellerLabel={sellerLabel} onLogout={onLogout} />
      <main className="page">
        <p className="sub">Selamat datang kembali</p>
        <h1>Halo, {name}</h1>

        <input className="search" type="search" placeholder="Cari oleh-oleh khas Medan..." aria-label="Cari produk" value={q} onChange={(e) => setQ(e.target.value)} />

        <div className="chips" role="group" aria-label="Kategori">
          {CATEGORIES.map((c) => (
            <button key={c} className={'chip' + (c === cat ? ' on' : '')} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>

        <section className="banner">
          <div className="banner-dot" />
          <span className="eyebrow">Promo perantau</span>
          <h2>Gratis ongkir kirim ke luar kota bulan ini</h2>
          <p>Min. belanja Rp 100.000</p>
        </section>

        <h2 className="sec">Produk unggulan</h2>
        {list.length === 0 ? (
          <div className="card"><p className="sub">Tidak ada produk yang cocok.</p></div>
        ) : (
          <div className="grid">
            {list.map((p) => (
              <article className="card prod" key={p.id}>
                <div className="pthumb" style={{ backgroundImage: `url(${p.img})` }} onClick={() => onOpen(p)}>
                  <button className={'heart' + (wish.includes(p.id) ? ' on' : '')} aria-pressed={wish.includes(p.id)} aria-label={`Wishlist ${p.name}`} onClick={(e) => { e.stopPropagation(); toggleWish(p.id) }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill={wish.includes(p.id) ? '#c88a3b' : 'none'} stroke="#c88a3b" strokeWidth="2"><path d="M12 21s-7-4.5-9.5-9C.5 8 2 4 6 4c2 0 3.5 1.2 4 2.5C10.5 5.2 12 4 14 4c4 0 5.5 4 3.5 8-2.5 4.5-9.5 9-9.5 9z" /></svg>
                  </button>
                </div>
                <div className="origin">{p.origin}</div>
                <button className="pname" onClick={() => onOpen(p)}>{p.name}</button>
                <div className="rate"><Star /> {p.rating.toFixed(1)} ({p.reviews})</div>
                <div className="pfoot">
                  <span className="price">{rp(p.price)}</span>
                  <button className="add" aria-label={`Tambah ${p.name} ke keranjang`} onClick={() => onAdd(p)}>+</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </>
  )
}
