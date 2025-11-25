import { LAMBDA_ENDPOINT, BEARER_TOKEN, TIMEOUT } from "./config";
import type { CDXRecord, FetchCDXOptions } from "./types";

export async function fetchCDXIndex(
  url: string,
  crawlId: string,
  options: FetchCDXOptions = {}
): Promise<CDXRecord[]> {
  const { matchType = "exact", limit = 100, filter } = options;

  const params = new URLSearchParams({
    url,
    output: "json",
    matchType,
    limit: limit.toString(),
  });

  if (filter) {
    params.append("filter", filter);
  }

  const indexUrl = `${LAMBDA_ENDPOINT}/${crawlId}/index?${params}`;

  const headers: HeadersInit = {};
  if (BEARER_TOKEN) {
    headers["Authorization"] = `Bearer ${BEARER_TOKEN}`;
  }

  const response = await fetch(indexUrl, { headers, signal: AbortSignal.timeout(TIMEOUT) });

  if (!response.ok) {
    throw new Error(`CDX fetch failed: ${response.status} ${response.statusText}`);
  }

  const text = await response.text();

  const records = text
    .trim()
    .split("\n")
    .filter(line => line.trim())
    .map(line => JSON.parse(line) as CDXRecord);

  return records;
}
