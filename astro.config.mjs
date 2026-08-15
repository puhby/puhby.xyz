// @ts-check

import react from "@astrojs/react";
import Icons from "unplugin-icons/vite";

import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
    vite: {
        plugins: [tailwindcss(), Icons({ compiler: "jsx", jsx: "react" })],
    },

    integrations: [react()],
});
