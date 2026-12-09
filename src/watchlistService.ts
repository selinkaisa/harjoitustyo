import { collection, doc, setDoc, deleteDoc, onSnapshot } from "firebase/firestore";
import { db } from "./authService";
import { type Movie } from "./types/Movie";

// Lukulista on osoitteessa users/{käyttäjän id}/watchlist/{elokuvan id}
function watchlistCollection(uid: string) {
  return collection(db, "users", uid, "watchlist");
}

export async function addToWatchlist(uid: string, movie: Movie): Promise<void> {
  const ref = doc(db, "users", uid, "watchlist", String(movie.id));

  // Tallennetaan vain tarvittavat kentät (Firestore ei salli undefined-arvoja)
  await setDoc(ref, {
    id: movie.id,
    title: movie.title,
    release_date: movie.release_date ?? "",
    overview: movie.overview ?? "",
    poster_path: movie.poster_path ?? null,
    vote_average: movie.vote_average ?? 0,
  });
}

export async function removeFromWatchlist(uid: string, movieId: number): Promise<void> {
  await deleteDoc(doc(db, "users", uid, "watchlist", String(movieId)));
}

// Seuraa lukulistaa reaaliajassa
export function subscribeToWatchlist(
  uid: string,
  callback: (movies: Movie[]) => void
) {
  return onSnapshot(watchlistCollection(uid), (snapshot) => {
    callback(snapshot.docs.map((d) => d.data() as Movie));
  });
}