import { Link } from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import { EmptyState } from '../components/Feedback'
import { useFavorites } from '../context/FavoritesContext'

export default function FavoritesPage() {
  const { favorites } = useFavorites()
  return (
    <>
      <h1>Film favorit</h1>
      {favorites.length === 0
        ? <EmptyState title="Belum ada film favorit" text="Tekan Simpan pada kartu film untuk menambahkannya ke sini." />
        : <div className="grid">{favorites.map((m) => <MovieCard key={m.id} movie={m} />)}</div>}
      <p><Link to="/film">Cari film lain</Link></p>
    </>
  )
}
