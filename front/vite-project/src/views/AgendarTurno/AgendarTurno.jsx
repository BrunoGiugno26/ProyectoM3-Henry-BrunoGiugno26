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

    const validate = (data) => {
        const newErrors = {};
        const now = new Date();
        const today = now.toISOString().split('T')[0];
        const currentHour = now.getHours().toString().padStart(2, '0');
        const currentMinute = now.getMinutes().toString().padStart(2, '0');
        const currentTime = `${currentHour}:${currentMinute}`;

        if (!data.date) {
            newErrors.date = 'La fecha es obligatoria.';
        }
        if (!data.time) {
            newErrors.time = 'La hora es obligatoria.';
        }
        // ELIMINADO: Validación de description
        // if (!data.description || data.description.trim() === '') {
        //     newErrors.description = 'La descripción es obligatoria.';
        // }

        if (data.date && data.date < today) {
            newErrors.date = 'No puedes agendar turnos en fechas pasadas.';
        }

        if (data.date === today && data.time && data.time < currentTime) {
            newErrors.time = 'No puedes agendar turnos sin 24h de aticipación';
        }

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
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validate(turnoData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) { 
            try {
                // MODIFICADO: Solo envía date, time y userId
                // Ya no necesitamos desestructurar 'description' porque no está en turnoData
                const response = await axios.post('http://localhost:3000/appointments/schedule', {
                    date: turnoData.date,
                    time: turnoData.time,
                    userId: turnoData.userId
                });
                
                console.log('Turno creado con éxito:', response.data);
                alert('Turno agendado con éxito!');
                
                setRefreshAppointments(true); 

                navigate('/misturnos'); 
                
                // MODIFICADO: Limpia el formulario sin description
                setTurnoData({ date: '', time: '', userId: turnoData.userId });
            } catch (error) {
                console.error('Error al agendar el turno:', error.response?.data || error.message);
                if (error.response && error.response.data && error.response.data.message) {
                    alert(`Error al agendar el turno: ${error.response.data.message}`);
                } else {
                    alert('Hubo un problema al agendar el turno. Intenta de nuevo.');
                }
            }
        } else {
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
                <button type="submit" className={Styles.button}>Agendar Turno</button>
            </form>
        </div>
    );
}