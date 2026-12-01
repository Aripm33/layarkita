import { Link } from 'react-router-dom'
import { EmptyState } from '../components/Feedback'

export default function NotFoundPage() {
  return (<><EmptyState title="Halaman tidak ditemukan" text="Alamat yang kamu buka tidak ada." /><p><Link to="/">Ke beranda</Link></p></>)
}
