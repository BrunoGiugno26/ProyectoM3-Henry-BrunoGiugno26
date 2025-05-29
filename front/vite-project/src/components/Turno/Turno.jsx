// front/vite-project/src/components/Turno/Turno.jsx
import Styles from './Turno.module.css'; 

// Recibe id, date, time, status, description, y la nueva prop onCancel
export default function Turno({ id, date, time, status, description, onCancel }) {
    const isCancelled = status === 'cancelled'; // Asumiendo que el estado será 'cancelled'

    return (
        <div className={`${Styles.appointmentCard} ${isCancelled ? Styles.cancelledCard : ''}`}>
            <div className={Styles.appointmentHeader}>
                <h3>Turno #{id}</h3>
                <span className={isCancelled ? Styles.statusCancelled : Styles.statusActive}>
                    {status}
                </span>
            </div>
            <div className={Styles.appointmentDetails}>
                <p><strong>Fecha:</strong> <span>{date}</span></p>
                <p><strong>Hora:</strong> <span>{time}</span></p>
                {/* --- AÑADIDO: Muestra la descripción del turno --- */}
                {description && <p><strong>Descripción:</strong> <span>{description}</span></p>} 
            </div>
            
            {/* --- AÑADIDO: Botón de Cancelar --- */}
            {!isCancelled && ( // Muestra el botón de cancelar solo si el turno NO está cancelado
                <button 
                    className={Styles.cancelButton} 
                    onClick={() => onCancel(id)} 
                >
                    Cancelar Turno
                </button>
            )}
            {/* --- AÑADIDO: Mensaje adicional si el turno está cancelado --- */}
            {isCancelled && (
                <p className={Styles.cancelledText}>Este turno ha sido cancelado.</p>
            )}
        </div>
    );
}

