import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Review } from '../types/movie'
import ReviewForm from './ReviewForm'
import { EmptyState } from './Feedback'

// Ulasan disimpan lokal di browser (tidak ke server).
export default function ReviewSection({ movieId }: { movieId: number }) {
  const [reviews, setReviews] = useLocalStorage<Review[]>(`ulasan-${movieId}`, [])
  const add = (r: Omit<Review, 'id'>) => setReviews((prev) => [{ ...r, id: Date.now() }, ...prev])
  const remove = (id: number) => setReviews((prev) => prev.filter((r) => r.id !== id))
  return (
    <section className="reviews">
      <h2>Ulasan saya</h2>
      <ReviewForm onSubmit={add} />
      {reviews.length === 0
        ? <EmptyState title="Belum ada ulasan" text="Tulis ulasan pertamamu lewat formulir di atas." />
        : <ul>{reviews.map((r) => (
            <li key={r.id}>
              <strong>{r.name}</strong> · ★ {r.rating}/10
              <p>{r.comment}</p>
              <button className="link" onClick={() => remove(r.id)}>Hapus</button>
            </li>
          ))}</ul>}
    </section>
  )
}
