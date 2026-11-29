"use client"

import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useState, useEffect } from "react";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [user, setUser] = useState({
    email: "",
    password: "",
    username: "",
  });

  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [loading, setLoading] = useState(false);

  const onSignup = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");
      const response = await axios.post("/api/users/signup", {
        username: user.username.trim(),
        email: user.email.trim().toLowerCase(),
        password: user.password,
      });
      console.log("Signup success", response.data);
      router.push("/login");
    } catch (signupError) {
      const message = axios.isAxiosError(signupError)
        ? signupError.response?.data?.error || signupError.message
        : "Unable to create account";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      user.email.trim().length > 0 &&
      user.password.length >= 6 &&
      user.username.trim().length > 0
    ) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <form
      onSubmit={onSignup}
      className="flex flex-col items-center justify-center min-h-screen py-2"
    >
      <h1>{loading ? "Processing" : "Signup"}</h1>
      <hr />
      {error && <p className="mb-4 text-red-500">{error}</p>}
      <label htmlFor="username">username</label>
      <input
        className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 text-black"
        id="username"
        type="text"
        value={user.username}
        onChange={(e) => setUser({ ...user, username: e.target.value })}
        placeholder="username"
      />
      <label htmlFor="email">Email</label>
      <input
        className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 text-black"
        id="email"
        type="text"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        placeholder="email"
      />
      <label htmlFor="password">password</label>
      <input
        className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 text-black"
        id="password"
        type="password"
        value={user.password}
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        placeholder="password"
      />
      <button
        type="submit"
        disabled={buttonDisabled || loading}
        className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 text-black disabled:opacity-50"
      >
        {loading ? "Creating account..." : buttonDisabled ? "Complete all fields" : "Signup"}
      </button>
      <Link href="/login">Visit login page</Link>
    </form>
  );
}