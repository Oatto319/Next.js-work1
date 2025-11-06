// app/page.tsx
'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <div className="hero-content">
          <h1>ยินดีต้อนรับสู่ ShopHub</h1>
          <p>ร้านค้าออนไลน์ที่มีสินค้าคุณภาพและราคาดี</p>
          <Link href="/products" className="btn btn-primary">
            ดูสินค้า
          </Link>
        </div>
      </section>

      <section className="features">
        <h2>ทำไมต้องเลือก ShopHub?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>🚚 จัดส่งฟรี</h3>
            <p>จัดส่งฟรีสำหรับการสั่งซื้อตั้งแต่ 500 บาท</p>
          </div>
          <div className="feature-card">
            <h3>💯 สินค้าแท้</h3>
            <p>สินค้าแท้ 100% รับประกันคุณภาพ</p>
          </div>
          <div className="feature-card">
            <h3>💰 ราคาต่ำสุด</h3>
            <p>ราคาที่ดีที่สุดในตลาด</p>
          </div>
          <div className="feature-card">
            <h3>📞 บริการ 24/7</h3>
            <p>ทีมสนับสนุนลูกค้าพร้อมช่วยตลอด</p>
          </div>
        </div>
      </section>
    </div>
  );
}