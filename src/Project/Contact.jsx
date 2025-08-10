import './Contact.css';

function Contact() {
  return (
    <div className="contact-container">
      <h1 className="contact-title">Байланыс</h1>
      <p className="contact-intro">
        Сайт жайлы ұсыныстарыңыз немесе сұрақтарыңыз болса, төмендегі байланыс түрлері арқылы хабарласыңыз:
      </p>

      <section className="contact-section">
        <h2>Email</h2>
        <p><a href="mailto:studentlifekz@gmail.com">studentlifekz@gmail.com</a></p>
      </section>

      <section className="contact-section">
        <h2>Telegram</h2>
        <p><a href="https://t.me/studentlife_kz" target="_blank">@studentlife_kz</a></p>
      </section>

      <section className="contact-section">
        <h2>Instagram</h2>
        <p><a href="https://instagram.com/studentlife.kz" target="_blank">@studentlife.kz</a></p>
      </section>
    </div>
  );
}

export default Contact;
