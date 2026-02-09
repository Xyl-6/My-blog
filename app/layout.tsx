import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "我的博客",
  description: "分享技术与生活",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background`}
      >
        <header className="border-b">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <a href="/" className="text-xl font-bold hover:text-primary/80 transition-colors">
              我的博客
            </a>
            <nav className="flex gap-6">
              <a href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                首页
              </a>
              <a href="/tags" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                标签
              </a>
              <a href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                关于
              </a>
            </nav>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="border-t mt-auto">
          <div className="max-w-4xl mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} 我的博客. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
