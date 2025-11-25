import { extractWARCContent, type WARCSnapshot } from './extract';
import { normalizeHTML } from './normalize';
import { formatHTML } from './format';
import { createDiff, generateDiffSummary, type DiffResult } from './diff';
import { categorizeChanges, formatContentSummary, type ContentChange } from './categorize';

export interface WARCComparisonResult {
  snapshot1: WARCSnapshot;
  snapshot2: WARCSnapshot;
  diffResult: DiffResult;
  contentChanges: ContentChange[];
  formattedDiff: string;
  summary: string;
  contentSummary: string;
}

export async function compareWARCContent(
  warcContent1: string,
  warcContent2: string,
): Promise<WARCComparisonResult> {
  const snapshot1 = extractWARCContent(warcContent1);
  const snapshot2 = extractWARCContent(warcContent2);

  let html1 = snapshot1.html;
  let html2 = snapshot2.html;

  html1 = normalizeHTML(html1);
  html2 = normalizeHTML(html2);

  html1 = await formatHTML(html1);
  html2 = await formatHTML(html2);

  const label1 = snapshot1.timestamp.toISOString();
  const label2 = snapshot2.timestamp.toISOString();
  const diffResult = createDiff(html1, html2, label1, label2);

  const contentChanges = categorizeChanges(diffResult.diff);
  const contentSummary = formatContentSummary(contentChanges);

  const formattedDiff = diffResult.diff;

  const summary = generateDiffSummary(diffResult);

  return {
    snapshot1,
    snapshot2,
    diffResult,
    contentChanges,
    formattedDiff,
    summary,
    contentSummary,
  };
}
