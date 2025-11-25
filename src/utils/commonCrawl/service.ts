import { getTopNCrawls } from "./sources";
import { fetchCDXIndex } from "./cdx";
import { chunkArray } from "./helpers";
import { TOP_N_CRAWLS, PARALLEL_CRAWLS } from "./config";
import type { CDXRecord } from "./types";

export interface CrawlResult {
  crawlId: string;
  records: CDXRecord[];
  error?: string;
}

export async function fetchIndexesFromMultipleCrawls(
  url: string,
  options: {
    topN?: number;
    parallelCrawls?: number;
    matchType?: "exact" | "prefix" | "host" | "domain";
    limit?: number;
    filter?: string;
  } = {}
): Promise<CrawlResult[]> {
  const {
    topN = TOP_N_CRAWLS,
    parallelCrawls = PARALLEL_CRAWLS,
    matchType = "exact",
    limit = 100,
    filter,
  } = options;

  console.log(`\n=== Fetching top ${topN} crawls ===`);
  const crawlIds = await getTopNCrawls(topN);

  // Split crawl IDs into chunks for parallel processing
  const crawlChunks = chunkArray(crawlIds, parallelCrawls);
  const allResults: CrawlResult[] = [];

  console.log(`\nProcessing ${crawlIds.length} crawls in batches of ${parallelCrawls}`);

  // Process each chunk in parallel
  for (let i = 0; i < crawlChunks.length; i++) {
    const chunk = crawlChunks[i]!;
    console.log(`\n=== Processing batch ${i + 1}/${crawlChunks.length} (${chunk.length} crawls in parallel) ===`);

    const batchResults = await Promise.all(
      chunk.map(async (crawlId): Promise<CrawlResult> => {
        try {
          const records = await fetchCDXIndex(url, crawlId, {
            matchType,
            limit,
            filter,
          });

          return { crawlId, records };
        } catch (error) {
          console.error(`Failed to fetch index from ${crawlId}:`, error);
          return {
            crawlId,
            records: [],
            error: error instanceof Error ? error.message : String(error),
          };
        }
      })
    );

    allResults.push(...batchResults);
  }

  return allResults;
}
