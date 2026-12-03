import { useState } from "react";
import type { MarathonItem, Movie } from "../../api";

export function useMarathonViewModel() {
  const [marathon, setMarathon] = useState<MarathonItem[]>([]);

  function isInMarathon(id: string) {
    return marathon.some((item) => item.movie.id === id);
  }

  function toggleMarathon(movie: Movie) {
    if (isInMarathon(movie.id)) {
      setMarathon(marathon.filter((item) => item.movie.id !== movie.id));
    } else {
      setMarathon([...marathon, { movie, watched: false }]);
    }
  }

  function toggleWatched(id: string) {
    const item = marathon.find((item) => item.movie.id === id);
    if (item) {
      setMarathon(previous => previous.map((item) =>
        item.movie.id === id ? { ...item, watched: !item.watched } : item
      ));
    }
  }

  return { marathon, isInMarathon, toggleMarathon, toggleWatched };
}
