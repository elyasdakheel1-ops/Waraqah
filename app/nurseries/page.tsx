
"use client";

import { useState } from "react";

const products = [
  "ورق عنب عادي",
  "ورق عنب حار",
  "ورق عنب دبس رمان",
  "بطاطس ورق العنب",
  "محشي فلفل",
];

const branches = [
  {
    name: "عليا",
    location: "قرية باربار",
    available: [true, true, true, true, true],
  },
  {
    name: "لي سينيور",
    location: "المالكية",
    available: [true, true, true, true, true],
  },
];

export default function NurseriesPage() {
  const [selected, setSelected] = useState(0);

  const branch = branches[selected];

  return (
    <main>
      <header>
        <div className="container header-inner">
          <a href="/" className="logo">ورقة</a>
          <span>الحاضنات</span>
        </div>
      </header>

      <section className="container section">
        <h1>وين تلقون ورقة؟ 🌿</h1>
        <p>اختار الحاضنة لمعرفة المنتجات المتوفرة فيها</p>

        <div className="choice-grid">
          {branches.map((b, i) => (
            <button
              key={b.name}
              className="choice-card"
              onClick={() => setSelected(i)}
              style={{
                border: selected === i
                  ? "2px solid #315b43"
                  : "1px solid #eee9df",
              }}
            >
              <h2>{b.name}</h2>
              <p>{b.location}</p>
              <strong>
                {selected === i ? "تم الاختيار" : "عرض المنتجات"}
              </strong>
            </button>
          ))}
        </div>

        <div className="product-card">
          <h2>{branch.name}</h2>
          <p>{branch.location}</p>

          {products.map((product, i) => (
            <div
              key={product}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "15px 0",
                borderBottom: "1px solid #eee9df",
                gap: 10,
              }}
            >
              <strong>{product}</strong>
              <span className="status">
                متوفر
              </span>
            </div>
          ))}
        </div>
      </section>

      <footer>ورقة © جميع الحقوق محفوظة</footer>
    </main>
  );
}
