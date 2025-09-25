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
  server: {
    host: "::",
    port: 5173,
  },
  plugins: [react()],
  
  // Add build configuration for production
  build: {
    outDir: "dist",
    sourcemap: mode === "development", // Only generate sourcemaps in dev
    chunkSizeWarningLimit: 1000, // Increase warning limit
    rollupOptions: {
      output: {
        manualChunks: {
          // Split vendor chunks for better caching
          vendor: ["react", "react-dom"],
          ui: ["framer-motion", "react-icons"],
          forms: ["react-hook-form", "react-router-dom"],
        },
        // Optimize chunk names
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