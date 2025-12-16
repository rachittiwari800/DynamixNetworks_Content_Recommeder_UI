import { Heart, Star } from "lucide-react";
import { Movie } from "@/data/movies";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HighlightedText } from "@/components/HighlightedText";
import { cn } from "@/lib/utils";

interface MovieCardProps {
  movie: Movie;
  isLiked: boolean;
  onToggleLike: (movie: Movie) => void;
  searchQuery?: string;
  onCardClick: (movie: Movie) => void;
}

export function MovieCard({ movie, isLiked, onToggleLike, searchQuery = "", onCardClick }: MovieCardProps) {
  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-glow border-border/50 bg-gradient-card cursor-pointer">
      <div 
        className="relative aspect-[2/3] overflow-hidden"
        onClick={() => onCardClick(movie)}
      >
        <img
          src={movie.poster}
          alt={movie.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        
        <Button
          size="icon"
          variant="ghost"
          onClick={(e) => {
            e.stopPropagation();
            onToggleLike(movie);
          }}
          className={cn(
            "absolute top-3 right-3 z-10 h-10 w-10 rounded-full backdrop-blur-sm transition-all duration-300",
            isLiked 
              ? "bg-primary/90 text-primary-foreground hover:bg-primary" 
              : "bg-background/20 text-foreground hover:bg-background/40"
          )}
        >
          <Heart className={cn("h-5 w-5", isLiked && "fill-current")} />
        </Button>
      </div>

      <div 
        className="p-4 space-y-2"
        onClick={() => onCardClick(movie)}
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors">
            <HighlightedText text={movie.title} highlight={searchQuery} />
          </h3>
          <div className="flex items-center gap-1 text-sm font-medium shrink-0">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span>{movie.rating}</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1.5">
          {movie.genres.map((genre) => (
            <span
              key={genre}
              className="text-xs px-2 py-1 rounded-full bg-secondary/50 text-secondary-foreground border border-border/50"
            >
              {genre}
            </span>
          ))}
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {movie.description}
        </p>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>{movie.year}</span>
          <span>•</span>
          <span>{movie.runtime} min</span>
        </div>
      </div>
    </Card>
  );
}
