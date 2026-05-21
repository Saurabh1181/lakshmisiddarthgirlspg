import React from "react";
import {
  MdOutlineRule,
  MdOutlineDoorFront,
  MdSmokingRooms,
  MdLocalBar,
  MdOutlineHeadphones,
  MdCheckCircle,
  MdCancel,
  MdLocalDining,
  MdOutlineLocalDining,
} from "react-icons/md";
import { HiOutlineUser } from "react-icons/hi";
import { GiPartyPopper } from "react-icons/gi";
import { FaVenusMars } from "react-icons/fa";
import "./HouseRules.css";

const rules = [
  {
    icon: <MdOutlineRule size={24} />,
    label: "Notice Period",
    detail: "1 Month",
  },
  {
    icon: <MdOutlineDoorFront size={24} />,
    label: "Gate Closing Time",
    detail: "10 PM To 11 PM",
  },
  {
    icon: <HiOutlineUser size={24} />,
    label: "Visitor Entry",
    detail: "Allowed",
    status: true,
  },
  {
    icon: <MdOutlineLocalDining size={24} />,
    label: "Non-Veg Food",
    detail: "Not Allowed",
    status: false,
  },
  {
    icon: <FaVenusMars size={24} />,
    label: "Opposite Gender",
    detail: "Not allowed",
    status: false,
  },
  {
    icon: <MdSmokingRooms size={24} />,
    label: "Smoking",
    detail: "Not allowed",
    status: false,
  },
  {
    icon: <MdLocalBar size={24} />,
    label: "Drinking",
    detail: "Not allowed",
    status: false,
  },
  {
    icon: <MdOutlineHeadphones size={24} />,
    label: "Loud music",
    detail: "Not Allowed",
    status: false,
  },
  {
    icon: <GiPartyPopper size={24} />,
    label: "Party",
    detail: "Not Allowed",
    status: false,
  },
];

const HouseRules = () => {
  return (
    <section id="house-rules" className="house-rules-section">
      <div className="section-card">
        <div className="section-title">House Rules</div>
        <div className="section-items">
          {rules.map((rule) => (
            <div className="section-item" key={rule.label}>
              <div className="item-icon">{rule.icon}</div>
              <div className="item-content">
                <div className="item-label">{rule.label}</div>
                <div className="item-detail-row">
                  <span className="item-detail">{rule.detail}</span>
                  {rule.status !== undefined && (
                    <span className={`status-icon ${rule.status ? "allowed" : "forbidden"}`}>
                      {rule.status ? <MdCheckCircle size={18} /> : <MdCancel size={18} />}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HouseRules;
