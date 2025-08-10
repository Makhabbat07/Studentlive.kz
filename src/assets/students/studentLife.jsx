import './StudentLife.css';

function StudentLife() {
  return (
    <div className="student-life">
      <header>
        <h1>Student Life KZ</h1>
        <p>Гид по студенческой жизни в Казахстане</p>
      </header>

      <nav>
        <a href="#home">Главная</a>
        <a href="#study">Учёба</a>
        <a href="#dorm">Общежитие</a>
        <a href="#scholarships">Стипендии</a>
        <a href="#faq">FAQ</a>
        <a href="#contacts">Контакты</a>
      </nav>

      <main>
        <section id="home">
          <h2>О проекте</h2>
          <p>
            Student Life KZ — это онлайн-гид для студентов, который охватывает все аспекты студенческой жизни в Казахстане: учёба, быт, финансы, личное развитие и многое другое.
          </p>
        </section>

        <section id="study">
          <h2>Учёба</h2>
          <p>Успешная учёба — это не только зубрёжка, но и умение управлять временем.</p>
          <ul>
            <li>Техника Pomodoro</li>
            <li>Планирование недели</li>
            <li>Полезные ресурсы: Coursera, Khan Academy</li>
            <li>Как сдать сессию без стресса</li>
          </ul>
        </section>

        <section id="dorm">
          <h2>Жизнь в общежитии</h2>
          <p>Советы по выживанию в общаге:</p>
          <ul>
            <li>Как договариваться с соседями</li>
            <li>Правила чистоты</li>
            <li>Бюджетное питание (лапша, гречка, яйцо — комбо!)</li>
            <li>Укрась комнату минимально, но уютно</li>
          </ul>
        </section>

        <section id="scholarships">
          <h2>Стипендии и гранты</h2>
          <p>Как студенту получать финансирование:</p>
          <ul>
            <li>Государственная стипендия: как сохранить</li>
            <li>Гранты для активистов и отличников</li>
            <li>Частные фонды Казахстана</li>
            <li>Как писать мотивационное письмо</li>
          </ul>
        </section>

        <section id="faq">
          <h2>FAQ — Частые вопросы</h2>
          <p><strong>Можно ли работать и учиться?</strong> — Да, главное — дисциплина.</p>
          <p><strong>Что делать при выгорании?</strong> — Спорт, отдых, смена среды, психолог.</p>
          <p><strong>Где искать подработку?</strong> — Instagram, Telegram-каналы, HH.kz</p>
        </section>

        <section id="contacts">
          <h2>Контакты</h2>
          <p>Email: info@studentlifekz.kz</p>
          <p>Telegram: @studentlifekz</p>
          <p>Instagram: @studentlife.kz</p>
        </section>
      </main>

      <footer>
        <p>&copy; 2025 Student Life KZ</p>
      </footer>
    </div>
  );
}

export default StudentLife;
