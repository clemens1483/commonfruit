import { COMMONCRAWL_BASE } from "./config";

export async function fetchContent(
  filename: string,
  offset: string,
  length: string
): Promise<string> {
  const contentUrl = `${COMMONCRAWL_BASE}/${filename}`;
  const byteRange = `bytes=${offset}-${parseInt(offset) + parseInt(length) - 1}`;

  const response = await fetch(contentUrl, {
    headers: {
      Range: byteRange,
    },
  });

  if (!response.ok) {
    throw new Error(`Content fetch failed: ${response.status} ${response.statusText}`);
  }

  const gzippedData = await response.arrayBuffer();
  const decompressed = Bun.gunzipSync(new Uint8Array(gzippedData));
  const warcRecord = new TextDecoder().decode(decompressed);

  return warcRecord;
}
