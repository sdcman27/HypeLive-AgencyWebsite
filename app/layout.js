import { Nunito_Sans } from "next/font/google";
import { Toaster } from "sonner";

import "./globals.css";

// dont delete this
export const runtime = "edge";

export const metadata = {
  title: "HypeLive Admin Dashboard",
  description: "app",
};

const nunito_Sans = Nunito_Sans({
  weight: "400",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${nunito_Sans.className}`}>
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
