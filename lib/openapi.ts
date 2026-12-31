import { createOpenAPI } from "fumadocs-openapi/server";

export const openapi = createOpenAPI({
  input: {
    sniff: "./openapi/sniff.json",
  },
});
