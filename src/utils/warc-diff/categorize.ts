export interface ContentChange {
  description: string;
  lineNumber?: number;
  diffSnippet: string;
}

export function categorizeChanges(unifiedDiff: string): ContentChange[] {
  const contentChanges: ContentChange[] = [];
  const hunks = parseUnifiedDiff(unifiedDiff);

  for (const chunk of hunks) {
    if (isContentChange(chunk)) {
      contentChanges.push({
        description: generateChangeDescription(chunk),
        lineNumber: chunk.lineNumber,
        diffSnippet: chunk.content,
      });
    }
  }

  return contentChanges;
}

interface DiffChunk {
  lineNumber: number;
  additions: string[];
  deletions: string[];
  context: string[];
  content: string;
}

function parseUnifiedDiff(diff: string): DiffChunk[] {
  const lines = diff.split('\n');
  const hunks: DiffChunk[] = [];
  let currentChunk: DiffChunk | null = null;
  let currentLineNumber = 0;

  for (const line of lines) {
    // Chunk header: @@ -1,5 +1,6 @@
    if (line.startsWith('@@')) {
      if (currentChunk) {
        hunks.push(currentChunk);
      }

      const match = line.match(/@@ -(\d+),?\d* \+(\d+),?\d* @@/);
      currentLineNumber = match && match[2] ? parseInt(match[2], 10) : 0;

      currentChunk = {
        lineNumber: currentLineNumber,
        additions: [],
        deletions: [],
        context: [],
        content: line + '\n',
      };
    } else if (currentChunk) {
      currentChunk.content += line + '\n';

      if (line.startsWith('+') && !line.startsWith('+++')) {
        currentChunk.additions.push(line.substring(1));
      } else if (line.startsWith('-') && !line.startsWith('---')) {
        currentChunk.deletions.push(line.substring(1));
      } else if (line.startsWith(' ')) {
        currentChunk.context.push(line.substring(1));
      }
    }
  }

  if (currentChunk) {
    hunks.push(currentChunk);
  }

  return hunks;
}

let i = 0

function isContentChange(chunk: DiffChunk): boolean {
  if (i < 5) {
    i=+1
  }
  const hasTextChanges =
    chunk.additions.some((line) => {
      const trimmed = line.trim();
      return trimmed && !trimmed.startsWith('<');
    }) ||
    chunk.deletions.some((line) => {
      const trimmed = line.trim();
      return trimmed && !trimmed.startsWith('<');
    });

  return hasTextChanges;
}

function generateChangeDescription(chunk: DiffChunk): string {
  const additions = chunk.additions.length;
  const deletions = chunk.deletions.length;

  if (additions > 0 && deletions === 0) {
    return `Added text (${additions} line${additions > 1 ? 's' : ''})`;
  } else if (deletions > 0 && additions === 0) {
    return `Removed text (${deletions} line${deletions > 1 ? 's' : ''})`;
  } else {
    return `Changed text (${additions}+/${deletions}-)`;
  }
}

export function formatContentSummary(changes: ContentChange[]): string {
  if (changes.length === 0) {
    return 'No content changes detected';
  }

  const grouped: Record<string, number> = {};
  for (const change of changes) {
    grouped[change.description] = (grouped[change.description] || 0) + 1;
  }

  const lines = [`Content Changes (${changes.length}):`];
  for (const [description, count] of Object.entries(grouped)) {
    if (count === 1) {
      lines.push(`  • ${description}`);
    } else {
      lines.push(`  • ${description} (×${count})`);
    }
  }

  return lines.join('\n');
}
