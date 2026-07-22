import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rolldownOptions: {
      input: [
        "index.html",
        "demo1_transition.html",
        "demo1_transition_slow.html",
        "demo2_transition.html",
        "demo2_transition_slow.html",
        "demo_realestate.html",
      ],
    },
    minify: false,
  },
  base: "./",
});
