"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link"; // 1. Link import kiya

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState("nothing");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onLogout = async () => {
    try {
      setLoading(true);
      setError("");
      await axios.get("/api/users/logout");
      router.replace("/login");
    } catch (logoutError) {
      const message = axios.isAxiosError(logoutError)
        ? logoutError.response?.data?.error || logoutError.message
        : "Unable to log out";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const getUserDetails = async () => {
    try {
      setLoading(true); // Loading state add ki
      const res = await axios.get('/api/users/me');
      console.log(res.data);
      setData(res.data.data._id);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false); // Loading state reset ki
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p>Profile page</p>
      
      {/* Link component use kiya */}
      <h2 className="p-1 rounded bg-green-300">
        {data === 'nothing' ? "Nothing" : <Link href={`/profile/${data}`}>{data}</Link>}
      </h2>
      
      <hr />
      {error && <p className="mb-4 text-red-500">{error}</p>}
      
      {/* Logout Button */}
      <button
        type="button"
        onClick={onLogout}
        disabled={loading}
        className="p-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600 disabled:opacity-50"
      >
        {loading ? "Logging out..." : "Logout"}
      </button>

      {/* Get User Details Button (Corrected Text) */}
      <button
        type="button"
        onClick={getUserDetails}
        disabled={loading}
        className="p-2 border border-green-300 rounded-lg focus:outline-none focus:border-green-600 disabled:opacity-50"
      >
        {loading ? "Loading..." : "Get User Details"} {/* 2. Text theek kiya */}
      </button>
  
    </div>
  );
}