# LayarKita – Aplikasi Daftar Film (React + Vite + TypeScript)

Aplikasi katalog film yang mengambil data dari [TMDB API](https://developer.themoviedb.org/).

## Menjalankan
```bash
npm install
cp .env.example .env   # isi VITE_TMDB_API_KEY
npm run dev
```

## Routing
React Router (client-side). Route: `/` (beranda), `/film` (daftar), `/film/:id` (detail, dynamic route), `/favorit`, `*` (404).
Semua halaman nested di dalam `Layout` (Navbar + `<Outlet />` + footer). Navigasi memakai `Link`/`NavLink` tanpa reload.

## State management
- Local state: buka/tutup menu (`Navbar`), isi kotak pencarian.
- Global state: `FavoritesContext` (Context API) untuk daftar film favorit, disimpan di localStorage.
- Server state: hook `useFetch` (data, loading, error, retry).
- URL state: `q`, `genre`, `sort`, `page` lewat `useSearchParams`.
- Form state: `ReviewForm` (controlled components + validasi).

## API
Seluruh pemanggilan `fetch` ada di `src/services/tmdb.ts`. Ada indikator loading, pesan error (dengan tombol coba lagi), dan empty state.

## Custom hooks
`useFetch`, `useDebounce`, `useLocalStorage`.

## Struktur folder
```
src/
  components/  Navbar, Layout, MovieCard, SearchBar, FilterBar, Pagination, Feedback, ReviewForm, ReviewSection
  pages/       HomePage, MoviesPage, MovieDetailPage, FavoritesPage, NotFoundPage
  hooks/       useFetch, useDebounce, useLocalStorage
  services/    tmdb.ts
  context/     FavoritesContext.tsx
  types/       movie.ts
```
