import { useState, useEffect } from 'react'
import Home from './Home.jsx'
import Detail from './Detail.jsx'
import Reviews from './Reviews.jsx'
import Seller from './Seller.jsx'
import SellerRegister from './SellerRegister.jsx'
import Cart from './Cart.jsx'
import Checkout from './Checkout.jsx'

const SELLER0 = {
  shop: null, // null = belum terdaftar
  products: [
    { id: 101, img: 'img/1.jpg', name: 'Bika Ambon Original 500gr', price: 65000, stock: 48, sold: 1200 },
    { id: 102, img: 'img/4.jpg', name: 'Bolu Gulung Keju', price: 80000, stock: 4, sold: 410 },
    { id: 103, img: 'img/103.jpg', name: 'Lapis Legit 400gr', price: 95000, stock: 22, sold: 265 },
    { id: 104, img: 'img/104.jpg', name: 'Pia Medan Kacang Hijau', price: 30000, stock: 0, sold: 90 },
  ],
  orders: [
    { id: 'PN-240915-002', buyer: 'Rani Simanjuntak', city: 'Jakarta Selatan', items: ['Bika Ambon Original 500gr x1', 'Kopi Sidikalang Bubuk 250gr x2'], total: 161000, status: 'baru' },
    { id: 'PN-240915-001', buyer: 'Budi Hutapea', city: 'Bandung', items: ['Kacang Sihobuk Pedas 300gr x3'], total: 105000, status: 'baru' },
  ],
}

// shortcut: state-based page switch, no URL/back-button support; upgrade to react-router when more pages land.
export default function App() {
  const [page, setPage] = useState('home')
  const [items, setItems] = useState([])
  const [product, setProduct] = useState(null)
  const [seller, setSeller] = useState(SELLER0)

  const [toast, setToast] = useState(null)
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2500)
    return () => clearTimeout(t)
  }, [toast])

  const add = (p, qty = 1) => {
    setToast({ msg: `${qty > 1 ? qty + '× ' : ''}${p.name} masuk keranjang`, k: Date.now() })
    setItems((cur) =>
      cur.some((i) => i.id === p.id)
        ? cur.map((i) => (i.id === p.id ? { ...i, qty: i.qty + qty } : i))
        : [...cur, { id: p.id, img: p.img, name: p.name, seller: p.seller, price: p.price, qty }],
    )
  }

  const count = items.reduce((s, i) => s + i.qty, 0)
  const home = () => setPage('home')
  const view = () => {
    if (page === 'seller-register')
      return <SellerRegister onBack={home} onDone={(shop) => { setSeller({ ...seller, shop }); setPage('seller') }} />
    if (page === 'seller')
      return <Seller seller={seller} setSeller={setSeller} onHome={home} />
    if (page === 'reviews')
      return <Reviews product={product} count={count} onBack={() => setPage('detail')} onHome={home} onCart={() => setPage('cart')} />
    if (page === 'detail')
      return <Detail key={product.id} product={product} count={count} onAdd={add} onBack={home} onCart={() => setPage('cart')} onReviews={() => setPage('reviews')} />
    if (page === 'checkout')
      return <Checkout items={items} onBack={() => setPage('cart')} onReset={() => { setItems([]); setPage('home') }} />
    if (page === 'cart')
      return <Cart items={items} setItems={setItems} onHome={home} onCheckout={() => setPage('checkout')} />
      return <Home count={count} onAdd={add} onCart={() => setPage('cart')} onOpen={(p) => { setProduct(p); setPage('detail') }} onSeller={() => setPage(seller.shop ? 'seller' : 'seller-register')} sellerLabel={seller.shop ? 'Toko saya' : 'Jual di sini'} />
  }
  return (
    <>
      {view()}
      <div className="toast-wrap" role="status">{toast && <div className="toast" key={toast.k}>✓ {toast.msg}</div>}</div>
    </>
  )
}

import { useState, useEffect } from 'react'
import Home from './Home.jsx'
import Detail from './Detail.jsx'
import Reviews from './Reviews.jsx'
import Seller from './Seller.jsx'
import SellerRegister from './SellerRegister.jsx'
import Cart from './Cart.jsx'
import Checkout from './Checkout.jsx'
import Login from './Login.jsx'

