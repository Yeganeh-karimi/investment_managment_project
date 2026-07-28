import { defineConfig } from "orval";
import { config } from "dotenv";

config();

const apiSpecUrl = process.env.API_SPEC_URL;

if (!apiSpecUrl) {
  throw new Error(
    "API_SPEC_URL is not defined in .env. " +
      "Set it to your OpenAPI spec URL or local path.",
  );
}

const mutator = {
  path: "./lib/api/orval/axios-instance.ts",
  name: "customMutator",
};

const outputBase = {
  client: "react-query" as const,
  mode: "tags-split" as const,
  mock: false,
  prettier: true,
  override: {
    mutator,
    query: {
      useQuery: true,
      useSuspenseQuery: false,
      useInfinite: false,
      useInfiniteQueryParam: "page",
    },
  },
};

export default defineConfig({
  admin: {
    input: { target: apiSpecUrl },
    output: {
      ...outputBase,
      target: "./lib/api/generated/admin",
      schemas: "./lib/api/generated/admin/models",
      client: "react-query",
    },
    hooks: {
      afterAllFilesWrite: "pnpm exec prettier --write --ignore-unknown",
    },
  },
  investment: {
    input: { target: apiSpecUrl },
    output: {
      ...outputBase,
      target: "./lib/api/generated/investment",
      schemas: "./lib/api/generated/investment/models",
      client: "react-query",
    },
    hooks: {
      afterAllFilesWrite: "pnpm exec prettier --write --ignore-unknown",
    },
  },
  owner: {
    input: { target: apiSpecUrl },
    output: {
      ...outputBase,
      target: "./lib/api/generated/owner",
      schemas: "./lib/api/generated/owner/models",
      client: "react-query",
    },
    hooks: {
      afterAllFilesWrite: "pnpm exec prettier --write --ignore-unknown",
    },
  },
  auth: {
    input: { target: apiSpecUrl },
    output: {
      ...outputBase,
      target: "./lib/api/generated/auth",
      schemas: "./lib/api/generated/auth/models",
      client: "react-query",
    },
    hooks: {
      afterAllFilesWrite: "pnpm exec prettier --write --ignore-unknown",
    },
  },
});
