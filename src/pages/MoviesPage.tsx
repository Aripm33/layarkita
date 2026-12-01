import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import FilterBar from '../components/FilterBar'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'
import SearchBar from '../components/SearchBar'
import { EmptyState, ErrorMessage, Loading } from '../components/Feedback'
import { useDebounce } from '../hooks/useDebounce'
import { useFetch } from '../hooks/useFetch'
import { getGenres, getMovies } from '../services/tmdb'

export default function MoviesPage() {
  // URL state: q, genre, sort, page tersimpan di query string
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const genre = params.get('genre') ?? ''
  const sort = params.get('sort') ?? 'popularity.desc'
  const page = Number(params.get('page')) || 1

  const [input, setInput] = useState(q) // local state untuk kotak pencarian
  const debounced = useDebounce(input, 500)

  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    setParams(next)
  }

  useEffect(() => { if (debounced !== q) update({ q: debounced, page: '' }) }, [debounced]) // eslint-disable-line
  useEffect(() => { setInput(q) }, [q])

  const genres = useFetch((s) => getGenres(s), [])
  const { data, loading, error, retry } = useFetch(
    (s) => getMovies({ query: q, genre, sort, page }, s), [q, genre, sort, page])

  return (
    <>
      <h1>Jelajah film</h1>
      <SearchBar value={input} onChange={setInput} />
      <FilterBar genres={genres.data ?? []} genre={genre} sort={sort}
        onChange={(key, value) => update({ [key]: value, page: '' })} />
      {loading && <Loading />}
      {error && <ErrorMessage message={error} onRetry={retry} />}
      {!loading && !error && data?.results.length === 0 &&
        <EmptyState title="Film tidak ditemukan" text="Coba kata kunci lain atau ubah filter genre." />}
      {data && data.results.length > 0 && (
        <>
          <div className="grid">{data.results.map((m) => <MovieCard key={m.id} movie={m} />)}</div>
          <Pagination page={page} totalPages={data.total_pages}
            onChange={(p) => { update({ page: p === 1 ? '' : String(p) }); window.scrollTo({ top: 0 }) }} />
        </>
      )}
    </>
  )
}
