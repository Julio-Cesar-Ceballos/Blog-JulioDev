import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    // ¡Importante! Añadimos la carpeta content donde están tus posts
    "./content/**/*.mdx", 
  ],
  theme: {
    extend: {
      // Aquí es donde en el futuro podrías añadir tus colores de "Data Science"
    },
  },
  plugins: [
    typography,
  ],
};
export default config;