import React, { useState } from "react";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("orders");

  return (
   <>
   <Navbar/>
    <div className="flex min-h-screen">
      
      {/* Sidebar */}
      <div className="w-1/5 bg-gray-100 p-5">
        <h2 className="font-bold text-xl mb-5">Fasto Dashboard</h2>
        <ul>
          <li onClick={() => setActiveTab("orders")} className="cursor-pointer mb-2">Orders</li>
          <li onClick={() => setActiveTab("create")} className="cursor-pointer mb-2">Create Order</li>
          <li onClick={() => setActiveTab("tracking")} className="cursor-pointer mb-2">Tracking</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="w-4/5 p-5">
        {activeTab === "orders" && <div>Orders List Here</div>}
        {activeTab === "create" && <div>Create Order Form Here</div>}
        {activeTab === "tracking" && <div>Tracking Details Here</div>}
      </div>
    </div>

   </>
  );
};

export default Dashboard;
