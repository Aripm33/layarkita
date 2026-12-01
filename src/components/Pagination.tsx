interface Props { page: number; totalPages: number; onChange: (p: number) => void }

export default function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null
  return (
    <nav className="pagination" aria-label="Halaman">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)}>Sebelumnya</button>
      <span>Halaman {page} dari {totalPages}</span>
      <button disabled={page >= totalPages} onClick={() => onChange(page + 1)}>Berikutnya</button>
    </nav>
  )
}
