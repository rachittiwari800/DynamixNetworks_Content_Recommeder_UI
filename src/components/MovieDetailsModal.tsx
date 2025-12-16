import { useState } from "react";
import { Movie } from "@/data/movies";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Heart, Star, Clock, Calendar, User, Play, X, Share2, Twitter, Facebook, Link, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import ReactPlayer from "react-player";
import { toast } from "sonner";

interface MovieDetailsModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
  isLiked: boolean;
  onToggleLike: (movie: Movie) => void;
}

export function MovieDetailsModal({
  movie,
  isOpen,
  onClose,
  isLiked,
  onToggleLike,
}: MovieDetailsModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!movie) return null;

  const shareUrl = `${window.location.origin}?movie=${movie.id}`;
  const shareText = `Check out "${movie.title}" (${movie.year}) - Rated ${movie.rating}/10`;

  const handleClose = () => {
    setIsPlaying(false);
    setCopied(false);
    onClose();
  };

  const shareOnTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const shareOnFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy link");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-card border-border/50">
        <DialogHeader>
          <DialogTitle className="sr-only">{movie.title}</DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-[300px,1fr] gap-6">
          {/* Poster */}
          <div className="relative group">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full rounded-lg object-cover shadow-lg"
            />
            <Button
              size="lg"
              onClick={() => onToggleLike(movie)}
              className={cn(
                "absolute top-3 right-3 h-12 w-12 rounded-full backdrop-blur-sm transition-all duration-300",
                isLiked
                  ? "bg-primary/90 text-primary-foreground hover:bg-primary"
                  : "bg-background/20 text-foreground hover:bg-background/40"
              )}
            >
              <Heart className={cn("h-6 w-6", isLiked && "fill-current")} />
            </Button>
          </div>

          {/* Details */}
          <div className="space-y-6">
            {/* Title and Rating */}
            <div>
              <h2 className="text-4xl font-bold mb-3 bg-gradient-primary bg-clip-text text-transparent">
                {movie.title}
              </h2>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Star className="h-5 w-5 fill-accent text-accent" />
                  <span className="text-lg font-semibold text-foreground">{movie.rating}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <span>{movie.year}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  <span>{movie.runtime} min</span>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="flex items-center gap-2 pt-2">
                <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                  <Share2 className="h-4 w-4" />
                  Share:
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={shareOnTwitter}
                  className="h-8 gap-1.5 hover:bg-[#1DA1F2]/10 hover:text-[#1DA1F2] hover:border-[#1DA1F2]/50"
                >
                  <Twitter className="h-4 w-4" />
                  <span className="hidden sm:inline">Twitter</span>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={shareOnFacebook}
                  className="h-8 gap-1.5 hover:bg-[#4267B2]/10 hover:text-[#4267B2] hover:border-[#4267B2]/50"
                >
                  <Facebook className="h-4 w-4" />
                  <span className="hidden sm:inline">Facebook</span>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={copyToClipboard}
                  className={cn(
                    "h-8 gap-1.5 transition-all",
                    copied && "bg-green-500/10 text-green-500 border-green-500/50"
                  )}
                >
                  {copied ? <Check className="h-4 w-4" /> : <Link className="h-4 w-4" />}
                  <span className="hidden sm:inline">{copied ? "Copied!" : "Copy Link"}</span>
                </Button>
              </div>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <span
                  key={genre}
                  className="px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* Director */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                Director
              </h3>
              <p className="text-foreground font-medium">{movie.director}</p>
            </div>

            {/* Cast */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                Cast
              </h3>
              <div className="flex flex-wrap gap-2">
                {movie.cast.map((actor) => (
                  <div
                    key={actor}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 border border-border/50"
                  >
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{actor}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Full Description */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                Synopsis
              </h3>
              <p className="text-foreground leading-relaxed">{movie.fullDescription}</p>
            </div>

            {/* Trailer Section */}
            {movie.trailerUrl && (
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                  Trailer
                </h3>
                {isPlaying ? (
                  <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
                    <ReactPlayer
                      url={movie.trailerUrl}
                      width="100%"
                      height="100%"
                      playing={true}
                      controls={true}
                      light={true}
                    />
                    <Button
                      size="icon"
                      variant="secondary"
                      onClick={() => setIsPlaying(false)}
                      className="absolute top-2 right-2 h-8 w-8 rounded-full bg-background/80 hover:bg-background"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="group relative w-full aspect-video rounded-lg overflow-hidden bg-secondary/50 border border-border/50 hover:border-primary/50 transition-all duration-300"
                  >
                    <img
                      src={movie.poster}
                      alt={`${movie.title} trailer thumbnail`}
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-300"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="h-16 w-16 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <Play className="h-7 w-7 text-primary-foreground fill-current ml-1" />
                      </div>
                    </div>
                    <span className="absolute bottom-3 left-3 text-sm font-medium text-foreground/80">
                      Watch Trailer
                    </span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
