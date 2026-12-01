import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'

export default function Navbar() {
  const [open, setOpen] = useState(false) // local state: buka/tutup menu
  const { favorites } = useFavorites()
  const close = () => setOpen(false)
  return (
    <header className="navbar">
      <NavLink to="/" className="brand" onClick={close}>Film <span>R!P </span>ah</NavLink>
      <button className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav className={open ? 'nav open' : 'nav'}>
        <NavLink to="/" end onClick={close}>Beranda</NavLink>
        <NavLink to="/film" onClick={close}>Jelajah film</NavLink>
        <NavLink to="/favorit" onClick={close}>Favorit ({favorites.length})</NavLink>
      </nav>
    </header>
  )
}