const SELLER0 = {
  shop: null, // null = belum terdaftar
  products: [
    { id: 101, img: 'img/1.jpg', name: 'Bika Ambon Original 500gr', price: 65000, stock: 48, sold: 1200 },
    { id: 102, img: 'img/4.jpg', name: 'Bolu Gulung Keju', price: 80000, stock: 4, sold: 410 },
    { id: 103, img: 'img/103.jpg', name: 'Lapis Legit 400gr', price: 95000, stock: 22, sold: 265 },
    { id: 104, img: 'img/104.jpg', name: 'Pia Medan Kacang Hijau', price: 30000, stock: 0, sold: 90 },
  ],
  orders: [
    { id: 'PN-240915-002', buyer: 'Rani Simanjuntak', city: 'Jakarta Selatan', items: ['Bika Ambon Original 500gr x1', 'Kopi Sidikalang Bubuk 250gr x2'], total: 161000, status: 'baru' },
    { id: 'PN-240915-001', buyer: 'Budi Hutapea', city: 'Bandung', items: ['Kacang Sihobuk Pedas 300gr x3'], total: 105000, status: 'baru' },
  ],
}

// shortcut: state-based page switch, no URL/back-button support; upgrade to react-router when more pages land.
export default function App() {
  const [user, setUser] = useState(null)
  const [page, setPage] = useState('home')
  const [items, setItems] = useState([])
  const [product, setProduct] = useState(null)
  const [seller, setSeller] = useState(SELLER0)

  const [toast, setToast] = useState(null)
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2500)
    return () => clearTimeout(t)
  }, [toast])

  const add = (p, qty = 1) => {
    setToast({ msg: `${qty > 1 ? qty + '× ' : ''}${p.name} masuk keranjang`, k: Date.now() })
    setItems((cur) =>
      cur.some((i) => i.id === p.id)
        ? cur.map((i) => (i.id === p.id ? { ...i, qty: i.qty + qty } : i))
        : [...cur, { id: p.id, img: p.img, name: p.name, seller: p.seller, price: p.price, qty }],
    )
  }

  const count = items.reduce((s, i) => s + i.qty, 0)
  const home = () => setPage('home')
  const login = (u) => {
    setUser(u)
    if (u.role === 'penjual') { setSeller({ ...SELLER0, shop: u.shop }); setPage('seller') } else setPage('home')
  }
  const logout = () => { setUser(null); setItems([]); setSeller(SELLER0); setPage('home') }

  const view = () => {
    if (!user) return <Login onLogin={login} />
    if (page === 'seller-register')
      return <SellerRegister onBack={home} onDone={(shop) => { setSeller({ ...seller, shop }); setPage('seller') }} />
    if (page === 'seller')
      return <Seller seller={seller} setSeller={setSeller} onHome={home} onLogout={logout} name={user.name} />
    if (page === 'reviews')
      return <Reviews product={product} count={count} onBack={() => setPage('detail')} onHome={home} onCart={() => setPage('cart')} />
    if (page === 'detail')
      return <Detail key={product.id} product={product} count={count} onAdd={add} onBack={home} onCart={() => setPage('cart')} onReviews={() => setPage('reviews')} />
    if (page === 'checkout')
      return <Checkout items={items} onBack={() => setPage('cart')} onReset={() => { setItems([]); setPage('home') }} />
    if (page === 'cart')
      return <Cart items={items} setItems={setItems} onHome={home} onCheckout={() => setPage('checkout')} />
      return <Home count={count} onAdd={add} onCart={() => setPage('cart')} onOpen={(p) => { setProduct(p); setPage('detail') }} onSeller={() => setPage(seller.shop ? 'seller' : 'seller-register')} sellerLabel={seller.shop ? 'Toko saya' : 'Jual di sini'} onLogout={logout} name={user.name} />
  }
  return (
    <>
      {view()}
      <div className="toast-wrap" role="status">{toast && <div className="toast" key={toast.k}>✓ {toast.msg}</div>}</div>
    </>
  )
}
