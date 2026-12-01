import type { Genre, Movie, MovieDetail, Paged } from '../types/movie'

const BASE = 'https://api.themoviedb.org/3'
const KEY = import.meta.env.VITE_TMDB_API_KEY as string

export const imageUrl = (path: string | null, size = 'w342') =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : ''

async function request<T>(path: string, params: Record<string, string> = {}, signal?: AbortSignal): Promise<T> {
  const url = new URL(BASE + path)
  url.searchParams.set('api_key', KEY)
  url.searchParams.set('language', 'id-ID')
  Object.entries(params).forEach(([k, v]) => v && url.searchParams.set(k, v))
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`Gagal mengambil data (kode ${res.status}). Periksa API key di file .env.`)
  return res.json()
}

const comparators: Record<string, (a: Movie, b: Movie) => number> = {
  'popularity.desc': (a, b) => b.popularity - a.popularity,
  'vote_average.desc': (a, b) => b.vote_average - a.vote_average,
  'primary_release_date.desc': (a, b) => b.release_date.localeCompare(a.release_date),
  'original_title.asc': (a, b) => a.title.localeCompare(b.title),
}

export interface MovieQuery { query: string; genre: string; sort: string; page: number }

export async function getMovies({ query, genre, sort, page }: MovieQuery, signal?: AbortSignal): Promise<Paged<Movie>> {
  let data: Paged<Movie>
  if (query) {
    // Endpoint search tidak mendukung genre & sort, jadi keduanya diterapkan di sisi klien.
    data = await request<Paged<Movie>>('/search/movie', { query, page: String(page) }, signal)
    let list = data.results
    if (genre) list = list.filter((m) => m.genre_ids.includes(Number(genre)))
    data = { ...data, results: [...list].sort(comparators[sort] ?? comparators['popularity.desc']) }
  } else {
    data = await request<Paged<Movie>>('/discover/movie', {
      with_genres: genre, sort_by: sort, page: String(page),
      'vote_count.gte': sort.startsWith('vote_average') ? '300' : '',
    }, signal)
  }
  return { ...data, total_pages: Math.min(data.total_pages, 500) } // batas halaman TMDB
}

export const getTrending = (signal?: AbortSignal) =>
  request<Paged<Movie>>('/trending/movie/week', {}, signal)

export const getGenres = (signal?: AbortSignal) =>
  request<{ genres: Genre[] }>('/genre/movie/list', {}, signal).then((d) => d.genres)

export const getMovieDetail = (id: string, signal?: AbortSignal) =>
  request<MovieDetail>(`/movie/${id}`, {}, signal)
