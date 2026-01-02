export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  popularity: number;
}

export interface Genre {
  id: number;
  name: string;
}

// Interface detail film (memiliki struktur sedikit berbeda dengan list movie)
export interface MovieDetail extends Omit<Movie, 'genre_ids'> {
  genres: Genre[];
  runtime: number;
  status: string;
  tagline: string | null;
  homepage: string | null;
}

export interface Cast {
  id: number;
  name: string;
  original_name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

export interface CreditsResponse {
  id: number;
  cast: Cast[];
  crew: any[]; // Kita fokus ke Cast saja untuk saat ini
}

export interface VideoResult {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  key: string; // YouTube ID
  name: string;
  site: string; // e.g. "YouTube"
  type: string; // e.g. "Trailer", "Teaser"
}

export interface VideoResponse {
  id: number;
  results: VideoResult[];
}

// Generic Response wrapper untuk list (search/trending)
export interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}
