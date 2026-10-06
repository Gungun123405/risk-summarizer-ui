import { useState } from "react";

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
      const response = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: articleText }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Something went wrong. Check that the backend server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Client Risk Summarizer</h1>

      <textarea
        value={articleText}
        onChange={(e) => setArticleText(e.target.value)}
        placeholder="Paste a news article here..."
        rows={10}
        style={{ width: "100%", padding: "10px" }}
      />

      <button onClick={handleAnalyze} disabled={loading || !articleText} style={{ marginTop: "10px", padding: "10px 20px" }}>
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "15px" }}>
          <h3>Category: {result.category}</h3>

          <h4>Summary</h4>
          <p>{result.summary}</p>

          <h4>Extracted Entities</h4>
          {Object.entries(result.entities).map(([label, values]) => (
            <p key={label}>
              <strong>{label}:</strong> {values.length > 0 ? values.join(", ") : "None found"}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;