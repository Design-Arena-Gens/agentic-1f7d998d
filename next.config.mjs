/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.pokemon.com"
      },
      {
        protocol: "https",
        hostname: "**.pokemontcg.io"
      },
      {
        protocol: "https",
        hostname: "images.pokemontcg.io"
      }
    ]
  }
};

export default nextConfig;
