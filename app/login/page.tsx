"use client";

import { useState } from "react";
import "@/app/globals.css";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  IoArrowBack,
  IoEyeOutline,
  IoEyeOffOutline,
  IoLockClosedOutline,
  IoPersonOutline,
} from "react-icons/io5";

const LoginPage = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (email === "admin123" && password === "2026") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", "Administrator");
      localStorage.setItem("justLoggedIn", "true");
      localStorage.setItem(
        "user",
        JSON.stringify({
          email,
          name: "Administrator",
          username: "Administrator",
          role: "Administrator",
        })
      );

      router.push("/admin-ppid-pnsrg");
      return;
    }

    setErrorMessage("Username atau password yang Anda masukkan salah.");
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-100 px-4 py-10">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-blue-900 to-slate-800" />
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

      <button
        type="button"
        onClick={() => router.back()}
        aria-label="Kembali"
        className="absolute left-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
      >
        <IoArrowBack className="h-5 w-5" />
      </button>
      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-2xl bg-white p-3 shadow-xl">
            <Image
              src="/logo-pn.png"
              alt="Logo Pengadilan Negeri Sragen"
              width={80}
              height={80}
              priority
              className="h-full w-full object-contain"
            />
          </div>

          <h1 className="text-xl font-bold tracking-wide text-white sm:text-2xl">
            PPID PENGADILAN NEGERI SRAGEN
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-blue-100">
            Pejabat Pengelola Informasi dan Dokumentasi
          </p>
        </div>
        <section className="rounded-2xl border border-white/30 bg-white p-7 shadow-2xl sm:p-9">
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-slate-800">
              Selamat Datang
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Silakan masuk menggunakan akun administrator Anda.
            </p>
          </div>
          {errorMessage && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
            >
              {errorMessage}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="username"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Username / Email
              </label>

              <div className="relative">
                <IoPersonOutline className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  id="username"
                  type="text"
                  placeholder="Masukkan username atau email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="username"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Password
              </label>

              <div className="relative">
                <IoLockClosedOutline className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Sembunyikan password" : "Tampilkan password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-700"
                >
                  {showPassword ? (
                    <IoEyeOffOutline className="h-5 w-5" />
                  ) : (
                    <IoEyeOutline className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-800 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition duration-200 hover:bg-blue-900 hover:shadow-xl active:scale-[0.98]"
            >
              Masuk ke Dashboard
            </button>

          </form>

          <div className="mt-7 border-t border-slate-100 pt-5 text-center">
            <p className="text-xs leading-relaxed text-slate-400">
              Halaman ini hanya diperuntukkan bagi administrator PPID.
            </p>
          </div>
        </section>
        <footer className="mt-7 text-center">
          <p className="text-xs text-blue-100/70">
            © {new Date().getFullYear()} Pengadilan Negeri Sragen
          </p>
        </footer>

      </div>
    </main>
  );
};

export default LoginPage;