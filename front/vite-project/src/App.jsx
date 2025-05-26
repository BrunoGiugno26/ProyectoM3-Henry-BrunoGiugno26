// front/vite-project/src/App.jsx
import './App.css';
import { Routes, Route } from 'react-router-dom';

// Importa todos tus componentes de vista, asegurándote que las rutas sean correctas
import Navbar from './components/Navbar/Navbar'; // ¡Importa la Navbar aquí!
import Home from './views/Home/Home';
import Register from './views/Register/Register';
import Login from './views/Login/Login';
import MisTurnos from './views/MisTurnos/MisTurnos'; // Descomenta si lo tienes, o comenta si no.


function App() {
  return (
    <div className="app-background-container">
      {/* ACTIVIDAD 04: La Navbar se muestra en todas las vistas porque está fuera de <Routes> */}
      <Navbar />

      {/* ACTIVIDAD 02 y 03: Aquí defines tus rutas con Routes y Route */}
      <Routes>
        {/* Ruta principal - para el componente Home */}
        <Route path="/" element={<Home />} />

        {/* Ruta para el formulario de registro */}
        <Route path="/register" element={<Register />} />

        {/* Ruta para el formulario de login */}
        <Route path="/login" element={<Login />} />

        {/* Ruta para Mis Turnos (descomenta si tienes este componente y la ruta es correcta) */}
        <Route path="/turnos" element={<MisTurnos />} />

        {/* Opcional: Puedes añadir una ruta para manejar URLs no encontradas (404) */}
        {/* <Route path="*" element={<h2>404 Not Found</h2>} /> */}

      </Routes>
    </div>
  );
}

export default App;
