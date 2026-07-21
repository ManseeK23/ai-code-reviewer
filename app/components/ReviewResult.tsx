"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

interface ReviewResponse {
  review: string;
  mode: string;
  tokensUsed: number;
}

interface Props {
  result: ReviewResponse;
}

export default function ReviewResult({ result }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(result.review);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mt-8 border border-gray-700 rounded-xl overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3
                      bg-gray-900 border-b border-gray-700">
        <div className="text-sm font-medium text-white">
          {result.mode} — Results
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-500">
            {result.tokensUsed} tokens used
          </span>
          <button
            onClick={handleCopy}
            className="text-xs px-3 py-1.5 bg-gray-800 hover:bg-gray-700
                       text-gray-300 rounded-md transition-colors"
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>
      </div>

      {/* Markdown Result */}
      <div className="p-6 bg-gray-950">
        <div className="prose prose-invert prose-sm max-w-none
                        prose-headings:text-white prose-headings:font-semibold
                        prose-h1:text-xl prose-h2:text-lg prose-h3:text-base
                        prose-p:text-gray-300 prose-p:leading-relaxed
                        prose-strong:text-white prose-strong:font-semibold
                        prose-code:text-blue-400 prose-code:bg-gray-800
                        prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
                        prose-code:text-xs prose-code:font-mono
                        prose-pre:bg-gray-900 prose-pre:border prose-pre:border-gray-700
                        prose-pre:rounded-lg prose-pre:p-4
                        prose-ul:text-gray-300 prose-ol:text-gray-300
                        prose-li:my-1
                        prose-blockquote:border-blue-500 prose-blockquote:text-gray-400">
          <ReactMarkdown>{result.review}</ReactMarkdown>
        </div>
      </div>

    </div>
  );
}