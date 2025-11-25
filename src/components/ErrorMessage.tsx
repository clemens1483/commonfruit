interface ErrorMessageProps {
  error: string;
}

const styles = {
  container: {
    background: '#ff4444',
    color: 'white',
    padding: '1rem 1.5rem',
    borderRadius: '12px',
    margin: '1rem auto',
    maxWidth: '600px',
    textAlign: 'left' as const,
  },
};

export function ErrorMessage({ error }: ErrorMessageProps) {
  return (
    <div style={styles.container}>
      <strong>Error:</strong> {error}
    </div>
  );
}
