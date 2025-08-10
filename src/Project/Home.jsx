import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">StudentLife.kz</h1>
      <p className="home-subtitle">
        Бұл сайт – студенттерге арналған тегін, пайдалы ақпарат көзі.
        Қош келдіңіз!
      </p>

      <ul className="home-nav">
        <li><Link to="/hostel">..🏠Жатақхана</Link></li>
        <li><Link to="/scholarship">🎓Стипендия / Грант</Link></li>
        <li><Link to="/jobs">👜Жұмыс</Link></li>
        <li><Link to="/courses">📚Тегін курстар</Link></li>
        <li><Link to="/discounts">💰Жеңілдіктер</Link></li>
        <li><Link to="/contact">☎️Байланыс</Link></li>
        <li><Link to="/Chat">💬chat</Link></li>
      </ul>
    </div>
  );
}



export default Home