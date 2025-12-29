import { savePaste } from "../../../lib/store";


export async function POST(req) {
  const body = await req.json();
  const { content } = body;

  if (!content || typeof content !== "string") {
    return Response.json(
      { error: "Content is required" },
      { status: 400 }
    );
  }

  const id = crypto.randomUUID();
  savePaste(id, content);

  return Response.json({
    id,
    url: `${process.env.BASE_URL}/p/${id}`
  });
}
