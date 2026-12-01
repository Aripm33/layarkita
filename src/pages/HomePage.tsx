import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import { EmptyState, ErrorMessage, Loading } from '../components/Feedback'
import { useFetch } from '../hooks/useFetch'
import { getTrending } from '../services/tmdb'

export default function HomePage() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const { data, loading, error, retry } = useFetch((s) => getTrending(s), [])
  const go = (e: FormEvent) => { e.preventDefault(); navigate(`/film?q=${encodeURIComponent(q.trim())}`) }
  return (
    <>
      <section className="hero">
        <h1>Film apa yang mau kamu tonton malam ini?</h1>
        <form onSubmit={go}>
          <input className="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ketik judul film" aria-label="Cari film" />
          <button type="submit">Cari</button>
        </form>
      </section>
      <div className="row-head"><h2>Sedang ramai minggu ini</h2><Link to="/film">Lihat semua film</Link></div>
      {loading && <Loading />}
      {error && <ErrorMessage message={error} onRetry={retry} />}
      {data && data.results.length === 0 && <EmptyState title="Belum ada film trending" />}
      {data && <div className="grid">{data.results.slice(0, 10).map((m) => <MovieCard key={m.id} movie={m} />)}</div>}
    </>
  )
}
