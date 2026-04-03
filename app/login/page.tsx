"use client";

import Navbar from "@/components/layout/Navbar";
import Input from "@/components/ui/Input";
import Link from "next/link";

export default function LoginPage() {
  return (
    <>
      <Navbar simple />

      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-6 rounded-xl shadow w-full max-w-sm">
          <h1 className="text-xl font-bold mb-4 text-center">Login</h1>

          <div className="space-y-3">
            <Input placeholder="Email" />

            <Input placeholder="Password" type="password" />

            <button className="w-full bg-green-600 text-white py-2 rounded-lg">
              Login
            </button>
          </div>

          {/* SIGNUP CTA */}
          <div className="mt-4 text-center text-sm text-gray-600">
            Belum punya akun?{" "}
            <Link href="/signup" className="text-green-600 font-medium">
              Daftar
            </Link>
          </div>

          <Link
            href="/"
            className="block mt-4 text-center text-sm text-gray-500"
          >
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </>
  );
}
