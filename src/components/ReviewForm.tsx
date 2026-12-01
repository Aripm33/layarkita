import { useState, type FormEvent } from 'react'
import type { Review } from '../types/movie'

type Errors = Partial<Record<'name' | 'rating' | 'comment', string>>

export default function ReviewForm({ onSubmit }: { onSubmit: (r: Omit<Review, 'id'>) => void }) {
  // form state: controlled components
  const [name, setName] = useState('')
  const [rating, setRating] = useState('8')
  const [comment, setComment] = useState('')
  const [errors, setErrors] = useState<Errors>({})

  const validate = (): Errors => {
    const e: Errors = {}
    if (!name.trim()) e.name = 'Nama wajib diisi.'
    else if (name.trim().length < 3) e.name = 'Nama minimal 3 karakter.'
    const r = Number(rating)
    if (!Number.isInteger(r) || r < 1 || r > 10) e.rating = 'Rating harus angka 1 sampai 10.'
    if (!comment.trim()) e.comment = 'Komentar wajib diisi.'
    else if (comment.trim().length < 10) e.comment = 'Komentar minimal 10 karakter.'
    return e
  }

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    onSubmit({ name: name.trim(), rating: Number(rating), comment: comment.trim() })
    setName(''); setRating('8'); setComment('')
  }

  return (
    <form className="review-form" onSubmit={handleSubmit} noValidate>
      <label>Nama
        <input value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} />
        {errors.name && <small className="err">{errors.name}</small>}
      </label>
      <label>Rating (1–10)
        <input type="number" min={1} max={10} value={rating} onChange={(e) => setRating(e.target.value)} aria-invalid={!!errors.rating} />
        {errors.rating && <small className="err">{errors.rating}</small>}
      </label>
      <label>Komentar
        <textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)} aria-invalid={!!errors.comment} />
        {errors.comment && <small className="err">{errors.comment}</small>}
      </label>
      <button type="submit">Kirim ulasan</button>
    </form>
  )
}
