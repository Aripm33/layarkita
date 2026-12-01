export interface Genre { id: number; name: string }
export interface Movie {
  id: number; title: string; poster_path: string | null; release_date: string;
  vote_average: number; popularity: number; overview: string; genre_ids: number[];
}
export interface MovieDetail extends Omit<Movie, 'genre_ids'> {
  genres: Genre[]; runtime: number; tagline: string; backdrop_path: string | null;
}
export interface Paged<T> { page: number; results: T[]; total_pages: number }
export interface Review { id: number; name: string; rating: number; comment: string }
