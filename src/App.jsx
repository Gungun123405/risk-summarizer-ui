import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";
const MAX_CHARS = 20000;
const UNCERTAIN = "Uncertain / Out-of-domain";

function App() {
  const [articleText, setArticleText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: articleText }),
      });

      if (!response.ok) {
        if (response.status === 422) {
          setError(
            `Please paste some article text (up to ${MAX_CHARS.toLocaleString()} characters).`
          );
        } else {
          setError("The summarization service is unavailable. Please try again.");
        }
        return;
      }

      const data = await response.json();
      setResult(data);
    } catch {
      setError("Can't reach the server. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const hasConfidence = result && typeof result.confidence === "number";

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Client Risk Summarizer</h1>

      <textarea
        aria-label="Article text"
        value={articleText}
        onChange={(e) => setArticleText(e.target.value)}
        placeholder="Paste a news article here..."
        rows={10}
        maxLength={MAX_CHARS}
        style={{ width: "100%", padding: "10px", boxSizing: "border-box" }}
      />
      <div style={{ fontSize: "12px", color: "#666", textAlign: "right" }}>
        {articleText.length.toLocaleString()} / {MAX_CHARS.toLocaleString()}
      </div>

      <button
        onClick={handleAnalyze}
        disabled={loading || !articleText.trim()}
        style={{ marginTop: "10px", padding: "10px 20px" }}
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {error && (
        <p role="alert" style={{ color: "red" }}>
          {error}
        </p>
      )}

      {result && (
        <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "15px" }}>
          <h3>Category: {result.category}</h3>
          {hasConfidence && (
            <p style={{ margin: "0 0 10px" }}>
              Confidence: {Math.round(result.confidence * 100)}%
            </p>
          )}
          {result.category === UNCERTAIN && (
            <p style={{ color: "#8a6d00" }}>
              The classifier isn't confident that this is a business, politics, sport, tech,
              or entertainment article, so the summary uses a neutral template.
            </p>
          )}

          <h4>Summary</h4>
          <p style={{ whiteSpace: "pre-wrap" }}>{result.summary}</p>

          <h4>Extracted Entities</h4>
          {Object.entries(result.entities ?? {}).map(([label, values]) => (
            <p key={label}>
              <strong>{label}:</strong>{" "}
              {values.length > 0 ? values.join(", ") : "None found"}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;