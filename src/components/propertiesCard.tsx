import { Property } from "../utils/types";

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  return (
    <div className="card-item">
      <div className="image-wrap">
        <img src={property.image} alt="" />
      </div>
      <div className="property-info">
        <h3 className="title">{property.title}</h3>
        <div className="summary">
          <span className="key">Price:</span>
          <span className="value">${property.price}</span>
        </div>
        <div className="summary">
          <span className="key">Bedrooms:</span>
          <span className="value">{property.bedrooms}</span>
        </div>
        <div className="summary">
          <span className="key">Location:</span>
         <span className="value">{property.location}</span>
        </div>
        
      </div>
    </div>
  );
};

export default PropertyCard;
