
// front/vite-project/src/App.jsx
import './App.css';

// Importa los nuevos componentes desde sus respectivas carpetas
import Register from './views/Register/Register'; // Importación correcta
import Login from './views/Login/Login';         // Importación correcta

// Puedes comentar tus componentes existentes por ahora para enfocarte en Register y Login
// import Home from './views/Home/Home';
// import MisTurnos from './views/MisTurnos/MisTurnos';

function App() {
  return (
    <div className="app-background-container">
      {/* Muestra los nuevos componentes */}
      <Register />
      <Login />

      {/* Si quieres seguir viendo Home y MisTurnos, puedes descomentarlos,
          pero por ahora es mejor centrarse en los formularios de autenticación.
      */}
      {/* <Home /> */}
      {/* <MisTurnos /> */}
    </div>
  );
}

export default App;
