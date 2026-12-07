
"use client";

import { useState } from "react";

export default function CheckoutPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("BenefitPay");

  function submitOrder(e: React.FormEvent) {
    e.preventDefault();
    alert("تم تجهيز بياناتك. ربط إرسال الطلبات قيد الإعداد.");
  }

  return (
    <main>
      <header>
        <div className="container header-inner">
          <a href="/" className="logo">ورقة</a>
          <span>إتمام الطلب</span>
        </div>
      </header>

      <section className="container section">
        <h1>باقي خطوة ونجهز طلبك 🌿</h1>
        <p>عبّ بيانات التوصيل واختر طريقة الدفع</p>

        <form
          className="product-card"
          onSubmit={submitOrder}
          style={{
            display: "grid",
            gap: 16,
            maxWidth: 600,
            margin: "auto",
          }}
        >
          <label>
            الاسم الكامل
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="اكتب اسمك"
              style={fieldStyle}
            />
          </label>

          <label>
            رقم الهاتف
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="3xxxxxxx"
              style={fieldStyle}
            />
          </label>

          <label>
            المنطقة
            <input
              required
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="مثال: الرفاع"
              style={fieldStyle}
            />
          </label>

          <label>
            العنوان بالتفصيل
            <textarea
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="الطريق، المجمع، رقم المنزل..."
              style={{ ...fieldStyle, minHeight: 90 }}
            />
          </label>

          <h3>طريقة الدفع</h3>

          <label>
            <input
              type="radio"
              checked={payment === "BenefitPay"}
              onChange={() => setPayment("BenefitPay")}
            />
            {" "}BenefitPay
          </label>

          <label>
            <input
              type="radio"
              checked={payment === "Cash"}
              onChange={() => setPayment("Cash")}
            />
            {" "}الدفع عند الاستلام
          </label>

          <button className="primary-button" type="submit">
            تأكيد البيانات
          </button>

          <p style={{ color: "#77786f", fontSize: 13 }}>
            رسوم التوصيل تُحدد حسب المنطقة.
            سيتم تأكيد الطلب بعد ربط نظام الطلبات.
          </p>
        </form>
      </section>

      <footer>ورقة © جميع الحقوق محفوظة</footer>
    </main>
  );
}

const fieldStyle = {
  display: "block",
  width: "100%",
  padding: 12,
  marginTop: 7,
  border: "1px solid #ddd8ce",
  borderRadius: 10,
  background: "white",
};
