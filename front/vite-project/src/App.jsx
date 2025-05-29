// front/vite-project/src/App.jsx
import './App.css';
import { Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

// Importa todos tus componentes de vista
import Navbar from './components/Navbar/Navbar';
import Home from './views/Home/Home';
import Register from './views/Register/Register';
import Login from './views/Login/Login';
import MisTurnos from './views/MisTurnos/MisTurnos';
import AgendarTurno from './views/AgendarTurno/AgendarTurno';
import NotFound from './components/NotFound/NotFound';

function App() {
    const location = useLocation();
    const navigate = useNavigate();

    const [isNotFound, setNotFound] = useState(false);

    const [user, setUser] = useState(() => {
        try {
            const userJson = localStorage.getItem('user');
            return userJson ? JSON.parse(userJson) : null;
        } catch (error) {
            console.error("Error parsing user from localStorage:", error);
            return null;
        }
    });

    // --- NUEVO ESTADO PARA CONTROLAR EL REFRESCO DE TURNOS ---
    const [refreshAppointments, setRefreshAppointments] = useState(false); 
    // Cuando este estado sea true, MisTurnos sabrá que debe recargar del backend.
    // Lo ponemos en false por defecto, y se activa cuando se agende o cancele.

    const userId = user ? user.id : null;

    useEffect(() => {
        const knownRoutes = ["/", "/login", "/register", "/misturnos", "/agendarturno"]; 

        if (!knownRoutes.includes(location.pathname)) {
            setNotFound(true);
        } else {
            setNotFound(false);
        }

        if (user && (location.pathname === "/login" || location.pathname === "/register")) {
            navigate("/", { replace: true }); 
        } 
    }, [location.pathname, user, navigate]);


    return (
        <div className="app-background-container">
            {!isNotFound && <Navbar user={user} setUser={setUser} />} 

            <Routes>
                <Route 
                    path="/" 
                    element={user ? <Home /> : <Navigate to="/login" replace />} 
                /> 

                <Route path="/login" element={<Login setUser={setUser} />} /> 
                <Route path="/register" element={<Register />} />

                <Route 
                    path="/misturnos" 
                    element={
                        userId 
                        ? <MisTurnos 
                            userId={userId} 
                            refreshAppointments={refreshAppointments} // PASAMOS EL ESTADO
                            setRefreshAppointments={setRefreshAppointments} // PASAMOS EL SETTER
                        /> 
                        : <Navigate to="/login" replace />} 
                />
                <Route
                    path="/agendarturno"
                    element={
                        user 
                        ? <AgendarTurno 
                            setRefreshAppointments={setRefreshAppointments} // PASAMOS EL SETTER AQUI TAMBIEN
                        /> 
                        : <Navigate to="/login" replace />}
                />

                <Route path="*" element={<NotFound />} />
            </Routes>
        </div>
    );
}

export default App;
