import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  
  reactCompiler: true, // Mengaktifkan React Compiler
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'image.tmdb.org',
        port: '',
        pathname: '/**', // Mengizinkan semua path gambar dari TMDB
      },
    ],
  },
};

export default nextConfig;