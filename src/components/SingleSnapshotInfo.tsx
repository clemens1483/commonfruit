const styles = {
  container: {
    background: '#2a2a2a',
    border: '2px solid rgba(251, 240, 223, 0.3)',
    borderRadius: '12px',
    padding: '1.5rem',
    marginBottom: '1.5rem',
  } as const,
  text: {
    color: 'rgba(251, 240, 223, 0.8)',
    margin: 0,
    fontStyle: 'italic' as const,
  } as const,
};

export function SingleSnapshotInfo() {
  return (
    <div style={styles.container}>
      <p style={styles.text}>
        Only one snapshot found for this URL. Need at least two snapshots to compare.
      </p>
    </div>
  );
}
