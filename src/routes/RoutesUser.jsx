import React from "react";
import { Routes, Route } from "react-router-dom";
import Users from "../Pages/usuarios/Users";
import CreateUser from "../Pages/crearusuarios/CreateUser";

const RoutesUser = () => {
  return (
    <div className="container mx-auto p-4">
      <Routes>
        <Route path="/user" element={<Users />} />
        <Route path="/crearUsuario" element={<CreateUser />} />
      </Routes>
    </div>
  );
};

export default RoutesUser;
