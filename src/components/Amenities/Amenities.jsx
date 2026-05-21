import React from "react";
import {
  FiWifi,
  FiBattery,
  FiSmartphone,
  FiBatteryCharging,
  FiPhone,
} from "react-icons/fi";
import { BiFridge, BiCamera } from "react-icons/bi";
import { GiWashingMachine, GiWaterDrop, GiPoliceOfficerHead } from "react-icons/gi";

const amenities = [
  { label: "Wifi", icon: <FiWifi size={28} /> },
  { label: "Power Backup", icon: <FiBatteryCharging size={28} /> },
  { label: "Parking", icon: <FiSmartphone size={28} /> },
  { label: "2-Wheeler Parking", icon: <FiBattery size={28} /> },
  { label: "Laundry", icon: <GiWashingMachine size={28} /> },
  { label: "Fridge", icon: <BiFridge size={28} /> },
  { label: "Water Cooler RO", icon: <GiWaterDrop size={28} /> },
  { label: "Microwave", icon: <FiPhone size={28} /> },
  { label: "CCTV", icon: <BiCamera size={28} /> },
];

const Amenities = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Common Area and Amenities (9)</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {amenities.map((a) => (
            <div key={a.label} className="flex flex-col items-center text-center p-4">
              <div className="flex items-center justify-center w-16 h-16 bg-gray-50 rounded-full mb-3 text-red-500">
                {a.icon}
              </div>
              <div className="text-sm text-gray-600">{a.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Amenities;
