import { DiffViewer } from "./DiffViewer";

interface DiffSectionProps {
  diff: string;
  summary?: string;
  report?: string;
}

const styles = {
  section: {
    marginTop: '2rem',
  } as const,
  summaryContainer: {
    background: '#1a1a1a',
    border: '2px solid #61dafb',
    borderRadius: '12px',
    padding: '1.5rem',
    marginBottom: '1.5rem',
  } as const,
  summaryTitle: {
    color: '#61dafb',
    marginTop: 0,
    marginBottom: '1rem',
  } as const,
  summaryPre: {
    margin: 0,
    color: '#fbf0df',
    fontFamily: 'monospace',
    whiteSpace: 'pre-wrap' as const,
    wordWrap: 'break-word' as const,
    fontSize: '0.9rem',
    lineHeight: 1.6,
  } as const,
  reportContainer: {
    background: '#1a1a1a',
    border: '2px solid #499971',
    borderRadius: '12px',
    padding: '1.5rem',
    marginBottom: '1.5rem',
  } as const,
  reportTitle: {
    color: '#499971',
    marginTop: 0,
    marginBottom: '1rem',
  } as const,
  reportText: {
    color: '#fbf0df',
  } as const,
  diffContainer: {
    background: '#1a1a1a',
    border: '2px solid #fbf0df',
    borderRadius: '12px',
    padding: '1.5rem',
    maxHeight: '70vh',
    overflowY: 'auto' as const,
  } as const,
  diffTitle: {
    color: '#f3d5a3',
    marginTop: 0,
    marginBottom: '1rem',
    position: 'sticky' as const,
    top: '-1.5rem',
    background: '#1a1a1a',
    padding: '0.5rem 0',
    zIndex: 10,
  } as const,
};

export function DiffSection({ diff, summary, report }: DiffSectionProps) {
  return (
    <div style={styles.section}>
      {summary && (
        <div style={styles.summaryContainer}>
          <h3 style={styles.summaryTitle}>Summary</h3>
          <pre style={styles.summaryPre}>{summary}</pre>
        </div>
      )}

      {report && (
        <div style={styles.reportContainer}>
          <h3 style={styles.reportTitle}>AI Report</h3>
          <p style={styles.reportText}>{report}</p>
        </div>
      )}

      <div style={styles.diffContainer}>
        <h3 style={styles.diffTitle}>HTML Diff</h3>
        <DiffViewer diffText={diff} />
      </div>
    </div>
  );
}
