import React, { useState, useEffect } from "react";
import axios from "axios";

const UserTable = () => {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/myuser/usuarios/")
      .then((response) => {
        setUsuarios(response.data);
      })
      .catch((error) => {
        console.error("Error al obtener los usuarios:", error);
      });
  }, []);

  return (
    <div className="container mx-auto mt-8">
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2">ID</th>
            <th className="border border-gray-300 px-4 py-2">Nombre</th>
            <th className="border border-gray-300 px-4 py-2">Apellido</th>
            <th className="border border-gray-300 px-4 py-2">Dirección</th>
            <th className="border border-gray-300 px-4 py-2">
              Correo Electrónico
            </th>
            <th className="border border-gray-300 px-4 py-2">Teléfono</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id} className="text-center">
              <td className="border border-gray-300 px-4 py-2">{usuario.id}</td>
              <td className="border border-gray-300 px-4 py-2">
                {usuario.nombre}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {usuario.apellido}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {usuario.direccion}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {usuario.correo_electronico}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {usuario.telefono}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
