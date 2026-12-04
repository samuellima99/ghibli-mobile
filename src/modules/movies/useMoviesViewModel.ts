import { useEffect, useState } from "react";
import { fetchMovies, type Movie } from "../../api";
import { getDirectors } from "../../utils";

export function useMoviesViewModel() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [search, setSearch] = useState("");
  const [director, setDirector] = useState(""); // "" = Todos
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMovies();
      setMovies(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const directors = getDirectors(movies);
  const text = search.trim().toLowerCase();

  const filteredMovies = movies.filter((movie) => {
    const matchesText =
      movie.title.toLowerCase().includes(text) ||
      movie.romanisedTitle.toLowerCase().includes(text) || movie.title.toLowerCase().includes(text);
    const matchesDirector = director === "" || movie.director === director;
    return matchesText && matchesDirector;
  });

  return {
    search,
    setSearch,
    director,
    setDirector,
    directors,
    filteredMovies,
    loading,
    error,
    retry: load,
  };
}
