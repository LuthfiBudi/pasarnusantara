import { useState } from 'react'
import { rp, Topbar } from './shared.jsx'
import { Field } from './SellerRegister.jsx'

const TABS = [['dashboard', 'Dashboard'], ['produk', 'Produk'], ['pesanan', 'Pesanan']]
const STATUS = { baru: 'Baru masuk', diproses: 'Diproses', dikirim: 'Dikirim', ditolak: 'Ditolak' }
// Angka dasar dashboard = data contoh; ditambah pesanan yang diterima di sesi ini.
const BASE_SALES = 8400000
const BASE_ORDERS = 146
const BARS = [['Sen', 32], ['Sel', 48], ['Rab', 40], ['Kam', 74], ['Jum', 56], ['Sab', 64], ['Min', 38]]

<<<<<<< HEAD
export default function Seller({ seller, setSeller, onHome, onLogout }) {
=======
export default function Seller({ seller, setSeller, onHome }) {
>>>>>>> c9d94e8363116a90f52428304021de370724079d
  const [tab, setTab] = useState('dashboard')
  const patch = (p) => setSeller({ ...seller, ...p })

  return (
    <>
      <Topbar onHome={onHome}>
        <nav className="tabs" aria-label="Menu penjual">
          {TABS.map(([k, l]) => (
            <button key={k} className={tab === k ? 'on' : ''} aria-current={tab === k ? 'page' : undefined} onClick={() => setTab(k)}>{l}</button>
          ))}
          <button onClick={onHome}>Lihat Toko</button>
<<<<<<< HEAD
          <button onClick={onLogout}>Keluar</button>
=======
>>>>>>> c9d94e8363116a90f52428304021de370724079d
        </nav>
      </Topbar>
      <main className="page">
        {tab === 'dashboard' && <Dashboard seller={seller} />}
        {tab === 'produk' && <Products products={seller.products} setProducts={(products) => patch({ products })} />}
        {tab === 'pesanan' && <Orders orders={seller.orders} setOrders={(orders) => patch({ orders })} />}
      </main>
    </>
  )
}

function Dashboard({ seller: { shop, orders } }) {
  const ok = orders.filter((o) => o.status === 'diproses' || o.status === 'dikirim')
  const sales = BASE_SALES + ok.reduce((s, o) => s + o.total, 0)
  const waiting = orders.filter((o) => o.status === 'baru').length
  return (
    <>
      <h1>Dashboard</h1>
      <p className="sub" style={{ margin: '-16px 0 20px' }}>{shop}</p>
      <div className="stats">
        <div className="card"><div className="sub">Penjualan bulan ini</div><div className="stat">{rp(sales)}</div></div>
        <div className="card"><div className="sub">Pesanan selesai</div><div className="stat">{BASE_ORDERS + ok.length}</div></div>
        <div className="card"><div className="sub">Menunggu konfirmasi</div><div className="stat">{waiting}</div></div>
      </div>
      <section className="card">
        <div className="card-head"><span className="card-title">Penjualan 7 hari terakhir</span></div>
        <div className="bars" role="img" aria-label="Grafik penjualan 7 hari, puncak hari Kamis">
          {BARS.map(([d, h]) => (
            <div className="bar-col" key={d}><div className={'bar' + (d === 'Kam' ? ' hi' : '')} style={{ height: h }} /><span className="sub">{d}</span></div>
          ))}
        </div>
      </section>
    </>
  )
}

function Products({ products, setProducts }) {
  const [filter, setFilter] = useState('aktif')
  const [form, setForm] = useState(null) // {id?, name, price, stock}
  const [err, setErr] = useState({})
  const [confirm, setConfirm] = useState(null)
  const list = products.filter((p) => (filter === 'aktif' ? p.stock > 0 : p.stock === 0))

  const save = (e) => {
    e.preventDefault()
    const v = {}
    if (!form.name.trim()) v.name = 'Nama produk wajib diisi'
    if (!(Number.isInteger(+form.price) && +form.price > 0)) v.price = 'Harga harus bilangan bulat > 0'
    if (!(form.stock.trim() !== '' && Number.isInteger(+form.stock) && +form.stock >= 0)) v.stock = 'Stok harus bilangan bulat ≥ 0'
    setErr(v)
    if (Object.keys(v).length) return
    const row = { name: form.name.trim(), price: +form.price, stock: +form.stock }
    setProducts(form.id ? products.map((p) => (p.id === form.id ? { ...p, ...row } : p)) : [{ id: Date.now(), sold: 0, ...row }, ...products])
    setForm(null)
  }
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <>
      <div className="card-head">
        <h1 style={{ marginBottom: 0 }}>Produk saya</h1>
        {!form && <button className="btn inline" onClick={() => { setErr({}); setForm({ name: '', price: '', stock: '' }) }}>+ Tambah produk</button>}
      </div>

      {form && (
        <form className="card" onSubmit={save} noValidate style={{ marginTop: 16 }}>
          <div className="card-title" style={{ marginBottom: 12 }}>{form.id ? 'Ubah produk' : 'Produk baru'}</div>
          <Field label="Nama produk" error={err.name}><input value={form.name} onChange={set('name')} /></Field>
          <Field label="Harga (Rp)" error={err.price}><input inputMode="numeric" value={form.price} onChange={set('price')} /></Field>
          <Field label="Stok" error={err.stock}><input inputMode="numeric" value={form.stock} onChange={set('stock')} /></Field>
          <div className="btn-row"><button className="btn" type="submit">Simpan</button><button className="btn ghost" type="button" onClick={() => setForm(null)}>Batal</button></div>
        </form>
      )}

      <div className="chips" role="group" aria-label="Status produk" style={{ margin: '16px 0' }}>
        {[['aktif', 'Aktif'], ['habis', 'Habis']].map(([k, l]) => (
          <button key={k} className={'chip' + (filter === k ? ' on' : '')} aria-pressed={filter === k} onClick={() => setFilter(k)}>
            {l} ({products.filter((p) => (k === 'aktif' ? p.stock > 0 : p.stock === 0)).length})
          </button>
        ))}
      </div>

      {list.length === 0 && <div className="card"><p className="sub">Belum ada produk di sini.</p></div>}
      {list.map((p) => (
        <div className="card item manage" key={p.id}>
          <div className="thumb" style={p.img && { backgroundImage: `url(${p.img})` }} />
          <div className="item-info">
            <div className="item-name">{p.name}</div>
            <div className="sub">Terjual {p.sold}</div>
            <div className="price">{rp(p.price)}</div>
          </div>
          <div className="manage-r">
            <span className={'pill ' + (p.stock === 0 ? 'low' : p.stock <= 5 ? 'low' : 'ok')}>{p.stock === 0 ? 'Habis' : `Stok ${p.stock}`}</span>
            {confirm === p.id ? (
              <span className="btn-row">
                <button className="link" onClick={() => { setProducts(products.filter((x) => x.id !== p.id)); setConfirm(null) }}>Ya, hapus</button>
                <button className="link muted" onClick={() => setConfirm(null)}>Batal</button>
              </span>
            ) : (
              <span className="btn-row">
                <button className="link" aria-label={`Ubah ${p.name}`} onClick={() => { setErr({}); setForm({ id: p.id, name: p.name, price: String(p.price), stock: String(p.stock) }) }}>Ubah</button>
                <button className="link" aria-label={`Hapus ${p.name}`} onClick={() => setConfirm(p.id)}>Hapus</button>
              </span>
            )}
          </div>
        </div>
      ))}
    </>
  )
}

