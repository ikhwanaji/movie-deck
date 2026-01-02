import axios from 'axios';
import { 
  TMDBResponse, 
  Movie, 
  MovieDetail, 
  CreditsResponse, 
  VideoResponse 
} from '@/types/movie';

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'en-US', // Default language
  },
});

export const getTrendingMovies = async (timeWindow: 'day' | 'week' = 'day') => {
  const { data } = await api.get<TMDBResponse<Movie>>(`/trending/movie/${timeWindow}`);
  return data;
};

export const searchMovies = async (query: string, page: number = 1) => {
  const { data } = await api.get<TMDBResponse<Movie>>('/search/movie', {
    params: {
      query,
      page,
      include_adult: false,
    },
  });
  return data;
};

export const getMovieDetails = async (id: number) => {
  const { data } = await api.get<MovieDetail>(`/movie/${id}`);
  return data;
};

export const getMovieCredits = async (id: number) => {
  const { data } = await api.get<CreditsResponse>(`/movie/${id}/credits`);
  return data;
};

export const getMovieVideos = async (id: number) => {
  const { data } = await api.get<VideoResponse>(`/movie/${id}/videos`);
  return data;
};

export default api;