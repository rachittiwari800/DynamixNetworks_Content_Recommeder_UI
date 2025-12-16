import { useState, useEffect } from "react";
import { Movie } from "@/data/movies";

const STORAGE_KEY = "cinematch-liked-movies";

export function useLikedMovies() {
  const [likedMovies, setLikedMovies] = useState<Movie[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(likedMovies));
  }, [likedMovies]);

  const toggleLike = (movie: Movie) => {
    setLikedMovies((prev) =>
      prev.some((m) => m.id === movie.id)
        ? prev.filter((m) => m.id !== movie.id)
        : [...prev, movie]
    );
  };

  const isLiked = (movieId: number) => likedMovies.some((m) => m.id === movieId);

  return { likedMovies, toggleLike, isLiked };
}
