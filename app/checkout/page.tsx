"use client";

import Navbar from "@/components/layout/Navbar";
import { useCart } from "@/src/context/CartContext";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { cart } = useCart();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    address: "",
    payment: "transfer",
  });

  const total = cart.reduce(
    (acc: number, item: any) => acc + item.price * item.qty,
    0
  );

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (!form.name || !form.address) {
      return alert("Lengkapi data terlebih dahulu");
    }

    // 🔥 SIMULASI PAYMENT
    alert("Pembayaran berhasil!");

    // redirect ke home
    router.push("/");
  };

  return (
    <>
      <Navbar />

      <main className="p-6 max-w-5xl mx-auto grid md:grid-cols-2 gap-8">

        {/* 🔥 FORM */}
        <div>
          <h1 className="text-2xl font-bold mb-6">Checkout</h1>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              placeholder="Nama lengkap"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full border rounded-lg px-4 py-2"
            />

            <textarea
              placeholder="Alamat lengkap"
              value={form.address}
              onChange={(e) =>
                setForm({ ...form, address: e.target.value })
              }
              className="w-full border rounded-lg px-4 py-2"
            />

            {/* PAYMENT METHOD */}
            <select
              value={form.payment}
              onChange={(e) =>
                setForm({ ...form, payment: e.target.value })
              }
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value="transfer">Transfer Bank</option>
              <option value="ewallet">E-Wallet</option>
              <option value="cod">COD</option>
            </select>

            <button
              type="submit"
              className="w-full bg-secondary text-white py-3 rounded-lg"
            >
              Bayar Sekarang
            </button>

          </form>
        </div>

        {/* 🔥 ORDER SUMMARY */}
        <div className="bg-gray-50 p-6 rounded-xl">

          <h2 className="font-bold mb-4">Ringkasan Pesanan</h2>

          {cart.map((item: any) => (
            <div
              key={item.id}
              className="flex justify-between mb-2 text-sm"
            >
              <span>
                {item.name} x {item.qty}
              </span>
              <span>
                Rp {(item.price * item.qty).toLocaleString("id-ID")}
              </span>
            </div>
          ))}

          <div className="border-t mt-4 pt-4 font-bold flex justify-between">
            <span>Total</span>
            <span>Rp {total.toLocaleString("id-ID")}</span>
          </div>

        </div>

      </main>
    </>
  );
}