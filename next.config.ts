import media from "./lib/media-files.json";
import type { NextConfig } from "next";
import { koreanInsightRedirects } from "./lib/koreanInsightAvailability";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**.public.blob.vercel-storage.com" }],
  },
  // Narrow, compatible browser protections. Avoid restrictive third-party
  // script/frame policies until checkout, Turnstile, analytics and embedded
  // YouTube have been tested under a complete CSP allowlist.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "geolocation=(self)" },
          { key: "Content-Security-Policy", value: "object-src 'none'; base-uri 'self'" },
        ],
      },
      {
        // Protect authenticated admin screens against clickjacking without
        // blocking merchant-hosted payment or public media iframe flows.
        source: "/admin/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "object-src 'none'; base-uri 'self'; frame-ancestors 'none'" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
    ];
  },
  // Identical assets omitted from Vercel builds still resolve at their previous paths.
  async rewrites() {
    return [
      { source: "/images/insights/protoface/seedance-2-dog-cat-reference-board.png", destination: "/images/insights/pet-memory-experiences/character-board.png" },
      { source: "/images/insights/protoface/seedance-2-backyard-reference.png", destination: "/images/insights/pet-memory-experiences/garden-reference.png" },
      { source: "/images/insights/production/oli-creek-first-shot.png", destination: "/images/shorts/oli/oli-peaceful-swim-poster.png" },
      { source: "/images/music/tracks/ruru-theme.png", destination: "/images/shorts/ruru/ruru-tries-to-be-scary-cover.png" },
    ];
  },
  async redirects() {
    // Keep existing media links usable and allow rollback without permanent browser caching.
    return [
      ...Object.entries(media).map(([source, file]) => ({
        source,
        destination: `https://media.fourfeetz.com/${file}`,
        permanent: false,
      })),
      { source: "/", destination: "/ko", permanent: true },
      { source: "/ko/services/grooming-hotel", destination: "/ko/services/pet-video", permanent: true },
      { source: "/images/works/haru-first-journey/gallery/window-scene.png-1", destination: "/images/works/haru-first-journey/gallery/window-scene.png", permanent: true },
      { source: "/images/works/haru-first-journey/gallery/first-step.png-0", destination: "/images/works/haru-first-journey/gallery/first-step.png", permanent: true },
      { source: "/images/insights/production/kling-ai-storyboard-luna.png-1", destination: "/images/insights/production/kling-ai-storyboard-luna.png", permanent: true },
      { source: "/images/characters/luna/portrait.png-0", destination: "/images/characters/luna/portrait.png", permanent: true },
      { source: "/downloads/ai-music-prompt-starter-pack.md", destination: "/resources/ai-music-prompt-starter-pack", permanent: true },
      { source: "/downloads/storyboard-planning-template.md", destination: "/resources/storyboard-planning-template", permanent: true },
      ...koreanInsightRedirects,
      { source: "/ai-studio", destination: "/about", statusCode: 301 },
      { source: "/animals", destination: "/characters", statusCode: 301 },
      { source: "/animals/haru", destination: "/characters/haru", statusCode: 301 },
      { source: "/characters/oli", destination: "/characters/ruru", permanent: true },
      { source: "/ko/characters/oli", destination: "/ko/characters/ruru", permanent: true },
      { source: "/blog", destination: "/insights", statusCode: 301 },
      { source: "/camping", destination: "/videos?type=long-form", statusCode: 301 },
      { source: "/films", destination: "/videos?type=long-form", statusCode: 301 },
      { source: "/notes", destination: "/insights", statusCode: 301 },
      { source: "/shorts", destination: "/videos?type=shorts", statusCode: 301 },
      { source: "/studio", destination: "/about", statusCode: 301 },
      { source: "/works", destination: "/videos?type=long-form", statusCode: 301 },
      { source: "/youtube", destination: "/social", statusCode: 301 },
      { source: "/en/store", destination: "/store", permanent: true },
      { source: "/en/store/:path*", destination: "/store/:path*", permanent: true },
      { source: "/ko/films", destination: "/ko/videos?type=long-form", statusCode: 301 },
      { source: "/ko/works/:slug", destination: "/ko/films/:slug", permanent: true },
      { source: "/ko/shorts", destination: "/ko/videos?type=shorts", statusCode: 301 },
      { source: "/insights/ai-video-workflow", destination: "/insights/repeatable-ai-video-workflow", statusCode: 301 },
      { source: "/insights/vertical-video-reframing", destination: "/insights/reframing-16-9-guide", statusCode: 301 },
      { source: "/insights/runway-gen-4-review", destination: "/insights/runway-gen45-review", permanent: true },
      { source: "/ko/insights/runway-gen-4-review", destination: "/insights/runway-gen45-review", permanent: true },
      { source: "/resources/ai-video-workflow", destination: "/resources/ai-short-film-workflow", statusCode: 301 },
      { source: "/resources/character-consistency-guide", destination: "/resources/character-consistency-prompt-pack", statusCode: 301 },
      { source: "/resources/prompt-library", destination: "/resources/image-to-video-prompt-framework", statusCode: 301 },
      { source: "/resources/tool-comparisons", destination: "/insights/kling-vs-veo", statusCode: 301 },
    ];
  },
};

export default nextConfig;
