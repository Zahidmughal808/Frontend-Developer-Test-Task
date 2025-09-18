import { Link, useParams } from "react-router-dom";
import { sampleDataForProperties } from "../utils/sampleDataForProperties";

export default function PropertyDetails() {
  const propertyList = sampleDataForProperties();

  const { id } = useParams();
  const propertyId = Number(id);
  const property = propertyList?.find((p: any) => p.id === propertyId);

  if (!property) {
    return <p>Property not found.</p>;
  }

  return (
    <div>
      <button type="button" className="back-btn">
        <Link to="/" className="back">
          Back to listings
        </Link>
      </button>
      <div className="property-details-page">
        <h1 className="title">Property Details</h1>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Price</th>
              <th>Bedrooms</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{property.id}</td>
              <td>{property.title}</td>
              <td>{property.price}</td>
              <td>{property.bedrooms}</td>
              <td>{property.location}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
