// app/products/page.tsx
'use client';

import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'สมาร์ทโฟน XYZ 100',
    price: 8999,
    category: 'อิเล็กทรอนิกส์',
    image: '📱',
    description: 'โทรศัพท์อัจฉริยะพร้อมจอ AMOLED',
  },
  {
    id: 2,
    name: 'หูฟัง Bluetooth',
    price: 1299,
    category: 'อิเล็กทรอนิกส์',
    image: '🎧',
    description: 'หูฟังไร้สายเสียงคุณภาพสูง',
  },
  {
    id: 3,
    name: 'แท็บเล็ต Pro',
    price: 12999,
    category: 'อิเล็กทรอนิกส์',
    image: '📱',
    description: 'แท็บเล็ตขนาดใหญ่สำหรับการทำงาน',
  },
  {
    id: 4,
    name: 'กล้อง Mirrorless',
    price: 19999,
    category: 'อิเล็กทรอนิกส์',
    image: '📷',
    description: 'กล้องมิเรอร์เลสสำหรับมืออาชีพ',
  },
  {
    id: 5,
    name: 'ป้ายชาร์จ USB-C',
    price: 499,
    category: 'อุปกรณ์เสริม',
    image: '🔌',
    description: 'หัวชาร์จเร็ว 65W สำหรับทุกอุปกรณ์',
  },
  {
    id: 6,
    name: 'ที่จับมือถือ',
    price: 299,
    category: 'อุปกรณ์เสริม',
    image: '📲',
    description: 'ที่จับมือถือในรถยนต์',
  },
];

export default function ProductsPage() {
  const [filter, setFilter] = useState('ทั้งหมด');
  const [cart, setCart] = useState<number[]>([]);

  const categories = ['ทั้งหมด', 'อิเล็กทรอนิกส์', 'อุปกรณ์เสริม'];

  const filteredProducts = filter === 'ทั้งหมด'
    ? products
    : products.filter(p => p.category === filter);

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
    alert('เพิ่มลงในตะกร้า!');
  };

  return (
    <div className="container">
      <h1>สินค้า</h1>

      <div className="filter-section">
        <h3>ตัวกรอง:</h3>
        <div className="filter-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">{product.image}</div>
            <h3>{product.name}</h3>
            <p className="category">{product.category}</p>
            <p className="description">{product.description}</p>
            <div className="product-footer">
              <span className="price">{product.price.toLocaleString('th-TH')} บาท</span>
              <button
                className="btn btn-primary"
                onClick={() => addToCart(product.id)}
              >
                เพิ่มลงตะกร้า
              </button>
            </div>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <div className="cart-info">
          <p>สินค้าในตะกร้า: {cart.length} รายการ</p>
        </div>
      )}
    </div>
  );
}