// app/layout.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'ShopHub - ร้านค้าออนไลน์',
  description: 'ร้านค้าออนไลน์ที่ขายสินค้าคุณภาพดี',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body>
        <header className="header">
          <nav className="navbar">
            <div className="nav-container">
              <Link href="/" className="logo">
                ShopHub
              </Link>
              <ul className="nav-links">
                <li><Link href="/">หน้าแรก</Link></li>
                <li><Link href="/products">สินค้า</Link></li>
                <li><Link href="/about">เกี่ยวกับเรา</Link></li>
              </ul>
            </div>
          </nav>
        </header>
        <main className="main-content">
          {children}
        </main>
        <footer className="footer">
          <p>&copy; 2025 ShopHub. สงวนลิขสิทธิ์ทั้งหมด</p>
        </footer>
      </body>
    </html>
  );
}