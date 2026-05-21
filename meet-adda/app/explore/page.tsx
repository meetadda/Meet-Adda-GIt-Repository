"use client";

import { useEffect, useState } from "react";

export default function ExplorePage() {
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    if (email) setUserEmail(email);
  }, []);

  return (
    <div>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "20px",
          borderBottom: "1px solid #ddd",
        }}
      >
        <h1 style={{ fontSize: "28px" }}>Meet Adda</h1>
        <div>{userEmail}</div>
      </header>

      <main style={{ padding: "40px" }}>
        <h2 style={{ fontSize: "30px", marginBottom: "20px" }}>
          Discover travel companions across India 🌍
        </h2>

        <p>
          Meet Adda  Abhi helps solo travelers, backpackers, and groups connect,
          share plans, and find travel buddies for upcoming trips.
        </p>

        <ul style={{ marginTop: "20px", lineHeight: "2" }}>
          <li>✈ Find trip companions</li>
          <li>📍 Share destinations</li>
          <li>💬 Real-time chat</li>
          <li>🧳 Join travel groups</li>
        </ul>
      </main>
    </div>
  );
}