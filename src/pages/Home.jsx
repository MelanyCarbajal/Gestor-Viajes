import React from "react";
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <div>
      <Navbar />
      <div className="text-center mt-10">
        <h1 className="text-4xl font-bold mb-4">Gestor de viajes</h1>
        <p className="text-lg">Vista principal</p>
      </div>
    </div>
  );
};

export default Home;
