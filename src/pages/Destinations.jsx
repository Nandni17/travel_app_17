import { destinations } from "../data/destinations";
import DestinationCard from "../components/DestinationCard";
// import "../App.css";


function Destinations() {
  return (
    <div className="page-container">
      <h2 className="page-title">All Destinations</h2>

      <div className="card-grid">
        {destinations.map((place) => (
          <DestinationCard key={place.id} {...place} />
        ))}
      </div>
    </div>
  );
}

export default Destinations;