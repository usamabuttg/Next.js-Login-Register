"use client"

import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");
      await axios.post("/api/users/login", {
        email: user.email.trim().toLowerCase(),
        password: user.password,
      });
      router.push("/profile");
    } catch (loginError) {
      const message = axios.isAxiosError(loginError)
        ? loginError.response?.data?.error || loginError.message
        : "Unable to log in";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={onLogin}
      className="flex flex-col items-center justify-center min-h-screen py-2"
    >
      <h1>Login</h1>
      <hr />
      {error && <p className="mb-4 text-red-500">{error}</p>}
       <label htmlFor="email">Email</label>
      <input
        className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
        id="email"
        type="email"
        required
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        placeholder="email"
      />
      <label htmlFor="password">password</label>
      <input
        className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
        id="password"
        type="password"
        required
        value={user.password}
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        placeholder="password"
      />
      <button
       type="submit"
       disabled={loading || !user.email || !user.password}
       className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600">Login here</button>
       <Link href="/signup">Visit Signup page</Link>
    </form>
    
  );
}