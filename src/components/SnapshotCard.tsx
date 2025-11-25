interface SnapshotCardProps {
  title: string;
  crawlId: string;
  timestamp: string;
}

const styles = {
  card: {
    background: '#1a1a1a',
    border: '2px solid #fbf0df',
    borderRadius: '12px',
    padding: '1.5rem',
  } as const,
  title: {
    color: '#f3d5a3',
    marginTop: 0,
    marginBottom: '1rem',
  } as const,
  text: {
    color: '#fbf0df',
    margin: '0.5rem 0',
    fontSize: '0.95rem',
  } as const,
  strong: {
    color: '#f3d5a3',
  } as const,
};

export function SnapshotCard({ title, crawlId, timestamp }: SnapshotCardProps) {
  const formatTimestamp = (ts: string) => {
    const year = ts.substring(0, 4);
    const month = ts.substring(4, 6);
    const day = ts.substring(6, 8);
    const hour = ts.substring(8, 10);
    const minute = ts.substring(10, 12);
    const second = ts.substring(12, 14);
    return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.text}>
        <strong style={styles.strong}>Crawl ID:</strong> {crawlId}
      </p>
      <p style={styles.text}>
        <strong style={styles.strong}>Timestamp:</strong> {formatTimestamp(timestamp)}
      </p>
    </div>
  );
}