function Orders({ orders, setOrders }) {
  const to = (id, status) => setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)))
  const waiting = orders.filter((o) => o.status === 'baru').length
  return (
    <>
      <h1>Pesanan masuk</h1>
      <p className="sub" style={{ margin: '-16px 0 20px' }}>{waiting} pesanan menunggu konfirmasi</p>
      {orders.map((o) => (
        <article className="card" key={o.id}>
          <div className="card-head"><span className="name" style={{ marginBottom: 0 }}>#{o.id}</span><span className={'pill ' + (o.status === 'ditolak' ? 'bad' : o.status === 'baru' ? 'low' : 'ok')}>{STATUS[o.status]}</span></div>
          <ul className="olist">{o.items.map((i) => <li key={i}>{i}</li>)}</ul>
          <div className="row total" style={{ margin: '12px 0' }}><span>{o.buyer} · {o.city}</span><b>{rp(o.total)}</b></div>
          {o.status === 'baru' && (
            <div className="btn-row">
              <button className="btn ghost" style={{ marginTop: 0 }} onClick={() => to(o.id, 'ditolak')}>Tolak</button>
              <button className="btn" onClick={() => to(o.id, 'diproses')}>Terima pesanan</button>
            </div>
          )}
          {o.status === 'diproses' && <button className="btn" onClick={() => to(o.id, 'dikirim')}>Tandai dikirim</button>}
        </article>
      ))}
    </>
  )
}
