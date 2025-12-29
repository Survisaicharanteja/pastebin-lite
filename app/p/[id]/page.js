import { getPaste } from "../../../lib/store";

export default async function PastePage({ params }) {
  // Await params if needed
  const resolvedParams = await params;
  const { id } = resolvedParams;

  const paste = getPaste(id);

  if (!paste) {
    return <h1>Paste Not Found</h1>;
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "monospace" }}>
      <h2>Paste ID: {id}</h2>
      <pre>{paste.content}</pre>
    </div>
  );
}
