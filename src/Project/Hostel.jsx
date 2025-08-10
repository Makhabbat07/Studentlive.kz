import './Hostel.css';

function Hostel() {
  return (
    <div className="hostel-container">
      <h1 className="hostel-title">Жатақхана туралы</h1>
      <p className="hostel-intro">
        Студенттер үшін қолжетімді, қауіпсіз және жайлы жатақхана таңдау — маңызды қадам.
        Мұнда біз жатақханаға қалай орналасуға болатыны жайлы мәлімет ұсынамыз.
      </p>

      <section className="hostel-section">
        <h2>Құжаттар тізімі</h2>
        <ul>
          <li>Жеке куәлік (көшірмесі)</li>
          <li>Білім беру ұйымының жолдамасы</li>
          <li>075-У медициналық анықтама</li>
          <li>3×4 фото (2 дана)</li>
        </ul>
      </section>

      <section className="hostel-section">
        <h2>Орналасу тәртібі</h2>
        <p>
          Әр университеттің жатақханаға қабылдау уақыты мен ережелері әртүрлі. Көбіне тамыз-қыркүйек аралығында құжат қабылданады.
        </p>
      </section>

      <section className="hostel-section">
        <h2>Кеңестер</h2>
        <ul>
          <li>Көршілермен жақсы қарым-қатынас орнатыңыз</li>
          <li>Тазалықты сақтаңыз</li>
          <li>Ортақ ережелерді бұзбаңыз</li>
          <li>Тыныштық уақытына мән беріңіз</li>
        </ul>
      </section>
    </div>
  );
}

export default Hostel;