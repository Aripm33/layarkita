import { createContext, useContext, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Movie } from '../types/movie'

interface FavoritesValue {
  favorites: Movie[]
  isFavorite: (id: number) => boolean
  toggleFavorite: (movie: Movie) => void
}

const FavoritesContext = createContext<FavoritesValue | null>(null)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLocalStorage<Movie[]>('film-favorit', [])
  const isFavorite = (id: number) => favorites.some((m) => m.id === id)
  const toggleFavorite = (movie: Movie) =>
    setFavorites((prev) => (prev.some((m) => m.id === movie.id) ? prev.filter((m) => m.id !== movie.id) : [...prev, movie]))
  return <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>{children}</FavoritesContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites harus dipakai di dalam FavoritesProvider')
  return ctx
}
