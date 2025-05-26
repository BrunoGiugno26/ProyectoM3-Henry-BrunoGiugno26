// front/vite-project/src/views/Home/Home.jsx

import styles from './Home.module.css'; // Importa el archivo CSS Module para Home

const Home = () => {
    return (
        <div className={styles.homeContainer}>
            <div className={styles.heroSection}>
                <h1 className={styles.heroTitle}>
                    Tu Experiencia de Belleza y Estilo Comienza Aquí.
                </h1>
                <p className={styles.heroDescription}>
                    En nuestra plataforma, te conectamos con las mejores peluquerías y barberías
                    de la ciudad. Olvídate de las esperas y las llamadas telefónicas.
                    Con nosotros, reservar tu próximo corte, peinado, coloración o tratamiento
                    es más fácil y rápido que nunca.
                </p>
                <div className={styles.infoGrid}>
                    <div className={styles.infoCard}>
                        <h3>Profesionales Verificados</h3>
                        <p>Contamos con una red de estilistas y barberos con años de experiencia y las mejores calificaciones de nuestros clientes.</p>
                    </div>
                    <div className={styles.infoCard}>
                        <h3>Variedad de Servicios</h3>
                        <p>Desde cortes clásicos y modernos hasta tratamientos capilares avanzados y servicios de coloración.</p>
                    </div>
                    <div className={styles.infoCard}>
                        <h3>Reserva Flexible</h3>
                        <p>Elige la fecha y hora que mejor se adapte a tu agenda, con la opción de ver la disponibilidad en tiempo real.</p>
                    </div>
                    <div className={styles.infoCard}>
                        <h3>Precios Transparentes</h3>
                        <p>Consulta los precios de los servicios antes de reservar, sin sorpresas.</p>
                    </div>
                </div>
                
            </div>
            
        </div>
    );
};

export default Home;

