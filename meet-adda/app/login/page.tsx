"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    try {
      setMessage("Checking...");

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      if (data.user) {
        localStorage.setItem("userEmail", data.user.email || "");
        router.push("/explore");
      }
    } catch (err: any) {
      console.error(err);
      setMessage("Login failed. Check Supabase config.");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "80px auto", padding: "20px" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Login</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", padding: "12px", marginBottom: "15px", border: "1px solid #ccc" }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: "12px", marginBottom: "15px", border: "1px solid #ccc" }}
      />

      <button
        onClick={handleLogin}
        style={{ width: "100%", padding: "12px", background: "green", color: "white" }}
      >
        Login
      </button>

      <p style={{ marginTop: "15px", color: "red" }}>{message}</p>
    </div>
  );
}