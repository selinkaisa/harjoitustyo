import { type Movie } from "./types/Movie";

const API_KEY = import.meta.env.VITE_TMDB_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

// Osoite, josta julisteet haetaan
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w185";

export async function searchMovies(query: string): Promise<Movie[]> {
  const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=fi-FI&query=${encodeURIComponent(query)}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Haku epäonnistui");
  }

  const data = await res.json();
  return data.results as Movie[];
}