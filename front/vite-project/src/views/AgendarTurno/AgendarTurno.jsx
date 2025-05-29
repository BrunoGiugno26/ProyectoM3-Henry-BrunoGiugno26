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
    const [generalError, setGeneralError] = useState(''); // Estado para error general del formulario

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

    const validate = (data) => {
        const newErrors = {};
        const now = new Date();
        const today = now.toISOString().split('T')[0]; // Fecha actual YYYY-MM-DD

        // Validaciones generales de campos obligatorios
        if (!data.date) {
            newErrors.date = 'La fecha es obligatoria.';
        }
        if (!data.time) {
            newErrors.time = 'La hora es obligatoria.';
        }

        // Validación 1: Fecha no puede ser pasada
        if (data.date && data.date < today) {
            newErrors.date = 'No puedes agendar turnos en fechas pasadas.';
        }

        // Validación 2: Turnos con al menos 24 horas de anticipación
        if (data.date && data.time) {
            const [selectedYear, selectedMonth, selectedDay] = data.date.split('-').map(Number);
            const [selectedHour, selectedMinute] = data.time.split(':').map(Number);

            const selectedDateTime = new Date(Date.UTC(selectedYear, selectedMonth - 1, selectedDay, selectedHour, selectedMinute));
            const twentyFourHoursFromNow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
            
            if (selectedDateTime <= twentyFourHoursFromNow) {
                newErrors.time = 'Los turnos deben agendarse con al menos 24h de anticipación.';
            }
        }

        // Validación 3: Rango horario comercial (8:00 AM a 6:00 PM / 18:00 PM)
        // Solo valida el rango si no hay ya un error de hora por anticipación
        if (data.time && !newErrors.time) { 
            const [hour, minute] = data.time.split(':').map(Number);
            
            const minHour = 8;  // 8:00 AM
            const maxHour = 18; // 6:00 PM (18:00)

            if (hour < minHour || hour > maxHour || (hour === maxHour && minute > 0) ) {
                newErrors.time = `Los turnos solo se pueden agendar entre las ${minHour}:00 AM y las ${maxHour}:00 PM.`;
            }
        }
        
        // Validación 4: Fin de semana
        if (data.date && !newErrors.date) { // Validar solo si no hay ya error en fecha
            const selectedDate = new Date(data.date + 'T00:00:00'); // Crear fecha para obtener el día de la semana
            const dayOfWeek = selectedDate.getUTCDay(); // 0 = Domingo, 6 = Sábado
            
            if (dayOfWeek === 0 || dayOfWeek === 6) { // Si es Sábado (6) o Domingo (0)
                newErrors.date = 'No se pueden agendar citas los fines de semana.';
            }
        }

        // Validación 5: Restringir fechas futuras demasiado lejanas (ej. más de 1 año)
        const maxDate = new Date();
        maxDate.setFullYear(now.getFullYear() + 1);
        const maxDateString = maxDate.toISOString().split('T')[0];

        if (data.date && data.date > maxDateString) {
            newErrors.date = `No puedes agendar turnos más allá del ${new Date(maxDateString).toLocaleDateString('es-ES')}.`;
        }
        
        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newTurnoData = { ...turnoData, [name]: value };
        setTurnoData(newTurnoData);
        setErrors(validate(newTurnoData)); 
        setGeneralError(''); 
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setErrors({});       
        setGeneralError(''); 

        const validationErrors = validate(turnoData); // Ejecuta TODAS las validaciones del frontend
        setErrors(validationErrors); // Esto mostrará los errores en la UI del frontend.

        // Solo procede a enviar la petición si NO hay errores de validación en el frontend.
        // Si hay errores en el frontend, la petición NO se envía al backend.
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
                // Este catch es para errores que el frontend NO pudo prever (ej. turno ya existente en DB)
                // o problemas de conexión/servidor (status 500).
                
                let backendErrorMessage = 'Hubo un problema inesperado al agendar el turno. Por favor, inténtelo de nuevo.';
                
                // Extraer el mensaje específico del backend (priorizando 'error' o 'message' del data)
                if (error.response && error.response.data) {
                    if (error.response.data.error) { 
                        backendErrorMessage = error.response.data.error; 
                    } else if (error.response.data.message) { 
                        backendErrorMessage = error.response.data.message; 
                    }
                } else if (error.message) { 
                    backendErrorMessage = `Error de conexión: ${error.message}`;
                }

                // --- AÑADIDO: Mostrar el error en la CONSOLA DEL NAVEGADOR ---
                console.error('Error al agendar el turno (desde backend):', backendErrorMessage, error.response?.data || error);
                
                const newErrorsFromBackend = {};
                let isSpecificErrorAssigned = false;

                // Lógica para asignar el mensaje del backend al campo correcto en la UI
                // Basado en palabras clave que tu backend envía
                // Asigna a 'date' si el mensaje incluye estas palabras clave
                if (backendErrorMessage.includes('fecha pasada') || backendErrorMessage.includes('fecha futura') || backendErrorMessage.includes('día') || backendErrorMessage.includes('fin de semana')) {
                    newErrorsFromBackend.date = backendErrorMessage;
                    isSpecificErrorAssigned = true;
                } 
                // Asigna a 'time' si el mensaje incluye estas palabras clave
                if (backendErrorMessage.includes('anticipación') || backendErrorMessage.includes('hora') || backendErrorMessage.includes('horario')) { 
                    if (!newErrorsFromBackend.date || !backendErrorMessage.includes('fin de semana')) { 
                        newErrorsFromBackend.time = backendErrorMessage;
                        isSpecificErrorAssigned = true;
                    }
                }
                // Si el error es de "cita existente" u otro que no se mapea a campo específico
                else if (backendErrorMessage.includes('ya existe la cita para el usuario')) {
                    setGeneralError(backendErrorMessage);
                    isSpecificErrorAssigned = true; 
                }

                if (!isSpecificErrorAssigned) {
                    setGeneralError(backendErrorMessage);
                } else {
                    setGeneralError(''); 
                }
                
                setErrors(prevErrors => ({ ...prevErrors, ...newErrorsFromBackend }));
            }
        } else {
            // Si hay errores de validación en el frontend (campos vacíos, fechas pasadas, 24h, rango, fin de semana),
            // se muestra este alert. Los mensajes específicos ya están bajo los inputs.
            // --- AÑADIDO: Mostrar el error en la CONSOLA DEL NAVEGADOR también para validaciones de frontend ---
            console.error('Error de validación del formulario (frontend):', validationErrors);
            alert('Por favor, corrige los errores en el formulario antes de agendar.');
        }
    };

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
                {generalError && <p className={Styles.generalErrorMessage}>{generalError}</p>} 
                <button type="submit" className={Styles.button}>Agendar Turno</button>
            </form>
        </div>
    );
}