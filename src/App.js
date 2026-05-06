import './App.css';
import facialImg from './facial.jpg';

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>Luxury Salon</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section className="hero" id="home" style={{ backgroundImage: `url(${facialImg})`}}>
        <h1>Glow Like Never Before</h1>
        <p>Professional beauty & hair services that make you look and feel your absolute best</p>
        <button onClick={() => {const section = document.querySelector('#contact'); 
          if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
          }
        }}>Book Appointment</button>
      </section>

      <section className="services" id="services">
        <h2>Our Services</h2>
        <div className="service-cards">
          <div className="card">Hair Styling</div>
          <div className="card">Facial Treatment</div>
          <div className="card">Bridal Makeup</div>
        </div>
      </section>

      <section className="about" id="about">
        <h2>About Us</h2>
        <p>We are a premium salon offering top quality beauty services. Our expert team ensures you leave feeling confident and beautiful.</p>
      </section>

      <section className="contact" id="contact">
        <h2>Book an Appointment</h2>
        <p>Call us or visit us today!</p>
        <p>Phone: +91xxxxxxxxxx</p>
        <p>Location: Jaipur, Rajasthan</p>
        <button onClick={() => window.location.href = 'tel:+91xxxxxxxxxx'}>Call Now</button>
        <a href="https://wa.me/911234567890"
        target="_blank">
          <button>Chat on WhatsApp</button>
        </a>
      </section>

      <footer className="footer">
        <p>© 2026 Luxury Salon. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;