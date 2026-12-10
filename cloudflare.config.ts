import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "newt239",
    compatibilityDate: "2026-09-01",
    workersDev: true,
    previewUrls: true,
    domains: ["newt239.dev"],
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
} satisfies CloudflareConfig;
