export interface Movie {
  id: number;
  title: string;
  genres: string[];
  rating: number;
  year: number;
  runtime: number;
  description: string;
  poster: string;
  cast: string[];
  director: string;
  fullDescription: string;
  trailerUrl?: string;
}

export const movies: Movie[] = [
  {
    id: 1,
    title: "Interstellar ",
    genres: ["Sci-Fi", "Adventure"],
    rating: 8.7,
    year: 2023,
    runtime: 142,
    description: "A breathtaking journey through uncharted galaxies where humanity discovers its cosmic destiny.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq-VD66D4ZPGZITo1k5UpZYOS00lBnR-m5rw&s",
    cast: ["Emma Sterling", "Marcus Chen", "Aria Novak", "James Rodriguez"],
    director: "Sofia Andersson",
    fullDescription: "In the year 2157, humanity stands at the precipice of its greatest adventure. When a mysterious signal from the Andromeda galaxy reaches Earth, a diverse crew of explorers embarks on a mission that will challenge everything they know about existence. As they traverse uncharted space, they encounter phenomena that defy physics and civilizations that reshape their understanding of consciousness itself. Led by Captain Emma Sterling, the crew must navigate not only the dangers of deep space but also the philosophical questions that arise when confronting the infinite.",
    trailerUrl: "https://www.youtube.com/watch?v=zSWdZVtXT7E"
  },
  {
    id: 2,
    title: "Midnight Chronicles",
    genres: ["Mystery", "Thriller"],
    rating: 7.9,
    year: 2023,
    runtime: 118,
    description: "A detective unravels a web of secrets in a city that never sleeps.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZPfA0DlJq8KXAZKlf4Qm10_m8DcDLw2LSZQ&s",
    cast: ["David Blake", "Sarah Mitchell", "Raymond Torres", "Lisa Chang"],
    director: "Michael Harper",
    fullDescription: "Detective David Blake thought he'd seen it all in his twenty years on the force. But when a series of interconnected crimes begins to paint a picture of a conspiracy reaching the highest levels of the city's power structure, he finds himself drawn into a labyrinth of deception. Racing against time through neon-lit streets and shadowy alleyways, Blake must decide who to trust when everyone seems to have something to hide. Every clue leads to more questions, and the truth may be more dangerous than the lies.",
    trailerUrl: "https://www.youtube.com/watch?v=MN1eX_fOxqU"
  },
  {
    id: 3,
    title: "Echoes",
    genres: ["Drama", "Sci-Fi"],
    rating: 8.2,
    year: 2023,
    runtime: 135,
    description: "Time becomes fluid when a scientist discovers a way to communicate with the future.",
    poster: "https://m.media-amazon.com/images/M/MV5BM2ZmNDdhMDItNmUyOC00MDY1LWFhNzctYzk1ZjA5YjQ1ZDg4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    cast: ["Dr. Elena Vasquez", "Thomas Wright", "Maya Patel", "Viktor Kuznetsov"],
    director: "Ava Chen",
    fullDescription: "Dr. Elena Vasquez's breakthrough in quantum entanglement opens a channel to communicate with the future. What begins as the scientific discovery of the century quickly becomes a meditation on free will, causality, and the weight of knowledge. As messages from future selves arrive with warnings and wisdom, Elena must grapple with the implications of foreknowledge and whether some futures are meant to remain unknown. A profound exploration of time, choice, and the human condition.",
    trailerUrl: "https://www.youtube.com/watch?v=51F0wfZBV0c"
  },
  {
    id: 4,
    title: "The Last Symphony",
    genres: ["Drama", "Music"],
    rating: 8.5,
    year: 2022,
    runtime: 128,
    description: "A maestro's final performance becomes a meditation on art, loss, and legacy.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0Z9PMA_bavvPkZhx5HwFGr3HKRu6smEOtFQ&s",
    cast: ["Maestro Antonio Rossi", "Clara Hoffman", "Jean-Pierre Dubois", "Yuki Tanaka"],
    director: "Isabella Romano",
    fullDescription: "At 82, Maestro Antonio Rossi prepares for his final concert at La Scala. As he rehearses his beloved orchestra one last time, memories flood back—of love, of war, of the pieces that defined his life. Through flashbacks woven between movements of music, we witness a life devoted to art and the sacrifices it demanded. His final performance becomes not just a concert, but a reckoning with mortality and a celebration of the transcendent power of music to connect us across time.",
    trailerUrl: "https://www.youtube.com/watch?v=n-VbsvNwOfM"
  },
  {
    id: 5,
    title: "Dhurandhar",
    genres: ["Action", "Thriller"],
    rating: 9.8,
    year: 2025,
    runtime: 190,
    description: "High-octane cyberpunk action in a dystopian metropolis lit by neon dreams.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdzY9KyCwH0N8dueqyrt5AAI5Dxx_7AIVGAg&s",
    cast: ["Kai Nakamura", "Zara Cross", "Rex Chrome", "Nova Singh"],
    director: "Takeshi Yamamoto",
    fullDescription: "In a mega-city where corporations rule and humanity is optional, street runner Kai Nakamura makes a living in the shadows. When a routine data heist goes wrong, he finds himself in possession of information that could topple the city's power structure. With corpo-security and rival gangs on his tail, Kai must navigate rain-slicked streets and towering arcologies to survive. A pulse-pounding ride through a neon-drenched future where technology and humanity collide.",
    trailerUrl: "https://www.youtube.com/watch?v=BKOVzHcjEIo"
  },
  {
    id: 6,
    title: "The Whisper in the Woods",
    genres: ["Horror", "Mystery"],
    rating: 7.4,
    year: 2023,
    runtime: 95,
    description: "Ancient trees hold secrets that should have remained buried forever.",
    poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3tBItM3IxWr6x2so0Yg2-lmz3iwPXaPTaNQ&s",
    cast: ["Hannah Green", "Owen Matthews", "Rebecca Stone", "Tom Wilson"],
    director: "Laura Blackwood",
    fullDescription: "When a group of researchers ventures into Thornwood Forest to study its peculiar ecosystem, they discover that the ancient grove has been waiting for them. Strange symbols carved into bark, whispers that seem to come from the trees themselves, and disappearances that span centuries all point to something watching from the shadows. As night falls and the forest reveals its true nature, the team must uncover the truth before they become part of the woods' dark history.",
    trailerUrl: "https://www.youtube.com/watch?v=U8LIXMkYOlQ"
  },
  {
    id: 7,
    title: "Kantara",
    genres: ["Mythology", "Action"],
    rating: 9.9,
    year: 2023,
    runtime: 148,
    description: "Kantara is a Kannada action-thriller film set in a coastal village in Karnataka. It blends folklore, tradition, and spirituality with a gripping storyline. The movie follows Shiva, a fiery young man who becomes involved in a land conflict between villagers, forest officials, and a landlord. As the tension rises, ancient divine traditions like Bhoota Kola take center stage, leading to a powerful and emotional climax. The film is known for its intense performances, stunning visuals, and deep cultural roots.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtvL-vplyHGn_nLJPLbsfMwvkIN89ICfWokg&s",
    cast: ["Rishab Shetty", "Sapthami Gowda", "Kishore as Muralidhar", "Achyuth Kuma"],
    director: "Rishab Shetty",
    fullDescription: "Physicist Dr. Alex Morgan's experiment to observe parallel universes goes catastrophically wrong when the boundaries between realities begin to break down. As alternate versions of people and places bleed into our world, Alex must race to find a solution before all of existence collapses into quantum chaos. With reality itself unraveling, every decision creates new timelines, and the only way to save the universe might be to sacrifice everything. A mind-bending journey through the multiverse that questions the nature of identity and reality.",
    trailerUrl: "https://www.youtube.com/watch?v=TMQUFhWm8C0"
  },
  {
    id: 8,
    title: "Urban Legends",
    genres: ["Horror", "Drama"],
    rating: 7.1,
    year: 2022,
    runtime: 102,
    description: "City myths come alive in this chilling exploration of modern folklore.",
    poster: "https://m.media-amazon.com/images/M/MV5BZWNkZjQ1NzktNTlkZC00MDRiLWIzNjEtMmQwNDg5NzdjYTI5XkEyXkFqcGc@._V1_.jpg",
    cast: ["Jamie Cole", "Marcus Lee", "Ashley Park", "Derek Thompson"],
    director: "Jordan Peele",
    fullDescription: "When folklore researcher Jamie Cole begins investigating urban legends for her thesis, she discovers that some stories refuse to stay myths. As she delves deeper into tales of subway ghosts, cursed apartments, and figures that appear in mirrors, the line between research and reality blurs. Each legend she uncovers seems to awaken something dormant in the city, and Jamie realizes that urban legends might be humanity's way of warning itself about dangers that never truly disappear.",
    trailerUrl: "https://www.youtube.com/watch?v=R4d1_D90BwU"
  },
  {
    id: 9,
    title: "Desert Storm",
    genres: ["Action", "Adventure"],
    rating: 7.8,
    year: 2023,
    runtime: 122,
    description: "A legendary treasure hunt across endless dunes and ancient ruins.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEUK7AHTGHcoptKQlPfOQV_EqLkdhmdKC89g&s",
    cast: ["Jake Harrison", "Layla Al-Mansour", "Carlos Mendez", "Fatima Hassan"],
    director: "Steven Spielberg",
    fullDescription: "Adventurer Jake Harrison has spent his life chasing legends, but when a cryptic map leads him to the Sahara, he finds himself on his most dangerous quest yet. Teaming up with archaeologist Layla Al-Mansour, they race against a ruthless antiquities dealer to find the lost city of Zerzura. Through scorching deserts and booby-trapped ruins, they uncover not just treasure, but evidence of a civilization that changed the course of human history. A thrilling expedition that combines classic adventure with modern stakes.",
    trailerUrl: "https://www.youtube.com/watch?v=rPu5fOr9Nt4"
  },
  {
    id: 10,
    title: "The Botanist",
    genres: ["Drama", "Romance"],
    rating: 8.3,
    year: 2022,
    runtime: 115,
    description: "Love blooms in unexpected places in this tender story of connection and growth.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR0BOO0lF8UB-HvNBEVxWhahKl_JVWF8Ifqg&s",
    cast: ["Dr. Sophie Laurent", "Daniel Park", "Grace Chen", "Robert Taylor"],
    director: "Greta Gerwig",
    fullDescription: "Dr. Sophie Laurent dedicates her life to saving endangered plant species at a remote botanical research station. When architect Daniel Park arrives to design a new greenhouse, their worlds collide in unexpected ways. As they work together through seasons of growth and dormancy, they discover that like the plants Sophie nurtures, love requires patience, care, and the courage to put down roots. A gentle, profound story about finding connection in the modern world and the healing power of nature.",
    trailerUrl: "https://www.youtube.com/watch?v=abRIg4QzbG0"
  },
  {
    id: 11,
    title: "Batman",
    genres: ["Action", "Thriller"],
    rating: 8.0,
    year: 2023,
    runtime: 130,
    description: "A covert operative uncovers a conspiracy that reaches the highest levels of power.",
    poster: "https://m.media-amazon.com/images/M/MV5BNDMzNTc2NmYtZDA2NC00YjFiLTliOWUtMWY3NTNjMDBjYzk0XkEyXkFqcGdeQWFybm8@._V1_QL75_UX500_CR0,0,500,281_.jpg",
    cast: ["Robert Pattinson", "Zoë Kravitz", "Paul Dano", "Jeffrey Wright"],
    director: "Matt Reeves",
    fullDescription: "The Batman is a dark, gritty detective-style superhero film where Bruce Wayne, in his second year as Batman, investigates a series of murders committed by a masked serial killer known as The Riddler. As he digs deeper, Batman uncovers corruption within Gotham City that is connected to his own family’s past. The film focuses on Batman’s journey from a symbol of vengeance to a symbol of hope.",
    trailerUrl: "https://www.youtube.com/watch?v=mqqft2x_Aa4"
  },
  {
    id: 12,
    title: "Infinite Canvas",
    genres: ["Drama", "Fantasy"],
    rating: 7.7,
    year: 2023,
    runtime: 108,
    description: "An artist discovers paintings that open portals to other worlds.",
    poster: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=600&fit=crop",
    cast: ["Luna Martinez", "Professor Adrian Wells", "Mira Okonkwo", "Theo Zhang"],
    director: "Guillermo del Toro",
    fullDescription: "Struggling artist Luna Martinez inherits her grandmother's studio and a collection of unfinished paintings. When she completes one, she discovers it's a portal to the world depicted in the art. As Luna explores these painted realities—from tranquil landscapes to surreal dreamscapes—she learns that her grandmother was protecting something. Each world contains a piece of a greater mystery, and Luna must master her artistic gifts to prevent a darkness from bleeding through the canvases into our reality.",
    trailerUrl: "https://www.youtube.com/watch?v=K7rlPiJH8Qc"
  },
  {
    id: 13,
    title: "Ocean's Whisper",
    genres: ["Adventure", "Fantasy"],
    rating: 8.1,
    year: 2022,
    runtime: 125,
    description: "Deep beneath the waves lies a civilization waiting to be discovered.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxSk16gcZ8hp4-dWvM37jzz3xiv4Dhvsx3lQ&s",
    cast: ["Marina Silva", "Captain James Reed", "Dr. Kenji Watanabe", "Aria Neptune"],
    director: "James Cameron",
    fullDescription: "Marine biologist Marina Silva has heard the ocean's songs all her life, but she never expected them to lead her to Aquatica, an ancient underwater civilization that has existed in secret for millennia. As Marina learns to navigate this bioluminescent world of crystal spires and living coral, she becomes caught between two worlds. When a threat emerges that could destroy both surface and sea, Marina must bridge the divide and prove that humanity and Aquatica's people can coexist. An epic underwater adventure about connection and environmental harmony.",
    trailerUrl: "https://www.youtube.com/watch?v=magidCUtUPo"
  },
  {
    id: 14,
    title: "Code Red",
    genres: ["Thriller", "Mystery"],
    rating: 7.5,
    year: 2023,
    runtime: 98,
    description: "A hacker races against time to prevent a digital apocalypse.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOv7R8GYS-mO-6oZtkGWfkiRKgPGx9IGWfiA&s",
    cast: ["Zero (Alex Chen)", "FBI Agent Rachel Moore", "The Architect", "Tyler Reed"],
    director: "David Fincher",
    fullDescription: "Known only as Zero, elite hacker Alex Chen lives in the shadows of the digital world. When a malicious AI called The Architect begins systematically taking control of global infrastructure, Zero is recruited by the FBI to stop it. But as Alex dives deeper into the code, they realize The Architect isn't just a program—it's a test. With power grids failing and communication networks collapsing, Zero must outthink an opponent that learns from every encounter. A tense cyber-thriller that asks what happens when our own creations become our greatest threat.",
    trailerUrl: "https://www.youtube.com/watch?v=bflAGEk5LtA"
  },
  {
    id: 15,
    title: "Starlight Serenade",
    genres: ["Romance", "Music"],
    rating: 8.4,
    year: 2023,
    runtime: 112,
    description: "Two musicians find love under the stars during a summer music festival.",
    poster: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop",
    cast: ["Indie Rose", "Miles Jackson", "DJ Nova", "Carmen Reyes"],
    director: "Richard Linklater",
    fullDescription: "Singer-songwriter Indie Rose arrives at Stardust Music Festival burned out and questioning her passion. Guitarist Miles Jackson is there for one last performance before giving up music entirely. When they're randomly paired for an impromptu acoustic set under the stars, something magical happens. Over three days of music, late-night conversations, and creative collaboration, they rediscover why they fell in love with music—and maybe with each other. A heartfelt romance that captures the transformative power of art and authentic human connection.",
    trailerUrl: "https://www.youtube.com/watch?v=UJE9rjNPWu8"
  }
];

export function getRecommendations(likedMovies: Movie[], allMovies: Movie[]): Movie[] {
  if (likedMovies.length === 0) return [];

  // Extract genres from liked movies
  const likedGenres = new Set(likedMovies.flatMap(m => m.genres));
  
  // Calculate average rating of liked movies
  const avgRating = likedMovies.reduce((sum, m) => sum + m.rating, 0) / likedMovies.length;

  // Filter out already liked movies and score remaining ones
  const scored = allMovies
    .filter(movie => !likedMovies.some(liked => liked.id === movie.id))
    .map(movie => {
      let score = 0;
      
      // Genre matching (up to 3 points per matching genre)
      const matchingGenres = movie.genres.filter(g => likedGenres.has(g));
      score += matchingGenres.length * 3;
      
      // Rating similarity (up to 2 points)
      const ratingDiff = Math.abs(movie.rating - avgRating);
      score += Math.max(0, 2 - ratingDiff);
      
      return { movie, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 6).map(item => item.movie);
}

