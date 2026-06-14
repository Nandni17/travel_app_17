import { useState } from "react";

function Booking() {
  const [form, setForm] = useState({
    name: "",
    destination: "",
    date: "",
    people: "",
    budget: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Booking Confirmed!");
    console.log(form);
  };

  return (
    <section className="booking-section">
      <div className="booking-container">

        <h2 className="booking-title">Book Your Dream Trip</h2>
        <p className="booking-subtitle">
          Plan your journey with ease and comfort
        </p>

        <form className="booking-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <input
              name="name"
              placeholder="Your Name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              name="destination"
              placeholder="Destination"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="date"
              name="date"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="number"
              name="people"
              placeholder="Number of People"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              name="budget"
              placeholder="Budget (e.g. $500)"
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-book">
            Book Now 
          </button>

        </form>

      </div>
    </section>
  );
}

export default Booking;