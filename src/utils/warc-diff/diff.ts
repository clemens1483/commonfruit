import * as Diff from 'diff';

export interface DiffResult {
  diff: string;
  hasChanges: boolean;
  metadata: {
    additions: number;
    deletions: number;
    totalChanges: number;
  };
}

const OPTIONS = {
  context: 2,
  ignoreWhitespace: false,
  ignoreCase: false,
};

export function createDiff(
  html1: string,
  html2: string,
  label1: string,
  label2: string,
): DiffResult {
  const patch = Diff.createPatch(
    'snapshot.html',
    html1,
    html2,
    label1,
    label2,
    {
      context: OPTIONS.context,
      ignoreWhitespace: OPTIONS.ignoreWhitespace,
    }
  );

  const stats = calculateDiffStats(patch);

  return {
    diff: patch,
    hasChanges: stats.totalChanges > 0,
    metadata: stats,
  };
}

function calculateDiffStats(patch: string): {
  additions: number;
  deletions: number;
  totalChanges: number;
} {
  const lines = patch.split('\n');
  let additions = 0;
  let deletions = 0;

  for (const line of lines) {
    if (line.startsWith('+') && !line.startsWith('+++')) {
      additions++;
    } else if (line.startsWith('-') && !line.startsWith('---')) {
      deletions++;
    }
  }

  return {
    additions,
    deletions,
    totalChanges: additions + deletions,
  };
}

export function generateDiffSummary(diffResult: DiffResult): string {
  const { additions, deletions, totalChanges } = diffResult.metadata;

  if (totalChanges === 0) {
    return 'No changes';
  }

  const lines = [
    `Total changes: ${totalChanges} lines`,
    `  Additions: ${additions} lines (+)`,
    `  Deletions: ${deletions} lines (-)`,
  ];

  return lines.join('\n');
}
