import type { Metadata } from "next";
import "./style.css";
export const metadata: Metadata = { title: "ShopNova | Discover something new", description: "ShopNova — quality products, simple ordering in Pakistan." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
