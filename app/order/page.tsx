
"use client";

import { useState } from "react";

const products = [
  { id: 1, name: "ورق عنب عادي", price: 1.000, unit: "نصف درزن" },
  { id: 2, name: "ورق عنب حار", price: 1.200, unit: "نصف درزن" },
  { id: 3, name: "ورق عنب دبس رمان", price: 1.200, unit: "نصف درزن" },
  { id: 4, name: "بطاطس ورق العنب", price: 0.700, unit: "نصف درزن" },
  { id: 5, name: "محشي فلفل", price: 0.900, unit: "الحبة" },
];

export default function OrderPage() {
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  function changeQuantity(id: number, amount: number) {
    setQuantities((old) => {
      const next = Math.max(0, (old[id] || 0) + amount);
      return { ...old, [id]: next };
    });
  }

  const total = products.reduce(
    (sum, p) => sum + p.price * (quantities[p.id] || 0),
    0
  );

  return (
    <main>
      <header>
        <div className="container header-inner">
          <a href="/" className="logo">ورقة</a>
          <span>طلب خاص</span>
        </div>
      </header>

      <section className="container section">
        <h1>منتجات ورقة 🌿</h1>
        <p>اختر منتجاتك وحدد الكمية المطلوبة</p>

        <div className="product-grid">
          {products.map((p) => (
            <article className="product-card" key={p.id}>
              <h3>{p.name}</h3>
              <p className="price">
                {p.price.toFixed(3)} د.ب / {p.unit}
              </p>

              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 18
              }}>
                <button
                  className="primary-button"
                  onClick={() => changeQuantity(p.id, -1)}
                >
                  −
                </button>

                <strong>{quantities[p.id] || 0}</strong>

                <button
                  className="primary-button"
                  onClick={() => changeQuantity(p.id, 1)}
                >
                  +
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="product-card" style={{ marginTop: 25 }}>
          <h2>ملخص الطلب</h2>
          {products.filter(p => quantities[p.id] > 0).map(p => (
            <p key={p.id}>
              {p.name} × {quantities[p.id]}
              {" — "}
              {(p.price * quantities[p.id]).toFixed(3)} د.ب
            </p>
          ))}

          <h2 className="price">
            المجموع: {total.toFixed(3)} د.ب
          </h2>

          <p>رسوم التوصيل تُحدد حسب المنطقة.</p>
        </div>

        <p style={{ textAlign: "center", marginTop: 25 }}>
          <a href="/" className="primary-button">العودة للرئيسية</a>
        </p>
      </section>

      <footer>ورقة © جميع الحقوق محفوظة</footer>
    </main>
  );
}
