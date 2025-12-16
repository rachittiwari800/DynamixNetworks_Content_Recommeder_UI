import { Button } from "@/components/ui/button";
import { Filter, TrendingUp, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

export type SortOption = "rating" | "year" | "none";

interface FilterBarProps {
  genres: string[];
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export function FilterBar({
  genres,
  selectedGenre,
  onGenreChange,
  sortBy,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="space-y-4 mb-8 p-6 rounded-xl bg-card border border-border/50">
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <Filter className="h-4 w-4" />
        <span>Filter & Sort</span>
      </div>

      {/* Genre Filters */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Genre</label>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedGenre === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => onGenreChange("all")}
            className={cn(
              "transition-all duration-200",
              selectedGenre === "all" && "shadow-glow"
            )}
          >
            All Genres
          </Button>
          {genres.map((genre) => (
            <Button
              key={genre}
              variant={selectedGenre === genre ? "default" : "outline"}
              size="sm"
              onClick={() => onGenreChange(genre)}
              className={cn(
                "transition-all duration-200",
                selectedGenre === genre && "shadow-glow"
              )}
            >
              {genre}
            </Button>
          ))}
        </div>
      </div>

      {/* Sort Options */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Sort By</label>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={sortBy === "none" ? "default" : "outline"}
            size="sm"
            onClick={() => onSortChange("none")}
            className={cn(
              "transition-all duration-200",
              sortBy === "none" && "shadow-glow"
            )}
          >
            Default
          </Button>
          <Button
            variant={sortBy === "rating" ? "default" : "outline"}
            size="sm"
            onClick={() => onSortChange("rating")}
            className={cn(
              "transition-all duration-200",
              sortBy === "rating" && "shadow-glow"
            )}
          >
            <TrendingUp className="h-4 w-4 mr-2" />
            Rating
          </Button>
          <Button
            variant={sortBy === "year" ? "default" : "outline"}
            size="sm"
            onClick={() => onSortChange("year")}
            className={cn(
              "transition-all duration-200",
              sortBy === "year" && "shadow-glow"
            )}
          >
            <Calendar className="h-4 w-4 mr-2" />
            Year
          </Button>
        </div>
      </div>
    </div>
  );
}