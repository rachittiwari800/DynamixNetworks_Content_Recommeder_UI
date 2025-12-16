import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Movie, movies, getRecommendations } from "@/data/movies";
import { MovieCard } from "@/components/MovieCard";
import { MovieDetailsModal } from "@/components/MovieDetailsModal";
import { FilterBar, SortOption } from "@/components/FilterBar";
import { SearchBar } from "@/components/SearchBar";
import { useLikedMovies } from "@/hooks/useLikedMovies";
import { Sparkles, Heart } from "lucide-react";

const Index = () => {
  const { likedMovies, toggleLike, isLiked } = useLikedMovies();
  const [selectedGenre, setSelectedGenre] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("none");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);


  const handleCardClick = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  // Extract unique genres from all movies
  const allGenres = useMemo(() => {
    const genreSet = new Set<string>();
    let filtered = movies || [];
    filtered.forEach((movie) => {
      movie.genres.forEach((genre) => genreSet.add(genre));
    });
    return Array.from(genreSet).sort();
  }, []);

  // Filter and sort movies
  const filteredMovies = useMemo(() => {
    let filtered = movies || [];

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter((movie) =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply genre filter
    if (selectedGenre !== "all") {
      filtered = filtered.filter((movie) =>
        movie.genres.includes(selectedGenre)
      );
    }

    // Apply sorting
    if (sortBy === "rating") {
      filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "year") {
      filtered = [...filtered].sort((a, b) => b.year - a.year);
    }

    return filtered;
  }, [selectedGenre, sortBy, searchQuery]);

  const recommendations = useMemo(
    () => getRecommendations(likedMovies, movies || []),
    [likedMovies]
  );

  return (
    <div className="min-h-screen bg-background">
      <MovieDetailsModal
        movie={selectedMovie}
        isOpen={!!selectedMovie}
        onClose={handleCloseModal}
        isLiked={selectedMovie ? likedMovies.some((m) => m.id === selectedMovie.id) : false}
        onToggleLike={toggleLike}
      />
      {/* Hero Section */}
      <header className="relative overflow-hidden border-b border-border/50 bg-gradient-to-br from-background via-background to-background/95">
        <div className="absolute inset-0 bg-gradient-primary opacity-5" />
        <div className="container mx-auto px-4 py-16 relative">
          <div className="max-w-3xl">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 text-primary">
              CineMatch
            </h1>
            <p className="text-xl text-muted-foreground mb-4">
              Discover your next favorite film with intelligent recommendations
            </p>
            <div className="flex items-center gap-4">
              <p className="text-sm text-muted-foreground">
                Like movies to get personalized suggestions based on your taste
              </p>
              {likedMovies.length > 0 && (
                <Link
                  to="/favorites"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors text-sm font-medium"
                >
                  <Heart className="h-4 w-4 fill-primary" />
                  {likedMovies.length} Favorites
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Recommendations Section */}
        {recommendations.length > 0 && !searchQuery && (
          <section className="mb-16 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold">Recommended For You</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {recommendations.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isLiked={likedMovies.some((m) => m.id === movie.id)}
                  onToggleLike={toggleLike}
                  onCardClick={handleCardClick}
                />
              ))}
            </div>
          </section>
        )}

        {/* All Movies Section */}
        <section>
          <h2 className="text-3xl font-bold mb-6">
            {searchQuery ? "Search Results" : "All Movies"}
            {selectedGenre !== "all" && !searchQuery && (
              <span className="text-lg text-muted-foreground ml-3">
                • {selectedGenre}
              </span>
            )}
          </h2>

          <div className="space-y-6">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              resultCount={filteredMovies.length}
            />

            {!searchQuery && (
              <FilterBar
                genres={allGenres}
                selectedGenre={selectedGenre}
                onGenreChange={setSelectedGenre}
                sortBy={sortBy}
                onSortChange={setSortBy}
              />
            )}
          </div>

          {filteredMovies.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8 animate-fade-in">
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isLiked={likedMovies.some((m) => m.id === movie.id)}
                  onToggleLike={toggleLike}
                  searchQuery={searchQuery}
                  onCardClick={handleCardClick}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 animate-fade-in">
              <p className="text-lg text-muted-foreground">
                {searchQuery
                  ? `No movies found matching "${searchQuery}"`
                  : "No movies found matching your filters"}
              </p>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="mt-4 text-primary hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </section>

        {/* Empty State */}
        {likedMovies.length === 0 && !searchQuery && (
          <div className="text-center py-16 mt-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Start Building Your Taste Profile</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Like some movies to receive personalized recommendations based on your preferences
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
