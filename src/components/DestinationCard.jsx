function DestinationCard({ name, image, location, price, description }) {
  return (
    <div className="card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{location}</p>
      <p>{description}</p>
      <p className="price">{price}</p>
    </div>
  );
}

export default DestinationCard;