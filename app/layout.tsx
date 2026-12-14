import type { Metadata } from "next";
import "./style.css";

export const metadata: Metadata = {
  title: "ShopNova | Discover something new",
  description: "ShopNova — quality products, simple ordering in Pakistan.",
  other: {
    "google-adsense-account": "ca-pub-4803530654303432",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
