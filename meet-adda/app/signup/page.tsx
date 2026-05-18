"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSignup = async () => {
    setMsg("Processing...");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    console.log("Signup response:", data, error);

    if (error) {
      setMsg(error.message);
      return;
    }

    if (data.user) {
      setMsg("Signup successful. Please check email.");
      router.push("/verify-email");
    } else {
      setMsg("No user returned from Supabase");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6">
      <h1 className="text-3xl font-bold mb-6">Signup</h1>

      <input
        className="border p-3 w-full mb-4 rounded"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="border p-3 w-full mb-4 rounded"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={handleSignup}
        className="bg-blue-600 text-white w-full py-3 rounded"
      >
        Sign Up
      </button>

      <p className="mt-4 text-red-500">{msg}</p>
    </div>
  );
}