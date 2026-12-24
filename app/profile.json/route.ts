import { getPublicProfile } from "../../lib/profile";

// Built once per deployment, so it always matches the published pages.
export const dynamic = "force-static";

export function GET() {
  return new Response(JSON.stringify(getPublicProfile(), null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" },
  });
}
