import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AI Factory — 找到真正好用的 AI 工具",
    template: "%s · AI Factory",
  },
  description:
    "精选 AI 工具、真实使用场景与清晰对比，帮你更快找到合适的 AI 产品。",
  applicationName: "AI Factory",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
