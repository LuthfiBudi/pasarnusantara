export const FREE_SHIPPING_MIN = 100000
const SHIPPING = 20000
export const rp = (n) => 'Rp ' + n.toLocaleString('id-ID')

export function calc(items) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const shipping = subtotal >= FREE_SHIPPING_MIN || subtotal === 0 ? 0 : SHIPPING
  return { subtotal, shipping, total: subtotal + shipping }
}

const BRAND = <>Pasar<span>Nusantara</span></>

export function Topbar({ onHome, children }) {
  return (
    <header className="topbar">
      <div className="topbar-in">
        {onHome ? <button className="brand" onClick={onHome}>{BRAND}</button> : <div className="brand">{BRAND}</div>}
        {children}
      </div>
    </header>
  )
}

// onCart (beranda/detail) -> tombol keranjang; tanpa onCart -> indikator langkah checkout.
<<<<<<< HEAD
export function Header({ step, onHome, onCart, count = 0, onSeller, sellerLabel, onLogout }) {
=======
export function Header({ step, onHome, onCart, count = 0, onSeller, sellerLabel }) {
>>>>>>> c9d94e8363116a90f52428304021de370724079d
  return (
    <Topbar onHome={onHome}>
      {onCart ? (
        <div className="hdr-r">
          {onSeller && <button className="link" onClick={onSeller}>{sellerLabel}</button>}
<<<<<<< HEAD
          {onLogout && <button className="link muted" onClick={onLogout}>Keluar</button>}
=======
>>>>>>> c9d94e8363116a90f52428304021de370724079d
          <button className="cart-btn" onClick={onCart} aria-label={`Keranjang, ${count} item`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1.4" /><circle cx="18" cy="21" r="1.4" /><path d="M2 3h2l2.6 12.6a2 2 0 002 1.6h8.8a2 2 0 002-1.6L21 7H6" /></svg>
            {count > 0 && <span className="badge">{count}</span>}
          </button>
        </div>
      ) : (
        <nav className="steps" aria-label="Langkah">
          {['Keranjang', 'Checkout', 'Selesai'].map((l, i) => (
            <span key={l} className={i + 1 <= step ? 'on' : ''}>{i ? '› ' : ''}{l}</span>
          ))}
        </nav>
      )}
    </Topbar>
  )
}
