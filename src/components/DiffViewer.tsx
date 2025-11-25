import { useMemo } from "react";
import { Diff, Hunk, parseDiff } from "react-diff-view";

interface DiffViewerProps {
  diffText: string;
}

const styles = {
  pre: {
    margin: 0,
    color: '#fbf0df',
    fontFamily: 'monospace',
    fontSize: '0.85rem',
    lineHeight: 1.5,
    whiteSpace: 'pre-wrap' as const,
    wordWrap: 'break-word' as const,
    tabSize: 2,
  },
};

export function DiffViewer({ diffText }: DiffViewerProps) {
  const files = useMemo(() => {
    try {
      return parseDiff(diffText);
    } catch (error) {
      console.error("Error parsing diff:", error);
      return [];
    }
  }, [diffText]);

  if (!files || files.length === 0) {
    return <pre style={styles.pre}>{diffText}</pre>;
  }

  return (
    <div>
      {files.map((file, index) => (
        <Diff key={index} viewType="split" diffType={file.type} hunks={file.hunks}>
          {(hunks) =>
            hunks.map((hunk) => <Hunk key={hunk.content} hunk={hunk} />)
          }
        </Diff>
      ))}
    </div>
  );
}
