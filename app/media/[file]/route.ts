import { db } from "@/lib/db";

// Serves images uploaded in /admin. URLs look like /media/<id>.webp and never change,
// so browsers and CDNs may cache them for a year.
export async function GET(_request: Request, { params }: RouteContext<"/media/[file]">) {
  const { file } = await params;
  const id = file.replace(/\.[a-z0-9]+$/i, "");
  if (!/^[a-z0-9]{10,40}$/i.test(id)) return new Response("Not found", { status: 404 });

  const media = await db.media.findUnique({ where: { id }, select: { data: true, mimeType: true } });
  if (!media) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(media.data), {
    headers: {
      "Content-Type": media.mimeType,
      "Content-Length": String(media.data.byteLength),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
