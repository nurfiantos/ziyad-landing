import "./globals.css";
import CartProvider from "@/src/context/CartContext";
import Footer from "@/components/layout/Footer";

export const metadata = {
  metadataBase: new URL("https://ziyadbooks.com"), // 🔥 GANTI DOMAIN ASLI

  title: {
    default: "ZiyadBooks - Toko Buku Islami",
    template: "%s | ZiyadBooks",
  },

  description:
    "Temukan buku islami terbaik, bestseller, dan terbaru di ZiyadBooks.",

  openGraph: {
    title: "ZiyadBooks",
    description: "Toko buku islami terbaik",
    url: "https://ziyadbooks.com",
    siteName: "ZiyadBooks",
    images: [
      {
        url: "/images/book.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "id_ID",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "ZiyadBooks",
    description: "Toko buku islami terbaik",
    images: ["/images/book.png"],
  },
};

export default function RootLayout({ children }: any) {
  return (
    <html lang="id">
      <head>
        {/* FONT */}
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>

      <body className="bg-gray-50">
        <CartProvider>
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
