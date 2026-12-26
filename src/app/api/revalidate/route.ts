import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Called by Laravel after each admin save:
 * POST /api/revalidate  { "secret": "...", "tags": ["services"], "paths": ["/fr/services"] }
 */
export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as
    | { secret?: string; tags?: string[]; paths?: string[] }
    | null;

  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || body?.secret !== secret) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  const tags = Array.isArray(body.tags) ? body.tags : [];
  const paths = Array.isArray(body.paths) ? body.paths : [];
  tags.forEach((tag) => revalidateTag(tag, { expire: 0 }));
  paths.forEach((path) => revalidatePath(path));

  return NextResponse.json({ revalidated: true, tags, paths });
}
