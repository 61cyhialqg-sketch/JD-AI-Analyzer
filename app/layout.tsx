import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JD隐形要求AI拆解器",
  description: "输入岗位 JD，上传 PDF 简历，拆解隐性招聘要求与简历优化方向。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

