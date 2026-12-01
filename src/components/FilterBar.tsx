import type { Genre } from '../types/movie'

interface Props {
  genres: Genre[]; genre: string; sort: string
  onChange: (key: 'genre' | 'sort', value: string) => void
}

const SORTS = [
  ['popularity.desc', 'Terpopuler'],
  ['vote_average.desc', 'Rating tertinggi'],
  ['primary_release_date.desc', 'Terbaru'],
  ['original_title.asc', 'Judul A–Z'],
]

export default function FilterBar({ genres, genre, sort, onChange }: Props) {
  return (
    <div className="filters">
      <label>Genre
        <select value={genre} onChange={(e) => onChange('genre', e.target.value)}>
          <option value="">Semua genre</option>
          {genres.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
      </label>
      <label>Urutkan
        <select value={sort} onChange={(e) => onChange('sort', e.target.value)}>
          {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
    </div>
  )
}
