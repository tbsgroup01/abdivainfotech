let rawUrl = (import.meta.env.VITE_API_URL || "http://localhost:3303").trim().replace(/\/+$/, "");

// Auto-upgrade deployed remote server to https:// (Nginx redirects http to https with 301, which browsers block during CORS preflight)
if (rawUrl.startsWith("http://") && !rawUrl.includes("localhost") && !rawUrl.includes("127.0.0.1")) {
  rawUrl = rawUrl.replace(/^http:\/\//, "https://");
}

export const API_BASE_URL = rawUrl;
