import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agent Government | 灵治平台",
  description: "Sovereign Intelligence Admin Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col font-sans bg-surface text-text-max bg-[#0a0e14] text-[#f1f3fc]">
        {children}
      </body>
    </html>
  );
}
