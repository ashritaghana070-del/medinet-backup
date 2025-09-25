// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react-swc";



// // https://vitejs.dev/config/
// export default defineConfig(({ mode }) => ({
//   server: {
//     host: "::",
//     port:5173,
//   },
//   plugins: [react()],
// }));



import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // CRITICAL: Add base path for Vercel
  base: '/',
  
  server: {
    host: "::",
    port: 5173,
  },
  plugins: [react()],
  
  // Build configuration
  build: {
    outDir: "dist",
    sourcemap: mode === "development",
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          ui: ["framer-motion", "react-icons"],
          forms: ["react-hook-form", "react-router-dom"],
        },
        chunkFileNames: "assets/[name]-[hash].js",
        entryFileNames: "assets/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash].[ext]",
      },
    },
  },
  
  // Optimize dependencies
  optimizeDeps: {
    include: ["react", "react-dom", "react-router-dom"],
  },
  
  // Preview server configuration
  preview: {
    port: 5173,
    host: true,
  },
}));