interface Props { value: string; onChange: (v: string) => void }

export default function SearchBar({ value, onChange }: Props) {
  return (
    <input className="search" type="search" placeholder="Cari judul film…" aria-label="Cari film"
      value={value} onChange={(e) => onChange(e.target.value)} />
  )
}
