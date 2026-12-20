import { onRequestPost, type Env } from "../functions/api/contact";

/*
  Worker entry for Cloudflare Workers deploys (wrangler.jsonc).
  Pages are static assets; only /api/* requests reach this code (see run_worker_first).
*/

type WorkerEnv = Env & { ASSETS: { fetch: (request: Request) => Promise<Response> } };

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/contact") {
      if (request.method === "POST") return onRequestPost({ request, env });
      return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
    }

    return env.ASSETS.fetch(request);
  },
};
