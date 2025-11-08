import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import "./product.css";

const Product = () => {

    // activeTab by default is set to active
  const [activeTab, setActiveTab] = useState("active"); // setting the active tab to active
  const handleTabClick = (tab) => { // function to handle the tab click
    setActiveTab(tab); // setting the active tab to the tab that was clicked
  };
  return (
    <div className="product-container">
      <div>
        <p className="return-btn">
          <FaArrowLeft /> Go Back
        </p>
        <h2>Appointments</h2>
        <div className="appointment-tabs">
            {/* items for the tabs */}
            {/* if the active tab is active, then the class item-active is applied */}
          <p className={activeTab === "active" ? "item-active" : ""} onClick={() => handleTabClick("active")}>Upcoming Appointments</p> 
          {/* if the active tab is past, then the class item-past is applied */}
          <p className={activeTab === "past" ? "item-past" : ""} onClick={() => handleTabClick("past")}>Past Appointments</p> 
        </div>
      </div>

      
    </div>
  );
};

export default Product;
