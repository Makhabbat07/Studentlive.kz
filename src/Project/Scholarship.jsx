 import './Scholarship.css'; 

function Scholarship() {
  return (
    <div className="scholarship-container">
      <h1 className="title">Грантқа қалай түсуге болады?</h1>

      <section className="section">
        <h2>1. ЕНТ тапсыру</h2>
        <p>ЕНТ-ға онлайн тіркелу <a href="https://app.testcenter.kz" target="_blank">app.testcenter.kz</a></p>
      </section>

      <section className="section">
        <h2>2. Құжаттарды дайындау</h2>
        <ul>
          <li>Аттестат</li>
          <li>ЕНТ сертификаты</li>
          <li>075-У анықтамасы</li>
          <li>Фото және жеке куәлік</li>
        </ul>
      </section>

    

    </div>
  );
}

export default Scholarship;

