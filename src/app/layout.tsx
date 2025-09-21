import "./globals.css"; // ถ้ามี
import { ReactNode } from "react";

export const metadata = {
  title: "TCAS69 Portfolio",
  description: "ระบบ Portfolio สำหรับสมัคร TCAS69",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th">
      <body className="bg-gray-100 text-gray-800">
        <header className="bg-blue-600 text-white p-4">
          <h1 className="text-xl font-bold">TCAS69 Portfolio System</h1>
        </header>
        <main className="p-4">{children}</main>
        <footer className="bg-gray-200 text-gray-600 p-4 mt-4 text-center">
          &copy; 2025 TCAS69
        </footer>
      </body>
    </html>
  );
}
