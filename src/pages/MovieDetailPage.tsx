import { Link, useParams } from 'react-router-dom'
import ReviewSection from '../components/ReviewSection'
import { ErrorMessage, Loading } from '../components/Feedback'
import { useFavorites } from '../context/FavoritesContext'
import { useFetch } from '../hooks/useFetch'
import { getMovieDetail, imageUrl } from '../services/tmdb'

export default function MovieDetailPage() {
  const { id = '' } = useParams() // dynamic route: /film/:id
  const { data: m, loading, error, retry } = useFetch((s) => getMovieDetail(id, s), [id])
  const { isFavorite, toggleFavorite } = useFavorites()

  if (loading) return <Loading />
  if (error || !m) return <ErrorMessage message={error ?? 'Film tidak ditemukan.'} onRetry={retry} />

  const fav = isFavorite(m.id)
  return (
    <>
      <Link to="/film" className="back">Kembali ke daftar film</Link>
      <section className="detail">
        {m.poster_path && <img src={imageUrl(m.poster_path, 'w500')} alt={`Poster ${m.title}`} />}
        <div>
          <h1>{m.title}</h1>
          {m.tagline && <p className="tagline">{m.tagline}</p>}
          <p className="meta">
            {m.release_date?.slice(0, 4)} · {m.runtime ? `${m.runtime} menit` : 'Durasi belum ada'} · ★ {m.vote_average.toFixed(1)}
          </p>
          <p className="genres">{m.genres.map((g) => g.name).join(', ')}</p>
          <p>{m.overview || 'Sinopsis belum tersedia dalam bahasa Indonesia.'}</p>
          <button className={fav ? 'fav on' : 'fav'}
            onClick={() => toggleFavorite({ ...m, genre_ids: m.genres.map((g) => g.id) })}>
            {fav ? 'Hapus dari favorit' : 'Simpan ke favorit'}
          </button>
        </div>
      </section>
      <ReviewSection key={m.id} movieId={m.id} />
    </>
  )
}
