import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ command, mode }) => {
  // Server functions read process.env, which Vite does not fill from .env files on its own.
  for (const [key, value] of Object.entries(loadEnv(mode, process.cwd(), "SUPABASE_"))) {
    process.env[key] ??= value;
  }
  const viteEnv = loadEnv(mode, process.cwd(), "VITE_");

  // Only these two public values reach the browser. Hosting integrations provide them
  // without the VITE_ prefix, so fall back to the server names.
  const publicUrl = viteEnv["VITE_SUPABASE_URL"] ?? process.env["SUPABASE_URL"] ?? "";
  const publicKey =
    viteEnv["VITE_SUPABASE_PUBLISHABLE_KEY"] ??
    process.env["SUPABASE_PUBLISHABLE_KEY"] ??
    process.env["SUPABASE_ANON_KEY"] ??
    "";
  if (publicKey) process.env["SUPABASE_PUBLISHABLE_KEY"] ??= publicKey;

  return {
    define: {
      "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(publicUrl),
      "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": JSON.stringify(publicKey),
    },
    server: { port: 8080 },
    css: { transformer: "lightningcss" },
    resolve: {
      dedupe: ["react", "react-dom", "@tanstack/react-query", "@tanstack/query-core"],
    },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      // src/server.ts wraps the default server entry with an error page.
      tanstackStart({ server: { entry: "server" } }),
      // Run server code in Mumbai, next to the database and the customers.
      ...(command === "build"
        ? [nitro({ vercel: { functions: { regions: ["bom1"] } } })]
        : []),
      viteReact(),
    ],
  };
});
