"use client";

import { useEffect, useRef } from "react";
import { useCart } from "@/src/context/CartContext";
import Image from "next/image";

export default function BestSellerSection({ products }: any) {
  const { addToCart } = useCart();
  const scrollRef = useRef<HTMLDivElement>(null);

  // =============================
  // SORT & LIMIT (TOP 10)
  // =============================
  const bestProducts = (products || [])
    .sort((a: any, b: any) => b.sold - a.sold)
    .slice(0, 10);

  // =============================
  // AUTO SCROLL
  // =============================
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const interval = setInterval(() => {
      el.scrollBy({ left: 250, behavior: "smooth" });

      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // =============================
  // MANUAL SCROLL
  // =============================
  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;

    el.scrollBy({
      left: dir === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  // =============================
  // CATEGORY COLOR
  // =============================
  const getCategoryColor = (cat: string) => {
    if (cat === "islami") return "bg-green-500";
    if (cat === "anak") return "bg-blue-500";
    if (cat === "sejarah") return "bg-orange-500";
    return "bg-gray-500";
  };

  // =============================
  // TOP BADGE COLOR
  // =============================
  const getTopColor = (i: number) => {
    if (i === 0) return "bg-yellow-500"; // 🥇
    if (i === 1) return "bg-gray-400"; // 🥈
    if (i === 2) return "bg-orange-600"; // 🥉
    return "bg-black";
  };

  return (
    <section className="px-6 md:px-12 py-10 bg-gradient-to-r from-green-50 to-orange-50">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-green-700">🔥 Best Seller</h2>
          <p className="text-sm text-gray-500">Buku paling populer saat ini</p>
        </div>

        {/* BUTTON NAV */}
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="border px-3 py-1 rounded"
          >
            ◀
          </button>
          <button
            onClick={() => scroll("right")}
            className="border px-3 py-1 rounded"
          >
            ▶
          </button>
        </div>
      </div>

      {/* SCROLL AREA */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide cursor-grab"
      >
        {bestProducts.map((item: any, index: number) => (
          <div
            key={item.id}
            className="min-w-[180px] max-w-[180px] bg-white border rounded-lg p-2 shadow hover:shadow-md transition relative flex flex-col"
          >
            {/* ✅ FIXED TOP BADGE (TIDAK TERPOTONG) */}
            <span
              className={`absolute top-2 left-2 z-10 text-white text-[10px] px-2 py-0.5 rounded-full shadow ${getTopColor(
                index
              )}`}
            >
              Top #{index + 1}
            </span>

            {/* IMAGE */}
            <div className="relative aspect-[3/4] rounded overflow-hidden">
              <Image
                src={item.image || "/images/book.png"}
                alt={item.name}
                fill
                sizes="200px"
                className="object-cover"
              />

              {/* CATEGORY */}
              <span
                className={`absolute top-2 right-2 text-white text-[10px] px-2 py-0.5 rounded ${getCategoryColor(
                  item.category
                )}`}
              >
                {item.category}
              </span>
            </div>

            {/* CONTENT */}
            <div className="flex flex-col justify-between flex-1 mt-2">
              {/* TITLE FIX HEIGHT */}
              <p className="text-xs font-medium line-clamp-2 min-h-[32px]">
                {item.name}
              </p>

              {/* PRICE */}
              <p className="text-green-600 font-bold text-sm">
                Rp {item.price.toLocaleString("id-ID")}
              </p>

              {/* BUTTON */}
              <button
                onClick={() => addToCart(item)}
                className="mt-2 w-full bg-orange-500 text-white text-xs py-1 rounded"
              >
                + Keranjang
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
