import { Toaster } from "react-hot-toast";
import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "UVAMAI | Technology with meaning",
  description:
    "UVAMAI builds trusted technology services and MIRAI products for intelligent operations, transformation and secure AI adoption.",
  metadataBase: new URL("https://uvam.ai")
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-[#f8fbff]">
      <body className="h-full">
        <Providers>
          {children}
          <Toaster position="top-right" />
        </Providers>
      </body>
    </html>
  );
}
