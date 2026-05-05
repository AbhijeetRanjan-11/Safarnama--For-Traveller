import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

function publicRedirectPlugin() {
  const handleRedirect = (req, res, next) => {
    if (!req.url) return next();

    if (req.url === "/public" || req.url === "/public/") {
      res.writeHead(301, { Location: "/" });
      return res.end();
    }

    if (req.url.startsWith("/public/")) {
      let target = req.url.replace("/public/", "/");

      // special case
      if (target === "/index.html") {
        target = "/";
      }

      res.writeHead(301, { Location: target });
      return res.end();
    }

    next();
  };

  return {
    name: "public-path-redirect",
    enforce: "pre", // IMPORTANT: run before Vite handles request
    configureServer(server) {
      server.middlewares.use(handleRedirect);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleRedirect);
    },
  };
}

export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), publicRedirectPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
