function Contact() {
  return (
    <section className="contact-section">
      <div className="contact-container">

        <h2 className="contact-title">Get In Touch </h2>
        <p className="contact-subtitle">
          We’d love to help you plan your next adventure
        </p>

        <form className="contact-form">

          <div className="form-group">
            <input type="text" placeholder="Your Name" required />
          </div>

          <div className="form-group">
            <input type="email" placeholder="Your Email" required />
          </div>

          <div className="form-group">
            <input type="text" placeholder="Subject" />
          </div>

          <div className="form-group">
            <textarea placeholder="Your Message..." rows="5"></textarea>
          </div>

          <button type="submit" className="btn-submit">
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}

export default Contact;