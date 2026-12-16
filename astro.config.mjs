import { defineConfig } from "astro/config"

export default defineConfig({
  site: "https://cale.xyz",
  build: { format: "directory" },
  devToolbar: { enabled: false },
})
