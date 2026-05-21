import React from "react";
import { MdOutlineRestaurantMenu, MdOutlineKitchen } from "react-icons/md";
import "./FoodKitchen.css";

const FoodKitchen = () => {
  return (
    <section id="food-kitchen" className="food-kitchen-section">
      <div className="section-card">
        <div className="section-title">Food and Kitchen</div>
        <div className="section-items">
          <div className="section-item">
            <div className="item-icon">
              <MdOutlineRestaurantMenu size={24} />
            </div>
            <div>
              <div className="item-label">Meals provided</div>
              <div className="item-detail">Pure-Veg</div>
            </div>
          </div>
          <div className="section-item">
            <div className="item-icon">
              <MdOutlineKitchen size={24} />
            </div>
            <div>
              <div className="item-label">Fridge</div>
              <div className="item-detail">Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FoodKitchen;
