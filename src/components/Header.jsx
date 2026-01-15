import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-blue-600 text-white p-4">
      <nav className="container mx-auto flex justify-between">
        <h1 className="text-2xl font-bold">Estudiantes Unimayor</h1>
        <div className="flex space-x-4">
          <Link to="/routes/user" className="hover:text-blue-200" id="user">
            Usuarios
          </Link>
          <Link
            to="/routes/crearUsuario"
            className="hover:text-blue-200"
            id="create_user"
          >
            Crear Usuarios
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
