// front/vite-project/src/components/NoHayTurnos/NoHayTurnos.jsx
import Styles from './NoHayTurnos.module.css'; 
import { useNavigate } from 'react-router-dom';

export default function NoHayTurnos() {
    const navigate = useNavigate();

    const handleNavigateToSchedule = () => {
        navigate('/agendarturno');
    };

    return (
        <div className={Styles.noAppointmentsContainer}>
            <h2 className={Styles.title}>¡Oops!</h2>
            <p className={Styles.message}>Parece que aún no tienes turnos agendados.</p>
            <p className={Styles.suggestion}>¿Por qué no agendas uno ahora mismo?</p>
            <button className={Styles.agendaButton} onClick={handleNavigateToSchedule}>
                Agendar Turno
            </button>
        </div>
    );
}