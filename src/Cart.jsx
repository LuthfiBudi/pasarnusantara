import { rp, calc, Header, FREE_SHIPPING_MIN } from './shared.jsx'

export default function Cart({ items, setItems, onHome, onCheckout }) {
  const { subtotal, shipping, total } = calc(items)
  const setQty = (id, d) =>
    setItems(items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + d) } : i)))
  const remove = (id) => setItems(items.filter((i) => i.id !== id))
  const kurang = FREE_SHIPPING_MIN - subtotal

  return (
    <>
      <Header step={1} onHome={onHome} />
      <main className="page">
        <h1>Keranjang ({items.length})</h1>
        {items.length === 0 ? (
          <div className="card">
            <p className="sub" style={{ marginBottom: 14 }}>Keranjang kosong. Belum ada oleh-oleh yang dipilih.</p>
            <button className="btn" style={{ maxWidth: 220 }} onClick={onHome}>Mulai belanja</button>
          </div>
        ) : (
          <div className="layout">
            <section>
              {items.map((i) => (
                <div className="card item cart-item" key={i.id}>
                  <div className="thumb" style={{ backgroundImage: `url(${i.img})` }} />
                  <div className="item-info">
                    <div className="item-name">{i.name}</div>
                    <div className="sub">{i.seller}</div>
                    <div className="price" style={{ marginTop: 8 }}>{rp(i.price)}</div>
                  </div>
                  <div className="cart-actions">
                    <div className="stepper">
                      <button aria-label={`Kurangi ${i.name}`} onClick={() => setQty(i.id, -1)} disabled={i.qty === 1}>−</button>
                      <span aria-live="polite">{i.qty}</span>
                      <button aria-label={`Tambah ${i.name}`} onClick={() => setQty(i.id, 1)}>+</button>
                    </div>
                    <button className="link" onClick={() => remove(i.id)}>Hapus</button>
                  </div>
                </div>
              ))}
            </section>

            <aside className="card summary">
              <div className="card-head"><span className="card-title">Ringkasan belanja</span></div>
              <div className="promo">
                {kurang > 0 ? `Belanja ${rp(kurang)} lagi untuk gratis ongkir` : 'Gratis ongkir tercapai!'}
              </div>
              <div className="row"><span>Subtotal</span><b>{rp(subtotal)}</b></div>
              <div className="row"><span>Ongkos kirim</span><b>{rp(shipping)}</b></div>
              <div className="row total"><span>Total</span><b>{rp(total)}</b></div>
              <button className="btn" onClick={onCheckout}>Checkout sekarang</button>
            </aside>
          </div>
        )}
      </main>
    </>
  )
}
