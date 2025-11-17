import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-green-500 p-4 text-white flex gap-4">
      <Link to="/">Inicio</Link>
      <Link to="/about">Acerca de</Link>
      <Link to="/services">Servicios</Link>
      <Link to="/contact">Contacto</Link>
      <Link to="/login">Iniciar Sesión</Link>
    </nav>
  );
};

export default Navbar;
