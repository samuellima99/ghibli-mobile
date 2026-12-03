import type { ImageSourcePropType } from "react-native";
import { MOCK_BANNERS, MOCK_FILMS, MOCK_PEOPLE, MOCK_POSTERS } from "./mock";

// true  = uses the data saved in mock.ts (works without internet)
// false = uses the real Studio Ghibli API
export const USE_MOCK = false;

const BASE_URL = "https://ghibliapi.vercel.app";

export type Movie = {
  id: string;
  title: string;
  originalTitle: string;
  romanisedTitle: string;
  description: string;
  director: string;
  producer: string;
  year: number;
  runningTime: number;
  score: number;
  poster: ImageSourcePropType;
  banner: ImageSourcePropType;
};

export type Character = {
  id: string;
  name: string;
};

export type MarathonItem = {
  movie: Movie;
  watched: boolean;
};

// Only the parts of the API JSON that the app uses.
// Full example: https://ghibliapi.vercel.app/films
export type ApiFilm = {
  id: string;
  title: string;
  original_title: string;
  original_title_romanised: string;
  image: string;
  movie_banner: string;
  description: string;
  director: string;
  producer: string;
  release_date: string;
  running_time: string;
  rt_score: string;
};

export type ApiPerson = {
  id: string;
  name: string;
  films: string[];
};

function toMovie(data: ApiFilm): Movie {
  return {
    id: data.id,
    title: data.title,
    originalTitle: data.original_title,
    romanisedTitle: data.original_title_romanised,
    description: data.description,
    director: data.director,
    producer: data.producer,
    year: Number(data.release_date),
    runningTime: Number(data.running_time),
    score: Number(data.rt_score),
    poster: USE_MOCK ? MOCK_POSTERS[data.id] : { uri: data.image },
    banner: USE_MOCK ? MOCK_BANNERS[data.id] : { uri: data.movie_banner },
  };
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const downloaded: Record<string, unknown> = {};

async function getJson<T>(path: string): Promise<T> {
  if (!downloaded[path]) {
    const response = await fetch(`${BASE_URL}${path}`);
    if (!response.ok) {
      throw new Error(`Erro ao acessar a API (código ${response.status}).`);
    }
    downloaded[path] = await response.json();
  }
  return downloaded[path] as T;
}

export async function fetchMovies(): Promise<Movie[]> {
  if (USE_MOCK) {
    await wait(300);
    return MOCK_FILMS.map(toMovie);
  }
  const data = await getJson<ApiFilm[]>("/films");
  return data.map(toMovie);
}

export async function fetchMovie(id: string): Promise<Movie> {
  if (USE_MOCK) {
    await wait(300);
    const film = MOCK_FILMS.find((item) => item.id === id);
    if (!film) throw new Error("Filme não encontrado.");
    return toMovie(film);
  }
  const data = await getJson<ApiFilm>(`/films/${id}`);
  return toMovie(data);
}

export async function fetchCharacters(movieId: string): Promise<Character[]> {
  const people = USE_MOCK ? MOCK_PEOPLE : await getJson<ApiPerson[]>("/people");
  return people
    .filter((person) => person.films.some((url) => url.endsWith(movieId)))
    .map((person) => ({ id: person.id, name: person.name }));
}
