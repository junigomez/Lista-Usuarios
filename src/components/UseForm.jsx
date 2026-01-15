import React, { useState } from "react";

const CreateUser = () => {
  const [userData, setUserData] = useState({
    nombre: "",
    apellido: "",
    direccion: "",
    correo_electronico: "",
    telefono: "",
  });

  const [confirmationMessage, setConfirmationMessage] = useState("");
  const [errorMessages, setErrorMessages] = useState({
    nombre: "",
    apellido: "",
    correo_electronico: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let hasErrors = false;
    let newErrorMessages = { nombre: "", apellido: "", correo_electronico: "" };

    if (!userData.nombre) {
      newErrorMessages.nombre = "El nombre es obligatorio.";
      hasErrors = true;
    }

    if (!userData.apellido) {
      newErrorMessages.apellido = "El apellido es obligatorio.";
      hasErrors = true;
    }

    if (!userData.correo_electronico) {
      newErrorMessages.correo_electronico =
        "El correo electrónico es obligatorio.";
      hasErrors = true;
    }

    setErrorMessages(newErrorMessages);

    if (hasErrors) {
      return;
    }

    try {
      console.log("Enviando datos al servidor:", userData);
      const response = await fetch(
        "http://127.0.0.1:8000/api/myuser/usuarios/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        }
      );

      console.log("Respuesta de la API:", response);

      if (response.ok) {
        setConfirmationMessage("Usuario creado con éxito!");
        setUserData({
          nombre: "",
          apellido: "",
          direccion: "",
          correo_electronico: "",
          telefono: "",
        });
      } else {
        setConfirmationMessage("Hubo un error al crear el usuario.");
      }
    } catch (error) {
      console.error("Error:", error);
      setConfirmationMessage("Hubo un error al crear el usuario.");
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl mb-4 font-semibold">Crear nuevo usuario</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Nombre</label>
          <input
            type="text"
            name="nombre"
            id="name"
            value={userData.nombre}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md"
          />
          {errorMessages.nombre && (
            <p className="text-red-500 text-sm">{errorMessages.nombre}</p>
          )}
        </div>

        <div>
          <label className="block font-medium">Apellido</label>
          <input
            type="text"
            name="apellido"
            value={userData.apellido}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md"
          />
          {errorMessages.apellido && (
            <p className="text-red-500 text-sm">{errorMessages.apellido}</p>
          )}
        </div>

        <div>
          <label className="block font-medium">Dirección</label>
          <input
            type="text"
            name="direccion"
            value={userData.direccion}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block font-medium">Correo Electrónico</label>
          <input
            type="email"
            name="correo_electronico"
            value={userData.correo_electronico}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md"
          />
          {errorMessages.correo_electronico && (
            <p className="text-red-500 text-sm">
              {errorMessages.correo_electronico}
            </p>
          )}
        </div>

        <div>
          <label className="block font-medium">Teléfono</label>
          <input
            type="text"
            name="telefono"
            value={userData.telefono}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-blue-500 text-white rounded-md mt-4 hover:bg-blue-600 transition duration-200"
          id="crear-usuario"
          name="btn-crear"
        >
          Crear Usuario
        </button>
      </form>

      {confirmationMessage && (
        <div
          className={`mt-6 p-4 rounded-md shadow-md ${
            confirmationMessage.includes("error")
              ? "bg-red-500 text-white"
              : "bg-green-500 text-white"
          }`}
        >
          {confirmationMessage}
        </div>
      )}
    </div>
  );
};

export default CreateUser;
