import React from "react";
import { GiWallet } from "react-icons/gi";
import { MdOutlineLocalLaundryService } from "react-icons/md";
import "./OtherCharges.css";

const OtherCharges = () => {
  return (
    <section id="other-charges" className="other-charges-section">
      <div className="section-card">
        <div className="section-title">Other Charges</div>
        <div className="section-items">
          <div className="section-item">
            <div className="item-icon">
              <GiWallet size={24} />
            </div>
            <div>
              <div className="item-label">Deposit Amount</div>
              <div className="item-detail">₹6000</div>
            </div>
          </div>
          <div className="section-item">
            <div className="item-icon">
              <MdOutlineLocalLaundryService size={24} />
            </div>
            <div>
              <div className="item-label">Laundry</div>
              <div className="item-detail">Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OtherCharges;
