// Builds Tono, and runs the same writing code locally that runs online.
import { createRequire } from "node:module";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import Icons from "unplugin-icons/vite";
import { defineConfig, loadEnv, type Plugin } from "vite";

const requireFile = createRequire(import.meta.url);

const LIVE = "https://tonowrites.vercel.app";

/** Answers /api/generate with the file Vercel uses online. */
function writer(): Plugin {
  return {
    name: "tono-writer",
    configureServer(server) {
      Object.assign(process.env, loadEnv("", process.cwd(), "GROQ_"));
      server.middlewares.use("/api/generate", (request, response) => {
        let body = "";
        request.on("data", (chunk) => (body += chunk));
        request.on("end", async () => {
          // This laptop has no writing key, so ask the live site to write instead.
          if (!process.env.GROQ_API_KEY) {
            try {
              const answer = await fetch(`${LIVE}/api/generate`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Origin: LIVE },
                body,
              });
              response.statusCode = answer.status;
              response.setHeader("Content-Type", "application/json");
              response.end(await answer.text());
            } catch {
              response.statusCode = 502;
              response.end("{}");
            }
            return;
          }
          const reply = Object.assign(response, {
            status(code: number) {
              response.statusCode = code;
              return reply;
            },
            json(data: unknown) {
              response.setHeader("Content-Type", "application/json");
              response.end(JSON.stringify(data));
            },
          });
          requireFile("./api/generate.js")(Object.assign(request, { body }), reply);
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), Icons({ compiler: "jsx", jsx: "react", scale: 1 }), writer()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
});
