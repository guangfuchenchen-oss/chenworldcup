import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(_request: VercelRequest, response: VercelResponse) {
  const upstreamUrl = process.env.WORLD_CUP_API_URL;
  const upstreamToken = process.env.WORLD_CUP_API_TOKEN;

  if (!upstreamUrl) {
    response.status(204).end();
    return;
  }

  try {
    const upstreamResponse = await fetch(upstreamUrl, {
      headers: upstreamToken ? { Authorization: `Bearer ${upstreamToken}` } : undefined
    });

    if (!upstreamResponse.ok) {
      response.status(upstreamResponse.status).json({
        error: "Upstream tournament feed failed"
      });
      return;
    }

    const payload = await upstreamResponse.json();
    response.status(200).json(payload);
  } catch {
    response.status(502).json({
      error: "Unable to load upstream tournament feed"
    });
  }
}
