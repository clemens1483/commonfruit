import { serve } from "bun";
import index from "./index.html";
import * as diffAPI from "./api/diff";

const server = serve({
  port: 3333,
  routes: {
    "/": index,
    "/api/crawl/diff": diffAPI,
  },

  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
