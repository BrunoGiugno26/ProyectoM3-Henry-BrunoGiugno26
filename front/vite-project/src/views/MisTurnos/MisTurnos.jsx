// front/vite-project/src/views/MisTurnos/MisTurnos.jsx
import { useEffect, useState, useCallback } from "react"; // <-- ¡CAMBIO 1: Importa useCallback!
import { useNavigate } from "react-router-dom"; 
import Styles from "./Misturnos.module.css";
import Turno from "../../components/Turno/Turno.jsx"; 
import NoHayTurnos from "../../components/NoHayTurnos/NoHayTurnos.jsx"; 
import axios from "axios";

// Recibe userId, refreshAppointments y setRefreshAppointments como props
export default function MisTurnos({ userId, refreshAppointments, setRefreshAppointments }) { 
    const navigate = useNavigate();
    const [turnos, setTurnos] = useState([]); 
    const [loading, setLoading] = useState(true); 
    const [error, setError] = useState(null); 

    // <-- ¡CAMBIO 2: fetchAppointments ahora está envuelta en useCallback!
    const fetchAppointments = useCallback(async () => {
        setLoading(true); 
        setError(null); 
        try {
            // navigate es una dependencia para useCallback si se usa dentro
            if (!userId) { 
                navigate('/login', { replace: true });
                return;
            }

            const storedAppointments = localStorage.getItem('appointments');
            
            // refreshAppointments y setRefreshAppointments son dependencias para useCallback
            if (refreshAppointments || !storedAppointments) {
                console.log("Cargando turnos desde el backend...");
                const response = await axios.get(`http://localhost:3000/users/${userId}`); 
                
                let fetchedAppointments = [];
                if (response.data && response.data.data && Array.isArray(response.data.data.appointments)) {
                    fetchedAppointments = response.data.data.appointments;
                } 
                else if (response.data && Array.isArray(response.data.appointments)) {
                    fetchedAppointments = response.data.appointments;
                } else {
                    console.warn("La estructura de la respuesta del backend no contiene un array de turnos esperado.");
                }
                
                localStorage.setItem('appointments', JSON.stringify(fetchedAppointments));
                setTurnos(fetchedAppointments);
                setRefreshAppointments(false); 
                
            } else {
                console.log("Cargando turnos desde localStorage...");
                setTurnos(JSON.parse(storedAppointments));
            }

        } catch (err) {
            console.error("Error al obtener turnos:", err);
            setError("Error al cargar tus turnos. Por favor, inténtalo de nuevo.");
            setTurnos([]); 
        } finally {
            setLoading(false); 
        }
    }, [userId, refreshAppointments, navigate, setRefreshAppointments]); 
    // <-- ¡CAMBIO 3: Dependencias de useCallback!
    // Incluye todas las variables (props o setters de estado) que fetchAppointments usa del scope exterior.

    // <-- ¡CAMBIO 4: El useEffect ahora solo depende de fetchAppointments!
    useEffect(() => {
        fetchAppointments(); 
    }, [fetchAppointments]); 

    // --- Lógica para Cancelar Turnos (Actividad 03) ---
    const handleCancelAppointment = async (appointmentId) => {
        if (!window.confirm('¿Estás seguro de que quieres cancelar este turno? Esta acción no se puede deshacer.')) {
            return;
        }

        try {
            const response = await axios.put(`http://localhost:3000/appointments/cancel/${appointmentId}`);
            
            if (response.status === 200) { 
                alert('Turno cancelado con éxito.');
                setRefreshAppointments(true); 
            } else {
                setError('Error al cancelar el turno. Por favor, inténtelo de nuevo.');
            }
        } catch (err) {
            console.error('Error al cancelar turno:', err.response?.data || err.message);
            setError(`Error al cancelar el turno: ${err.response?.data?.message || 'Problema de conexión.'}`);
        }
    };

    if (loading) {
        return (
            <div className={Styles.contenedor}>
                <h1 className={Styles.loadingMessage}>Cargando tus turnos...</h1>
            </div>
        );
    }

    if (error) {
        return (
            <div className={Styles.contenedor}>
                <h1 className={Styles.errorMessage}>{error}</h1>
            </div>
        );
    }

    return (
        <div className={Styles.contenedor}>
            <div className={Styles.contenedorH1}>
                <h1>💇 Mis turnos</h1>
            </div>

            <div className={Styles.containerTurnos}>
                {turnos.length > 0 ? ( 
                    turnos.map((turno) => ( 
                        <Turno
                            key={turno.id} 
                            id={turno.id}
                            date={turno.date}
                            time={turno.time}
                            status={turno.status}
                            description={turno.description} 
                            onCancel={handleCancelAppointment} 
                        />
                    ))
                ) : ( 
                    <NoHayTurnos /> 
                )}
            </div>
        </div>
    );
}

