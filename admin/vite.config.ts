// The office app: a separate installable app on the website's database.
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, "VITE_");
  if (!env["VITE_SUPABASE_URL"] || !env["VITE_SUPABASE_PUBLISHABLE_KEY"])
    throw new Error("Copy admin/.env.example to admin/.env.local and fill in both values.");

  return {
    root: __dirname,
    plugins: [react()],
    server: { port: 8081, fs: { allow: [path.resolve(__dirname, "..")] } },
    build: { outDir: "dist", emptyOutDir: true },
  };
});
