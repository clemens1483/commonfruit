import "./index.css";
import "react-diff-view/style/index.css";
import { useState } from "react";
import { URLForm } from "./components/URLForm";
import { ErrorMessage } from "./components/ErrorMessage";
import { SnapshotCard } from "./components/SnapshotCard";
import { SingleSnapshotInfo } from "./components/SingleSnapshotInfo";
import { DiffSection } from "./components/DiffSection";

interface SnapshotInfo {
  timestamp: string;
  crawlId: string;
  snapshotTimestamp?: string;
}

interface DiffResult {
  snapshotCount: number;
  snapshot1: SnapshotInfo;
  snapshot2?: SnapshotInfo;
  diff?: string;
  summary?: string;
  content?: string;
  report?: string;
}

const styles = {
  app: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '2rem',
    textAlign: 'center' as const,
    position: 'relative' as const,
    zIndex: 1,
  },
  results: {
    textAlign: 'left' as const,
    maxWidth: '1000px',
    margin: '2rem auto',
  },
  resultsTitle: {
    color: '#fbf0df',
    borderBottom: '2px solid #fbf0df',
    paddingBottom: '0.5rem',
    marginBottom: '1.5rem',
  },
  snapshotsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
};

export function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [diffResult, setDiffResult] = useState<DiffResult | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const url = formData.get("url") as string;

    setLoading(true);
    setError(null);
    setDiffResult(null);

    try {
      const response = await fetch("/api/crawl/diff", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setDiffResult(data);
    } catch (err) {
      console.error("Error fetching diff:", err);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.app}>
      <h1>CommonFruit 🍐 🍋‍🟩</h1>

      <URLForm onSubmit={handleSubmit} loading={loading} />

      {error && <ErrorMessage error={error} />}

      {!loading && diffResult && (
        <div style={styles.results}>
          <h2 style={styles.resultsTitle}>Snapshot Comparison</h2>

          <div style={styles.snapshotsGrid}>
            <SnapshotCard
              title="Snapshot 1 (Most Recent)"
              crawlId={diffResult.snapshot1.crawlId}
              timestamp={diffResult.snapshot1.timestamp}
            />

            {diffResult.snapshot2 && (
              <SnapshotCard
                title="Snapshot 2 (Previous)"
                crawlId={diffResult.snapshot2.crawlId}
                timestamp={diffResult.snapshot2.timestamp}
              />
            )}
          </div>

          {diffResult.snapshotCount === 1 && <SingleSnapshotInfo />}

          {diffResult.snapshotCount === 2 && diffResult.diff && (
            <DiffSection
              diff={diffResult.diff}
              summary={diffResult.summary}
              report={diffResult.report}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default App;
