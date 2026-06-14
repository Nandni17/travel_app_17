import "../index.css";

function Services() {
  return (
    <section className="services">
      <div className="container">
        <h2 className="title">Our Services</h2>
        <p className="subtitle">
          Everything you need for a perfect travel experience in one place
        </p>

        <div className="grid">
          <div className="card">
            <h3>✈️ Flight Booking</h3>
            <p>Book domestic and international flights at best prices.</p>
          </div>

          <div className="card">
            <h3>🏨 Hotel Reservation</h3>
            <p>Luxury hotels, budget stays, and resorts with instant booking.</p>
          </div>

          <div className="card">
            <h3>🚗 Transport Services</h3>
            <p>Rent cars, taxis, and airport transfers easily.</p>
          </div>

          <div className="card">
            <h3>🗺️ Tour Packages</h3>
            <p>Guided and custom tours for all travelers.</p>
          </div>

          <div className="card">
            <h3>🏝️ Holiday Deals</h3>
            <p>Discounted holiday packages for best destinations.</p>
          </div>

          <div className="card">
            <h3>🛡️ Travel Insurance</h3>
            <p>Safe and secure travel insurance plans.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;