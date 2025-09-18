import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { sampleDataForProperties as propertyListData } from "../utils/sampleDataForProperties";
import PropertyCard from "../components/propertiesCard";
import { Property } from "../utils/types";

const PropertyList = () => {
  const [properties] = useState<Property[]>(propertyListData);
  const [query, setQuery] = useState<string>("");
  const [minBedrooms, setMinBedrooms] = useState<number>(0);
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  const filterProperty = useMemo(() => {
    let result = [...properties];

    if (query.trim()) {
      result = result.filter((property) =>
        property.title.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (minBedrooms > 0) {
      result = result.filter((p) => p.bedrooms >= minBedrooms);
    }

    result.sort((a, b) => (sortAsc ? a.price - b.price : b.price - a.price));

    return result;
  }, [properties, query, minBedrooms, sortAsc]);

  return (
    <div>
      <div className="user-actions-wrapper">
        <div className="form-field">
          <label>Search Property</label>
          <input
            type="text"
            placeholder="Search properties..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label>Min Bedrooms</label>
          <select
            value={minBedrooms}
            onChange={(e) => setMinBedrooms(Number(e.target.value))}
          >
            <option value={0}>Any</option>
            <option value={1}>1+</option>
            <option value={2}>2+</option>
            <option value={3}>3+</option>
            <option value={4}>4+</option>
          </select>
        </div>
        <div className="form-field">
          <label>Sort by price</label>
          <select
            value={sortAsc ? "asc" : "desc"}
            onChange={(e) => setSortAsc(e.target.value === "asc")}
          >
            <option value="asc">Low to High</option>
            <option value="desc">High to Low</option>
          </select>
        </div>
      </div>
      <div className="property-card-holders">
        {filterProperty && filterProperty?.length > 0 ? (
          filterProperty?.map((p: Property) => (
            <Link key={p.id} to={`/property/${p.id}`} className="card-link">
              <PropertyCard property={p} />
            </Link>
          ))
        ) : (
          <p>No properties found. Try adjusting your filters.</p>
        )}
      </div>
    </div>
  );
};

export default PropertyList;
