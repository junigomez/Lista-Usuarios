import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";
import CreateUser from "./Pages/crearusuarios/CreateUser";
import Users from "./Pages/usuarios/Users";
import RoutesUser from "./routes/RoutesUser";
import Header from "./components/Header";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/user" />} />

        <Route path="/user" element={<Users />} />
        <Route path="/crearUsuario" element={<CreateUser />} />
        <Route path="/routes/*" element={<RoutesUser />} />
      </Routes>
    </Router>
  );
}

export default App;
