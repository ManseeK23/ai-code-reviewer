"use client";

import { useState } from "react";
import ModeSelector from "./ModeSelector";
import ReviewResult from "./ReviewResult";

type ReviewMode = "quick" | "deep" | "security";

interface ReviewResponse {
  review: string;
  mode: string;
  tokensUsed: number;
}

export default function CodeReviewer() {
  const [code, setCode] = useState("");
  const [mode, setMode] = useState<ReviewMode>("quick");
  const [result, setResult] = useState<ReviewResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleReview() {
    if (!code.trim()) {
      setError("Please paste some code first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, mode }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setResult(data);
    } catch (err) {
      setError("Failed to connect. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Header */}
      {/* Header */}
      <div className="mb-10 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            AI Code Reviewer
          </h1>
          <p className="text-gray-400">
            Paste your code, pick a review mode, and get instant AI feedback.
          </p>
        </div>
        <button
          onClick={() => {
            sessionStorage.removeItem("auth");
            window.location.reload();
          }}
          className="text-xs px-3 py-1.5 border border-gray-700 text-gray-400
               hover:text-white hover:border-gray-500 rounded-md transition-colors"
        >
          Logout
        </button>
      </div>

      {/* Mode Selector */}
      <ModeSelector selected={mode} onChange={setMode} />

      {/* Code Input */}
      <div className="mt-6">
        <label className="block text-sm text-gray-400 mb-2">
          Paste your code
        </label>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="// paste any code here — JavaScript, Python, SQL, anything..."
          className="w-full h-64 bg-gray-900 text-gray-100 font-mono text-sm
                     border border-gray-700 rounded-xl p-4 resize-none
                     focus:outline-none focus:border-blue-500 
                     placeholder:text-gray-600"
        />
        <div className="text-xs text-gray-600 mt-2 text-right">
          {code.length} characters · {code.split("\n").length} lines
        </div>
      </div>

      {/* Error */}
      {error && (
        <div
          className="mt-4 px-4 py-3 bg-red-950 border border-red-800 
                        text-red-400 rounded-lg text-sm"
        >
          {error}
        </div>
      )}

      {/* Submit Button */}
      <button
        onClick={handleReview}
        disabled={loading}
        className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-500 
                   disabled:bg-gray-700 disabled:cursor-not-allowed
                   text-white font-medium rounded-xl transition-colors"
      >
        {loading ? "Reviewing..." : "Review Code →"}
      </button>

      {/* Result */}
      {result && <ReviewResult result={result} />}
    </div>
  );
}
