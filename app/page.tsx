
export default function Home() {
  return (
    <main>
      <header>
        <div className="container header-inner">
          <div className="logo">ورقة</div>
          <span>أكل بيتي بحب</span>
        </div>
      </header>

      <section className="hero container">
        <h1>يا هلا في ورقة 🌿</h1>
        <p>
          نكهة بيتية تجمعنا، اختر طريقة طلبك
          واكتشف منتجاتنا
        </p>
      </section>

      <section className="container choice-grid">
        <a href="/order" className="choice-card">
          <h2>طلب خاص</h2>
          <p>
            اطلب منتجات ورقة مباشرة،
            واختر الكمية وطريقة الدفع والتوصيل
          </p>
          <span className="primary-button">
            اطلب الآن
          </span>
        </a>

        <a href="/nurseries" className="choice-card">
          <h2>الحاضنات</h2>
          <p>
            تعرف على أماكن توفر منتجات ورقة
            وحالة توفر كل منتج
          </p>
          <span className="primary-button">
            اكتشف الحاضنات
          </span>
        </a>
      </section>

      <footer>
        ورقة © جميع الحقوق محفوظة
      </footer>
    </main>
  );
}
