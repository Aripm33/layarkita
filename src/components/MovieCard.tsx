import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import { imageUrl } from '../services/tmdb'
import type { Movie } from '../types/movie'

export default function MovieCard({ movie }: { movie: Movie }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const fav = isFavorite(movie.id)
  return (
    <article className="card">
      <Link to={`/film/${movie.id}`}>
        {movie.poster_path
          ? <img src={imageUrl(movie.poster_path)} alt={`Poster ${movie.title}`} loading="lazy" />
          : <div className="no-poster">Tanpa poster</div>}
        <h3>{movie.title}</h3>
        <p className="meta">{movie.release_date?.slice(0, 4) || 'Tahun tidak diketahui'} · ★ {movie.vote_average.toFixed(1)}</p>
      </Link>
      <button className={fav ? 'fav on' : 'fav'} aria-pressed={fav} onClick={() => toggleFavorite(movie)}>
        {fav ? 'Hapus favorit' : 'Simpan'}
      </button>
    </article>
  )
}
