import './Discounts.css';

function Discounts() {
  return (
    <div className="discounts-container">
      <h1 className="discounts-title">Студенттерге арналған жеңілдіктер</h1>
      <p className="discounts-intro">
        Студенттерге арналған арнайы жеңілдіктерді пайдаланып, ақшаны үнемде.
        Біз танымал жеңілдіктер мен акцияларды жинадық.
      </p>

      <section className="discounts-section">
        <h2>Кафе/дүкендер</h2>
        <ul>
          <li><strong>KFC, Burger King</strong> – 10–15% жеңілдік (студ. билетпен)</li>
          <li><strong>Meloman, Flip.kz</strong> – арнайы акциялар</li>
          <li><strong>Технодом, Sulpak</strong> – кейбір тауарларға жеңілдік</li>
        </ul>
      </section>

      <section className="discounts-section">
        <h2>Сервистер</h2>
        <ul>
          <li><strong>Yandex Plus Student</strong> – 50% жеңілдік</li>
          <li><strong>Spotify Student</strong> – арзан тариф</li>
          <li><strong>Microsoft Office 365</strong> – тегін (edu.kz почтамен)</li>
        </ul>
      </section>

      <section className="discounts-section">
        <h2>Қалай алуға болады?</h2>
        <ul>
          <li>Студенттік билет немесе edu.kz поштасы қажет</li>
          <li>Ресми сайттар арқылы тіркелу</li>
          <li>Кейбір акциялар уақытша ғана</li>
        </ul>
      </section>
    </div>
  );
}

export default Discounts;