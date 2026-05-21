import React from "react";
import "./LocationMap.css";

const LocationMap = () => {
  return (
    <section id="location" className="location-section">
      <div className="innerWidth paddings location-container">
        <div className="location-header">
          <span className="orangeText">Our Location</span>
          <h2 className="primaryText">Find us easily on the map</h2>
          <p className="secondaryText">
            Use the map below to view our exact location and open it in Google
            Maps for directions.
          </p>
        </div>

        <div className="map-frame-wrapper">
          <iframe
            title="location-map"
            src="https://www.google.com/maps?q=lakshmi%20siddharth%20girls%20pg&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <div className="map-actions">
          <a
            href="https://www.google.com/maps/search/?api=1&query=lakshmi+siddharth+girls+pg"
            target="_blank"
            rel="noreferrer"
            className="button"
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;
