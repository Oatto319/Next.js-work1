// app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="container">
      <h1>เกี่ยวกับเรา</h1>

      <section className="about-section">
        <h2>เรื่องราวของ ShopHub</h2>
        <p>
          ShopHub เริ่มต้นจากความฝันที่จะสร้างร้านค้าออนไลน์ที่เชื่อถือได้ และให้บริการที่ดีที่สุดแก่ลูกค้า
          เราเชื่อว่าการช้อปปิ้งออนไลน์ควรจะเป็นประสบการณ์ที่ง่ายดาย สะดวก และปลอดภัย
        </p>
      </section>

      <section className="about-section">
        <h2>วิสัยทัศน์ของเรา</h2>
        <p>
          เป็นร้านค้าออนไลน์อันดับ 1 ที่ให้บริการสินค้าคุณภาพ และบริการลูกค้าที่ยอดเยี่ยม
          พร้อมส่งมอบความสุขในการช้อปปิ้งให้กับทุกคน
        </p>
      </section>

      <section className="about-section">
        <h2>ค่านิยมของเรา</h2>
        <ul className="values-list">
          <li><strong>ความซื่อสัตย์:</strong> ให้บริการด้วยใจจริงและสุจริต</li>
          <li><strong>คุณภาพ:</strong> มีมาตรฐานในการคัดเลือกสินค้า</li>
          <li><strong>บริการดี:</strong> ตอบสนองความต้องการของลูกค้า</li>
          <li><strong>นวัตกรรม:</strong> ปรับปรุงและพัฒนาบริการอยู่เสมอ</li>
        </ul>
      </section>

      <section className="about-section">
        <h2>ติดต่อเรา</h2>
        <p>
          📍 ที่อยู่: 123 ถนนเพชรบุรี กรุงเทพฯ 10400<br/>
          📞 เบอร์โทร: 02-123-4567<br/>
          📧 อีเมล: contact@shophub.co.th<br/>
          ⏰ เวลาเปิด: จันทร์-อาทิตย์ 09:00-21:00 น.
        </p>
      </section>
    </div>
  );
}