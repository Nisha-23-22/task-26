// Reusable card: everything it shows comes from props.
function Card({ image, title, description }) {
  return (
    <div className="card">
      <div className="card-inner">
        <img src={image} alt={title} className="card-image" />
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
      </div>
    </div>
  )
}

export default Card
