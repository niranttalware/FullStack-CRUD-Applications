import React from "react";
import "./App.css";
import AddUser from "./components/AddUser";
import NearbyUsers from "./components/NearByUser";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 text-gray-800 p-6 font-sans">
      <h1 className="text-3xl font-bold mb-6 text-center">
        📍 Nearby Users Finder
      </h1>
      <AddUser />
      <hr className="my-6 border-gray-300" />
      <NearbyUsers />
    </div>
  );
}

export default App;
