"use client";

import Link from "next/link";
import { useCart } from "@/src/context/CartContext";

type Props = {
  simple?: boolean;
};

export default function Navbar({ simple = false }: Props) {
  const { cart } = useCart();

  return (
    <nav className="sticky top-0 z-50 bg-white shadow px-6 py-4 flex items-center justify-between">
      {/* LOGO */}
      <Link href="/" className="text-xl font-bold text-green-600">
        ziyad<span className="text-orange-500">books</span>
      </Link>

      {/* MENU (HANYA FULL MODE) */}
      {!simple && (
        <div className="flex gap-6 absolute left-1/2 transform -translate-x-1/2">
          <Link href="/#home">Home</Link>
          <Link href="/#produk">Produk</Link>
          <Link href="/#tentang">Tentang</Link>
        </div>
      )}

      {/* RIGHT (SELALU ADA) */}
      <div className="flex items-center gap-4">
        {/* CART */}
        <Link href="/cart" className="relative">
          🛒
          {cart?.length > 0 && (
            <span className="absolute -top-2 -right-2 text-xs bg-red-500 text-white px-1 rounded">
              {cart.length}
            </span>
          )}
        </Link>

        {/* SIGNUP */}
        <Link
          href="/signup"
          className="border px-3 py-1 rounded text-green-600 hover:bg-green-50 text-sm"
        >
          Sign Up
        </Link>

        {/* LOGIN */}
        <Link
          href="/login"
          className="bg-green-600 text-white px-3 py-1 rounded hover:opacity-90 text-sm"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}
