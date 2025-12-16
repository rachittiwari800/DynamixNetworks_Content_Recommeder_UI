import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLikedMovies } from "@/hooks/useLikedMovies";
import { MovieCard } from "@/components/MovieCard";
import { MovieDetailsModal } from "@/components/MovieDetailsModal";
import { Movie } from "@/data/movies";
import { Heart, ArrowLeft, Film, Star, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Favorites = () => {
  const { likedMovies, toggleLike, isLiked } = useLikedMovies();
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const stats = useMemo(() => {
    if (likedMovies.length === 0) return null;

    const totalCount = likedMovies.length;
    const avgRating = likedMovies.reduce((sum, m) => sum + m.rating, 0) / totalCount;
    const totalRuntime = likedMovies.reduce((sum, m) => sum + m.runtime, 0);

    // Count genres
    const genreCounts: Record<string, number> = {};
    likedMovies.forEach((movie) => {
      movie.genres.forEach((genre) => {
        genreCounts[genre] = (genreCounts[genre] || 0) + 1;
      });
    });

    const topGenres = Object.entries(genreCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([genre, count]) => ({ genre, count }));

    return { totalCount, avgRating, totalRuntime, topGenres };
  }, [likedMovies]);

  return (
    <div className="min-h-screen bg-background">
      <MovieDetailsModal
        movie={selectedMovie}
        isOpen={!!selectedMovie}
        onClose={() => setSelectedMovie(null)}
        isLiked={selectedMovie ? isLiked(selectedMovie.id) : false}
        onToggleLike={toggleLike}
      />

      {/* Header */}
      <header className="border-b border-border/50 bg-gradient-to-br from-background via-background to-background/95">
        <div className="container mx-auto px-4 py-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to CineMatch
          </Link>
          <div className="flex items-center gap-3">
            <Heart className="h-8 w-8 text-primary fill-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">My Favorites</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {stats ? (
          <>
            {/* Stats Cards */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 animate-fade-in">
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Film className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Total Movies</span>
                  </div>
                  <p className="text-3xl font-bold">{stats.totalCount}</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span className="text-sm text-muted-foreground">Avg Rating</span>
                  </div>
                  <p className="text-3xl font-bold">{stats.avgRating.toFixed(1)}</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Total Runtime</span>
                  </div>
                  <p className="text-3xl font-bold">
                    {Math.floor(stats.totalRuntime / 60)}h {stats.totalRuntime % 60}m
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Heart className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Top Genres</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {stats.topGenres.map(({ genre, count }) => (
                      <span
                        key={genre}
                        className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                      >
                        {genre} ({count})
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Movies Grid */}
            <section>
              <h2 className="text-2xl font-bold mb-6">Your Collection</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
                {likedMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    isLiked={true}
                    onToggleLike={toggleLike}
                    onCardClick={setSelectedMovie}
                  />
                ))}
              </div>
            </section>
          </>
        ) : (
          <div className="text-center py-24 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
              <Heart className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold mb-3">No favorites yet</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Start exploring and like some movies to build your collection
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              <Film className="h-4 w-4" />
              Discover Movies
            </Link>
          </div>
        )}
      </main>
    </div>
  );
};

export default Favorites;
