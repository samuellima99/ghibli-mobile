import type { MarathonItem, Movie } from "./api";

// 124 -> "2h 4min"; 45 -> "45min"; 120 -> "2h"
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  if (hours === 0) {
    return `${rest}min`;
  }
  if (rest === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${rest}min`;
}

// Directors of the list, without repeating, in the order they appear.
export function getDirectors(movies: Movie[]): string[] {
  const directors: string[] = [];
  for (const movie of movies) {
    if (!directors.includes(movie.director)) {
      directors.push(movie.director);
    }
  }
  return directors;
}

export type MarathonSummary = {
  totalMinutes: number; // all the movies
  remainingMinutes: number; // only the movies not watched yet
  percent: number; // watched minutes, from 0 to 100, without decimals
};

// TODO Questão 04
export function marathonSummary(items: MarathonItem[]): MarathonSummary {
  const totalMinutes = items.reduce(
    (sum, item) => sum + item.movie.runningTime,
    0
  );

  const remainingMinutes = items
    .filter((item) => !item.watched)
    .reduce((sum, item) => sum + item.movie.runningTime, 0);

  const percent =
    totalMinutes > 0
      ? Math.round(((totalMinutes - remainingMinutes) / totalMinutes) * 100)
      : 0;

  return {
    totalMinutes,
    remainingMinutes,
    percent,
  };

}
