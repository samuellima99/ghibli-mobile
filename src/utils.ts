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
  let totalMinutes = 0;
  let remainingMinutes = 0;

  for (const { movie, watched } of items) {
    totalMinutes += movie.runningTime;
    if (!watched) {
      remainingMinutes += movie.runningTime;
    }
  }

  const watchedMinutes = totalMinutes - remainingMinutes;
  const percent = totalMinutes === 0
    ? 0
    : Math.round((watchedMinutes / totalMinutes) * 100);

  return { totalMinutes, remainingMinutes, percent };
}