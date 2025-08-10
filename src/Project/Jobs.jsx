import './Jobs.css';

function Jobs() {
  return (
    <div className="jobs-container">
      <h1 className="jobs-title">Студенттерге арналған жұмыс</h1>
      <p className="jobs-intro">
        Студент кезде табыс табу – тәжірибе жинап, тәуелсіз болудың тамаша жолы. Мұнда сенімді жұмыс түрлері мен пайдалы кеңестермен бөлісеміз.
      </p>

      <section className="jobs-section">
        <h2>Жұмыс түрлері</h2>
        <ul>
          <li>Part-time (офлайн): курьер, кассир, промоутер</li>
          <li>Фриланс: графикалық дизайн, SMM, копирайтинг</li>
          <li>Онлайн жұмыс: онлайн оқыту, контент жасау</li>
        </ul>
      </section>

      <section className="jobs-section">
        <h2>Қайда іздеуге болады?</h2>
        <ul>
          <li>hh.kz</li>
          <li>OLX.kz</li>
          <li>kaspi.kz/vacancy</li>
          <li>Telegram каналдар: @studentjob_kz</li>
        </ul>
      </section>

      <section className="jobs-section">
        <h2>Кеңестер</h2>
        <ul>
          <li>Сенімсіз жұмыс берушіден сақ бол</li>
          <li>Контракт немесе жазбаша келісім сұра</li>
          <li>Сабақ пен жұмысты теңестір</li>
          <li>Тәжірибе жинауға басымдық бер</li>
        </ul>
      </section>
    </div>
  );
}

export default Jobs;
