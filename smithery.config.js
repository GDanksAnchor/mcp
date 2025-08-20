export default {
    esbuild: {
      // Mark problematic packages as external
      external: ["playwright-core", "playwright"],
      format: "esm",
      target: "node18"
    }
}