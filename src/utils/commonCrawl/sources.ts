import { LAMBDA_ENDPOINT, BEARER_TOKEN, TIMEOUT, TOP_N_CRAWLS } from "./config";
import type { SourcesResponse } from "./types";
import { sortCrawlIdsByDate } from "./helpers";

// TODO: needs to be cached
export async function fetchAllSources(): Promise<string[]> {
  const sourcesUrl = `${LAMBDA_ENDPOINT}/all/list_sources`;

  const headers: HeadersInit = {};
  if (BEARER_TOKEN) {
    headers["Authorization"] = `Bearer ${BEARER_TOKEN}`;
  }

  const response = await fetch(sourcesUrl, { headers, signal: AbortSignal.timeout(TIMEOUT) });

  if (!response.ok) {
    throw new Error(`Sources fetch failed: ${response.status} ${response.statusText}`);
  }

  const data = await response.json() as SourcesResponse;

  const crawlIds = Object.keys(data.sources)
    .map(key => key.split('/')[0])
    .filter((id): id is string => id !== undefined);

  return crawlIds;
}

export async function getTopNCrawls(n: number = TOP_N_CRAWLS): Promise<string[]> {
  const allSources = await fetchAllSources();
  const sorted = sortCrawlIdsByDate(allSources);
  const topN = sorted.slice(0, n);

  return topN;
}
