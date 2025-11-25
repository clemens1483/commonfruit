interface URLFormProps {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  loading: boolean;
}

const styles = {
  form: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.5rem',
    maxWidth: '600px',
    margin: '2rem auto',
  },
  input: {
    fontSize: '1.5rem',
    padding: '1rem 1.5rem',
    border: '2px solid #fbf0df',
    borderRadius: '12px',
    background: '#1a1a1a',
    color: '#fbf0df',
    fontFamily: 'inherit',
    transition: 'border-color 0.3s',
  } as const,
  inputFocus: {
    outline: 'none',
    borderColor: '#f3d5a3',
    color: '#fff',
  } as const,
  button: {
    fontSize: '1.5rem',
    padding: '1rem 2rem',
    background: '#fbf0df',
    color: '#1a1a1a',
    border: 'none',
    borderRadius: '12px',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: 'inherit',
  } as const,
};

export function URLForm({ onSubmit, loading }: URLFormProps) {
  return (
    <form onSubmit={onSubmit} style={styles.form}>
      <input
        type="url"
        name="url"
        placeholder="https://example.com"
        required
        disabled={loading}
        style={{
          ...styles.input,
          opacity: loading ? 0.5 : 1,
          cursor: loading ? 'not-allowed' : 'text',
        }}
      />
      <button
        type="submit"
        disabled={loading}
        style={{
          ...styles.button,
          opacity: loading ? 0.5 : 1,
          cursor: loading ? 'not-allowed' : 'pointer',
        }}
        onMouseEnter={(e) => {
          if (!loading) {
            e.currentTarget.style.background = '#f3d5a3';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '#fbf0df';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        {loading ? "Loading..." : "Go!"}
      </button>
    </form>
  );
}
