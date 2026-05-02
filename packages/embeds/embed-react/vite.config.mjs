import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import viteBaseConfig from "../vite.config.mjs";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

const useClientBanner = '"use client";';

// https://vitejs.dev/config/
export default defineConfig({
  ...viteBaseConfig,
  plugins: [react()],
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "Cal",
      fileName: (format) => `Cal.${format}.js`,
    },
    rollupOptions: {
      external: ["react", "react/jsx-runtime", "react-dom", "react-dom/client"],
      onwarn(warning, defaultHandler) {
        if (useClientBanner) {
          if (warning.code === "MODULE_LEVEL_DIRECTIVE" && warning.message.includes("use client")) {
            return;
          }
          if (warning.message?.includes("Can't resolve original location of error")) {
            return;
          }
        }
        defaultHandler(warning);
      },
      output: {
        exports: "named",
        banner: useClientBanner,
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          "react/jsx-runtime": "jsxRuntime",
        },
      },
    },
  },
});
