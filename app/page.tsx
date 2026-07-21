// import CodeReviewer from "./components/CodeReviewer";

// export default function Home() {
//   return (
//     <main className="min-h-screen bg-gray-950 text-white">
//       <CodeReviewer />
//     </main>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import CodeReviewer from "@/app/components/CodeReviewer";
import LoginPage from "@/app/components/LoginPage";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Check if already logged in this session
    const auth = sessionStorage.getItem("auth");
    if (auth === "true") setIsLoggedIn(true);
    setChecking(false);
  }, []);

  // Avoid flash of login page if already authed
  if (checking) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-gray-600 text-sm">Loading...</div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <CodeReviewer />
    </main>
  );
}