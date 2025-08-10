import './Courses.css';

function Courses() {
  return (
    <div className="courses-container">
      <h1 className="courses-title">Тегін курстар</h1>
      <p className="courses-intro">
        Білім алу – инвестиция. Студенттерге арналған тегін курстар тізімі:
      </p>

      <section className="courses-section">
        <h2>IT және бағдарламалау</h2>
        <ul>
          <li><a href="https://stepik.org" target="_blank">Stepik.org</a> – Python, HTML, Data Science</li>
          <li><a href="https://www.freecodecamp.org" target="_blank">freeCodeCamp</a> – JavaScript, React, CSS</li>
          <li><a href="https://codeacademy.com" target="_blank">Codecademy</a> – негізгі бағдарламалау тілдері</li>
        </ul>
      </section>

      <section className="courses-section">
        <h2>Ағылшын тілі</h2>
        <ul>
          <li><a href="https://duolingo.com" target="_blank">Duolingo</a> – интерактивті тіл үйрену</li>
          <li><a href="https://lingq.com" target="_blank">LingQ</a> – ағылшынша оқу/тыңдау</li>
        </ul>
      </section>

      <section className="courses-section">
        <h2>Soft skills және жеке даму</h2>
        <ul>
          <li><a href="https://coursera.org" target="_blank">Coursera.org</a> – коммуникация, командада жұмыс</li>
          <li><a href="https://edx.org" target="_blank">edX.org</a> – университет деңгейінде білім</li>
        </ul>
      </section>

      <section className="courses-section">
        <h2>Кеңес</h2>
        <p>Курсты таңдағанда өзіңе ұнайтын бағытты ізде және сертификат берілетін курстарды таңда.</p>
      </section>
    </div>
  );
}

export default Courses;
