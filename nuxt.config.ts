// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    "@nuxt/eslint",
    "@nuxt/image",
    "@nuxt/ui",
    "@nuxt/content",
    "nuxt-og-image",
    "nuxt-llms",
  ],

  devtools: {
    enabled: false,
  },

  css: ["~/assets/css/main.css"],

  content: {
    build: {
      markdown: {
        toc: {
          searchDepth: 1,
        },
      },
    },
    experimental: {
      sqliteConnector: "native",
    },
  },

  ui: {
    eslint: {
      ignore: ["^stars$", "^star-layer$", "^star$"],
      rules: {
        "no-unknown-classes": "error",
        "no-conflicting-classes": "error",
        "no-palette-colors": "error",
      },
    },
  },

  experimental: {
    asyncContext: true,
  },

  compatibilityDate: "2026-06-30",

  eslint: {
    config: {
      stylistic: {
        commaDangle: "never",
        braceStyle: "1tbs",
      },
    },
  },

  llms: {
    domain: "https://public-mock-apis.netlify.app",
    title: "Public Mock APIs",
    description:
      "Static REST APIs for users, cars, products, invoices, and transactions.",
    full: {
      title: "Public Mock APIs - Full Documentation",
      description: "This is the full documentation for the Public Mock APIs.",
    },
    sections: [
      {
        title: "Getting Started",
        contentCollection: "docs",
        contentFilters: [
          { field: "path", operator: "LIKE", value: "/getting-started%" },
        ],
      },
      {
        title: "Endpoints",
        contentCollection: "docs",
        contentFilters: [
          { field: "path", operator: "LIKE", value: "/endpoints%" },
        ],
      },
    ],
  },
  ogImage: {
    zeroRuntime: true,
  },

  prerender: {
    routes: ["/"],
    crawlLinks: true,
  },
});
