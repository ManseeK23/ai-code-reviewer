"use client";

import { useState } from "react";

interface Props {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!username || !password) {
      setError("Please enter both fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed.");
        return;
      }

      // Save login state in sessionStorage
      // Lasts until browser tab is closed
      sessionStorage.setItem("auth", "true");
      onLogin();
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-white mb-2">
            AI Code Reviewer
          </h1>
          <p className="text-gray-500 text-sm">Sign in to continue</p>
        </div>

        {/* Card */}
        <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">

          <div className="mb-4">
            <label className="block text-sm text-gray-400 mb-2">
              Email
            </label>
            <input
              type="email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              placeholder="MK@mail.com"
              className="w-full bg-gray-800 border border-gray-700 text-white
                         rounded-lg px-4 py-2.5 text-sm focus:outline-none
                         focus:border-blue-500 placeholder:text-gray-600"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm text-gray-400 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              placeholder="••••••••"
              className="w-full bg-gray-800 border border-gray-700 text-white
                         rounded-lg px-4 py-2.5 text-sm focus:outline-none
                         focus:border-blue-500 placeholder:text-gray-600"
            />
          </div>

          {error && (
            <div className="mb-4 px-4 py-3 bg-red-950 border border-red-800
                            text-red-400 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-500
                       disabled:bg-gray-700 disabled:cursor-not-allowed
                       text-white font-medium rounded-lg transition-colors text-sm"
          >
            {loading ? "Signing in..." : "Sign in →"}
          </button>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          AI Code Reviewer — personal tool
        </p>

      </div>
    </div>
  );
}