"use client";

import Navbar from "@/components/layout/Navbar";
import { useCart } from "@/src/context/CartContext";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { cart, addToCart, decreaseQty, removeFromCart, getTotal } = useCart();

  const router = useRouter();

  return (
    <>
      {/* ✅ Navbar versi simple */}
      <Navbar simple />

      <div className="min-h-screen bg-gray-50 py-10 px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6 pb-24">
          {/* HEADER */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-xl font-bold">Keranjang</h1>

            <Link href="/" className="text-sm text-green-600">
              ← Kembali
            </Link>
          </div>

          {/* EMPTY */}
          {cart.length === 0 && (
            <div className="text-center py-10 text-gray-500">
              Keranjang masih kosong
            </div>
          )}

          {/* LIST */}
          <div className="space-y-4">
            {cart.map((item: any) => (
              <div
                key={item.id}
                className="flex justify-between items-center border rounded-lg p-4"
              >
                <div>
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-xs text-gray-500">
                    Rp {item.price.toLocaleString("id-ID")}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="w-7 h-7 bg-gray-200 rounded"
                  >
                    -
                  </button>

                  <span className="text-sm font-medium w-5 text-center">
                    {item.qty}
                  </span>

                  <button
                    onClick={() => addToCart(item)}
                    className="w-7 h-7 bg-gray-200 rounded"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-xs ml-3"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* STICKY CHECKOUT */}
        {cart.length > 0 && (
          <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow px-6 py-4">
            <div className="max-w-3xl mx-auto flex justify-between items-center">
              <div>
                <p className="text-xs text-gray-500">Total</p>
                <p className="font-bold text-green-600">
                  Rp {getTotal().toLocaleString("id-ID")}
                </p>
              </div>

              <button
                onClick={() => router.push("/checkout")}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:opacity-90"
              >
                Bayar Sekarang
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
