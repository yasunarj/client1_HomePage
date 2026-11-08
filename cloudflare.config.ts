import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig(({ mode }) => ({
  worker: defineWorker({
    name:
      mode === "live"
        ? "tochigi-neppakyoukai"
        : "tochigi-neppakyoukai-test",

    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-10-30",
    compatibilityFlags: ["nodejs_compat"],

    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },

    env: {
      ASSETS: bindings.assets(),
      NOTION_TOKEN: bindings.secret(),
      NOTION_DATABASE_ID: bindings.secret(),
    },
  }),
}));

// git push で本番のデプロイ
// test のデプロイはCLIから手動でおこなう