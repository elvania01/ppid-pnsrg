"use client";

import { useState } from "react";
import "@/app/globals.css";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { IoArrowBack } from "react-icons/io5";

const LoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (email === "admin123" && password === "2026") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", "Administrator");
      localStorage.setItem("justLoggedIn", "true");
      localStorage.setItem("user", JSON.stringify({
        email,
        name: "Administrator",
        username: "Administrator",
        role: "Administrator",
      }));
      router.push("/admin-ppid-pnsrg");
      return;
    }

    setErrorMessage("Email atau password salah.");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-slate-700 to-blue-900">
      <div className="absolute top-5 left-5">
        <button
          onClick={() => router.back()}
          className="p-2 bg-white rounded-full shadow-md text-gray-700 hover:bg-gray-200"
        >
          <IoArrowBack className="h-6 w-6" />
        </button>
      </div>

      <div className="text-center absolute top-20">
        <Image
          src="/logo-pnsrg.png"
          alt="PPID Pengadilan Negeri Sragen"
          width={60}
          height={60}
          className="mx-auto mb-2"
        />
        <h1 className="text-white text-2xl font-bold tracking-wide">
          PPID PENGADILAN NEGERI SRAGEN
        </h1>
        <p className="text-blue-100 text-sm mt-1">
          Pejabat Pengelola Informasi dan Dokumentasi
        </p>
      </div>

      <div className="bg-white shadow-lg rounded-xl p-6 w-96 mt-40">
        <div className="text-center mb-4">
          <h2 className="text-xl font-semibold text-blue-800">Login Admin</h2>
          {errorMessage && (
            <p className="mt-2 bg-yellow-200 text-yellow-800 py-1 px-3 rounded-md text-sm">
              {errorMessage}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Username / Email Admin"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-300"
            />
            <span
              className="absolute right-3 top-3 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁"}
            </span>
          </div>

          <button className="w-full bg-blue-700 text-white py-2 rounded-md hover:bg-blue-800">
            Log In
          </button>

          <div className="text-center text-xs text-gray-500 pt-2">
            Hanya untuk administrator PPID.
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;