import { fetchIndexesFromMultipleCrawls } from "../utils/commonCrawl/service";
import { fetchContent } from "../utils/commonCrawl/content";
import { compareWARCContent } from "../utils/warc-diff/index";
import { generateReport } from "../utils/generateReport";

export const POST = async (req: Request) => {
  try {
    const body = await req.json();
    const { url } = body;

    if (!url) {
      return new Response(
        JSON.stringify({ error: "URL is required" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Get indexes for two snapshots; for poc purposes, fetch 10 and get first and last to increase likelihood of
    const results = await fetchIndexesFromMultipleCrawls(url, {
      matchType: "exact",
      limit: 10,
      filter: "status:200",
    });

    const allRecords = results.flatMap(result =>
      result.records.map(record => ({ ...record, crawlId: result.crawlId }))
    );

    allRecords.sort((a, b) => b.timestamp.localeCompare(a.timestamp));

    const recentRecords = [allRecords[0], allRecords[allRecords.length - 1]]

    const record1 = recentRecords[0];
    const record2 = recentRecords[1];

    if (!record1 || !record2) {
        return new Response(
        JSON.stringify({ error: "Not enough records found for this URL" }),
        {
          status: 404,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const [content1, content2] = await Promise.all([
      fetchContent(
        record1.filename,
        record1.offset,
        record1.length
      ),
      fetchContent(
        record2.filename,
        record2.offset,
        record2.length
      ),
    ]);

    const comparison = await compareWARCContent(content1, content2);

    const cleanedDiff = comparison.formattedDiff.replace(/\s+/g, ' ').trim();
    const report = await generateReport(cleanedDiff);

    return new Response(
      JSON.stringify({
        snapshotCount: 2,
        snapshot1: {
          timestamp: record1.timestamp,
          crawlId: record1.crawlId,
          snapshotTimestamp: comparison.snapshot1.timestamp.toISOString(),
        },
        snapshot2: {
          timestamp: record2.timestamp,
          crawlId: record2.crawlId,
          snapshotTimestamp: comparison.snapshot2.timestamp.toISOString(),
        },
        diff: comparison.formattedDiff,
        summary: comparison.summary,
        report: report,
      }),
      {
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error fetching crawl diff:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : String(error),
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
};
