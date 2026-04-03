"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";

const promos = [
  {
    id: 1,
    title: "Diskon Buku Islami",
    category: "islami",
    discount: "30%",
  },
  {
    id: 2,
    title: "Promo Buku Anak",
    category: "anak",
    discount: "25%",
  },
  {
    id: 3,
    title: "Sejarah Sale",
    category: "sejarah",
    discount: "20%",
  },
];

export default function PromoSection() {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);

  // ⏳ countdown (2 jam)
  const [timeLeft, setTimeLeft] = useState(7200);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (t: number) => {
    const h = Math.floor(t / 3600);
    const m = Math.floor((t % 3600) / 60);
    const s = t % 60;

    return `${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleClick = (category: string) => {
    router.push(`/#produk?category=${category}`);
  };

  return (
    <section className="px-6 md:px-12 py-10 bg-gradient-to-r from-green-100 to-orange-100">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-green-700">🔥 Promo Hari Ini</h2>

        {/* COUNTDOWN */}
        <div className="bg-black text-white px-3 py-1 rounded text-sm">
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* CAROUSEL */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide"
      >
        {promos.map((promo) => (
          <div
            key={promo.id}
            onClick={() => handleClick(promo.category)}
            className="min-w-[250px] cursor-pointer bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition"
          >
            {/* BADGE */}
            <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded">
              -{promo.discount}
            </span>

            {/* TITLE */}
            <h3 className="mt-3 font-semibold">{promo.title}</h3>

            <p className="text-sm text-gray-500 mt-1">Klik untuk lihat promo</p>
          </div>
        ))}
      </div>
    </section>
  );
}
