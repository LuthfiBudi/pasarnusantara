const NAMES = ['Rani Simanjuntak', 'Budi Hutapea', 'Siti Rahma', 'Andika Nasution', 'Dewi Lubis', 'Fajar Siregar', 'Maya Pane', 'Hendra Sitorus']
const TEXTS = [
  'Rasanya persis seperti beli langsung di Medan, kemasan rapi sampai tujuan.',
  'Enak dan segar, cuma pengirimannya agak lama karena luar kota. Overall puas.',
  'Langganan tiap kangen kampung halaman, rasanya selalu konsisten.',
  'Dibeli buat oleh-oleh teman kantor, semua suka. Bakal order lagi.',
  'Kualitas bagus untuk harganya, penjual juga responsif.',
  'Packing aman, tidak ada yang rusak. Recommended!',
  'Rasa lumayan, tapi menurut saya porsinya bisa lebih banyak.',
  'Pas banget buat dikirim ke keluarga di luar kota, sampai dalam 3 hari.',
]
const RATINGS = [5, 5, 4, 5, 4, 5, 3, 5]

// Data contoh deterministik; ganti dengan API saat backend ada.
export function makeReviews(product, n = 24) {
  return Array.from({ length: n }, (_, i) => ({
    id: i + 1,
    name: NAMES[(i + product.id) % NAMES.length],
    rating: RATINGS[(i + product.id) % RATINGS.length],
    text: TEXTS[(i * 3 + product.id) % TEXTS.length],
    daysAgo: 1 + i * 3 + (i % 2),
    likes: (i * 7 + product.id * 3) % 30,
    dislikes: (i * 3) % 4,
  }))
}

export function ago(d) {
  if (d < 7) return `${d} hari lalu`
  if (d < 30) return `${Math.floor(d / 7)} minggu lalu`
  return `${Math.floor(d / 30)} bulan lalu`
}
