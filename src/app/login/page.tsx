"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/auth/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json", // ✅ required
  },
  body: JSON.stringify({ email, password }),
});

    if (res.ok) {
  const data = await res.json();

  if (data.role === "buyer") {
    router.push("/dashboard/buyer");
  } else if (data.role === "seller") {
    router.push("/dashboard/seller");
  } else if (data.role === "admin") {
    router.push("/dashboard/admin");
  } else {
    setError("Unknown user role");
  }
} else {
  const data = await res.json();
  setError(data.error || "Login failed");
}

  };

  return (
    <div className="p-6 max-w-sm mx-auto">
      <h1 className="text-xl font-bold mb-4">Login</h1>
      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button className="bg-black text-white px-4 py-2 w-full">Login</button>
      </form>
    </div>
  );
}
