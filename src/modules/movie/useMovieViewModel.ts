import { useEffect, useState } from "react";
import {
  fetchCharacters,
  fetchMovie,
  fetchMovies,
  type Character,
  type Movie,
} from "../../api";

export function useMovieViewModel(id: string) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [movies, setMovies] = useState<Movie[]>([]); // all the movies
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      console.log("Carregando filme", id);
      setLoading(true);
      setError(null);
      try {
        const movieData = await fetchMovie(id);
        const charactersData = await fetchCharacters(id);
        console.log("nomes:",charactersData);
        const moviesData = await fetchMovies();
        setMovie(movieData);
       setCharacters(
  charactersData.map((character) => ({
    name: character.name,
    id: character.id
  }))
);

      

        setMovies(moviesData);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  const index = movies.findIndex((item) => item.id === id);
  const previousMovie = index > 0 ? movies[index - 1] : null;
  const nextMovie =
    index >= 0 && index < movies.length - 1 ? movies[index + 1] : null;

  return {
    movie,
    characters,
    movies,
    previousMovie,
    nextMovie,
    loading,
    error,
  };
}
