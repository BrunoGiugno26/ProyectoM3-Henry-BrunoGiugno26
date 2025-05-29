// front/vite-project/src/views/AgendarTurno/AgendarTurno.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Styles from './AgendarTurno.module.css';

// Recibe setRefreshAppointments como prop
export default function AgendarTurno({ setRefreshAppointments }) {
    const navigate = useNavigate();
    const [turnoData, setTurnoData] = useState({
        date: '',
        time: '',
        userId: '',
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const userString = localStorage.getItem('user');
        if (userString) {
            try {
                const user = JSON.parse(userString);
                if (!user || !user.id) {
                    navigate('/login');
                    return;
                }
                setTurnoData(prevData => ({
                    ...prevData,
                    userId: user.id
                }));
            } catch (e) {
                console.error("Error al parsear el usuario desde localStorage:", e);
                navigate('/login');
            }
        } else {
            navigate('/login');
        }
    }, [navigate]);

    // --- FUNCIÓN VALIDATE MODIFICADA ---
    const validate = (data) => {
        const newErrors = {};
        const now = new Date();
        const today = now.toISOString().split('T')[0]; // Fecha actual YYYY-MM-DD

        // Validaciones básicas de campos obligatorios
        if (!data.date) {
            newErrors.date = 'La fecha es obligatoria.';
        }
        if (!data.time) {
            newErrors.time = 'La hora es obligatoria.';
        }

        // Validación: Fecha no puede ser pasada (MANTENER ESTA VALIDACIÓN BÁSICA)
        if (data.date && data.date < today) {
            newErrors.date = 'No puedes agendar turnos en fechas pasadas.';
        }

        // Validación: Restringir fechas futuras demasiado lejanas (MANTENER ESTA VALIDACIÓN BÁSICA)
        const maxDate = new Date();
        maxDate.setFullYear(now.getFullYear() + 1); // Turnos hasta 1 año en el futuro
        const maxDateString = maxDate.toISOString().split('T')[0];

        if (data.date && data.date > maxDateString) {
            newErrors.date = `No puedes agendar turnos más allá del ${new Date(maxDateString).toLocaleDateString('es-ES')}.`;
        }
        
        // --- ELIMINADAS LAS VALIDACIONES DE 24 HORAS Y RANGO HORARIO COMERCIAL DEL FRONTEND ---
        // Esas validaciones ahora son responsabilidad exclusiva del backend.

        return newErrors;
    };
    // --- FIN DE LA FUNCIÓN VALIDATE MODIFICADA ---

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newTurnoData = { ...turnoData, [name]: value };
        setTurnoData(newTurnoData);
        setErrors(validate(newTurnoData)); 
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validate(turnoData); // Ejecuta validaciones básicas del frontend para mostrar mensajes
        setErrors(validationErrors);

        // --- MANEJO DE ENVÍO MODIFICADO ---
        // La petición SIEMPRE se envía al backend si las validaciones BÁSICAS del frontend pasan.
        // Si las validaciones BÁSICAS (campos vacíos, fechas pasadas, fechas muy lejanas) NO pasan,
        // el frontend detiene la petición aquí, mostrando el error correspondiente.
        if (Object.keys(validationErrors).length === 0) { 
            try {
                const response = await axios.post('http://localhost:3000/appointments/schedule', {
                    date: turnoData.date,
                    time: turnoData.time,
                    userId: turnoData.userId
                });
                
                console.log('Turno creado con éxito:', response.data);
                alert('Turno agendado con éxito!');
                
                setRefreshAppointments(true); 

                navigate('/misturnos'); 
                
                setTurnoData({ date: '', time: '', userId: turnoData.userId });
            } catch (error) {
                // Este catch atrapará el error si el backend RECHAZA la petición
                // (ej. por validación de rango horario o 24h de anticipación).
                console.error('Error al agendar el turno (desde backend):', error.response?.data || error.message);
                
                // Muestra el alert al usuario con el error que viene del backend.
                if (error.response && error.response.data && error.response.data.message) {
                    alert(`Error al agendar el turno: ${error.response.data.message}`);
                } else {
                    alert('Hubo un problema al agendar el turno. Intenta de nuevo.');
                }
            }
        } else {
            // Si las validaciones BÁSICAS del frontend fallan, se muestra este alert.
            alert('Por favor, corrige los errores en el formulario antes de agendar.');
        }
    };
    // --- FIN DEL MANEJO DE ENVÍO MODIFICADO ---

    return (
        <div className={Styles.container}>
            <form className={Styles.form} onSubmit={handleSubmit}>
                <h1 className={Styles.title}>Agendar Nuevo Turno</h1>
                <div className={Styles.formGroup}>
                    <label htmlFor="date" className={Styles.label}>Fecha:</label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        value={turnoData.date}
                        onChange={handleChange}
                        className={Styles.input}
                        required
                    />
                    {errors.date && <p className={Styles.error}>{errors.date}</p>}
                </div>
                <div className={Styles.formGroup}>
                    <label htmlFor="time" className={Styles.label}>Hora:</label>
                    <input
                        type="time"
                        id="time"
                        name="time"
                        value={turnoData.time}
                        onChange={handleChange}
                        className={Styles.input}
                        required
                    />
                    {errors.time && <p className={Styles.error}>{errors.time}</p>}
                </div>
                <button type="submit" className={Styles.button}>Agendar Turno</button>
            </form>
        </div>
    );
}