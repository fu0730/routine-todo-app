import type { Metadata, Viewport } from "next";
import "./globals.css";
import { TabNavigation } from "@/components/layout/TabNavigation";

export const metadata: Metadata = {
  title: "Routine ToDo",
  description: "ルーティンとToDoをひとつに管理",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Routine ToDo",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#fdf2f8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Rounded+Mplus+1c:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <main className="mx-auto min-h-dvh max-w-md px-4 pt-4 pb-safe">
          {children}
        </main>
        <TabNavigation />
      </body>
    </html>
  );
}
