import { useMemo, useState } from 'react'
import { Header } from './shared.jsx'
import { makeReviews, ago } from './reviews.js'

const PAGE_SIZE = 5
const SORTS = [['terbaru', 'Terbaru'], ['disukai', 'Paling disukai']]

export default function Reviews({ product: p, count, onBack, onHome, onCart }) {
  const base = useMemo(() => makeReviews(p), [p])
  const [sort, setSort] = useState('terbaru')
  const [page, setPage] = useState(1)
  const [votes, setVotes] = useState({}) // id -> 'like' | 'dislike'

  const likes = (r) => r.likes + (votes[r.id] === 'like' ? 1 : 0)
  const dislikes = (r) => r.dislikes + (votes[r.id] === 'dislike' ? 1 : 0)
  const sorted = [...base].sort((a, b) => (sort === 'terbaru' ? a.daysAgo - b.daysAgo : likes(b) - likes(a)))
  const pages = Math.ceil(sorted.length / PAGE_SIZE)
  const shown = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  // klik ulang suara yang sama = batal; klik lawannya = pindah suara
  const vote = (id, v) => setVotes({ ...votes, [id]: votes[id] === v ? undefined : v })
  const pick = (s) => { setSort(s); setPage(1) }

  return (
    <>
      <Header onHome={onHome} onCart={onCart} count={count} />
      <main className="page">
        <button className="link back" onClick={onBack}>‹ Kembali ke produk</button>
        <h1>Ulasan produk</h1>

        <div className="card rv-head">
          <div className="thumb" style={{ backgroundImage: `url(${p.img})` }} />
          <div>
            <div className="item-name">{p.name}</div>
            <div className="rate" style={{ margin: '4px 0 0' }}>★ {p.rating.toFixed(1)} dari {p.reviews} ulasan</div>
          </div>
        </div>

        <div className="chips" role="group" aria-label="Urutkan ulasan">
          {SORTS.map(([k, label]) => (
            <button key={k} className={'chip' + (sort === k ? ' on' : '')} aria-pressed={sort === k} onClick={() => pick(k)}>{label}</button>
          ))}
        </div>

        {shown.map((r) => (
          <article className="card rv" key={r.id}>
            <div className="rv-top">
              <div className="avatar" aria-hidden="true" />
              <div style={{ flex: 1 }}>
                <div className="name" style={{ marginBottom: 0 }}>{r.name}</div>
                <div className="sub">{ago(r.daysAgo)}</div>
              </div>
              <span className="stars" role="img" aria-label={`Rating ${r.rating} dari 5`}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
            </div>
            <p className="rv-text">{r.text}</p>
            <div className="votes">
              <button className={votes[r.id] === 'like' ? 'on' : ''} aria-pressed={votes[r.id] === 'like'} aria-label={`Suka, ${likes(r)}`} onClick={() => vote(r.id, 'like')}>👍 {likes(r)}</button>
              <button className={votes[r.id] === 'dislike' ? 'on' : ''} aria-pressed={votes[r.id] === 'dislike'} aria-label={`Tidak suka, ${dislikes(r)}`} onClick={() => vote(r.id, 'dislike')}>👎 {dislikes(r)}</button>
            </div>
          </article>
        ))}

        <nav className="pager" aria-label="Halaman ulasan">
          <button aria-label="Halaman sebelumnya" disabled={page === 1} onClick={() => setPage(page - 1)}>‹</button>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} className={page === i + 1 ? 'on' : ''} aria-current={page === i + 1 ? 'page' : undefined} onClick={() => setPage(i + 1)}>{i + 1}</button>
          ))}
          <button aria-label="Halaman berikutnya" disabled={page === pages} onClick={() => setPage(page + 1)}>›</button>
        </nav>
      </main>
    </>
  )
}
