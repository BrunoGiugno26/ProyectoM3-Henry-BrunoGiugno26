// front/vite-project/src/components/Navbar/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import Styles from "./Navbar.module.css";
import Logo from "../../assets/Logo GiugnoDistribuciones.jpeg";

// La Navbar ahora recibe la prop 'user' (el objeto completo del usuario o null)
// y 'setUser' desde App.jsx.
const Navbar = ({ user, setUser }) => {
    const navigate = useNavigate();

    // Función para manejar el logout
    const handleLogout = () => {
        localStorage.removeItem('user'); // Eliminar la información del usuario de localStorage
        localStorage.removeItem('appointments'); // <--- ¡AÑADIDO: Eliminar también los turnos cacheados!
        setUser(null); // Actualizar el estado 'user' en App.jsx a null (no logueado)
        navigate('/login'); // Redirigir al usuario a la página de login
    };

    // Para controlar la visibilidad de la Navbar COMPLETA.
    // Si 'user' (la prop de App.jsx) es null o falsy, no renderizamos la Navbar.
    // Esto asegura que la Navbar solo aparezca si App.jsx considera que hay un usuario logueado.
    if (!user) {
        return null;
    }

    // Simplificamos la lógica de isLoggedIn usando directamente la prop 'user'
    // ya que la Navbar solo se renderiza si 'user' es true.
    const isLoggedIn = !!user; // true si user no es null/undefined, false de lo contrario

    return (
        <div>
            <nav className={Styles.navbar}>
                <img className={Styles.img} src={Logo} alt="Logo" />
                <ul className={Styles.navList}>
                    {/* Home siempre se muestra si la Navbar se renderiza (es decir, si el usuario está logueado) */}
                    {isLoggedIn && <li><Link to="/" className={Styles.navLink}>Home</Link></li>}

                    {/* Enlace "Mis Turnos" - Ahora usa la ruta "/misturnos" */}
                    {isLoggedIn && <li><Link to="/misturnos" className={Styles.navLink}>Mis Turnos</Link></li>}

                    {/* NUEVO ENLACE PARA AGENDAR TURNO */}
                    {isLoggedIn && <li><Link to="/agendarturno" className={Styles.navLink}>Agendar Turno</Link></li>}

                    {/* Botón de Logout: Solo se muestra si hay un usuario logueado */}
                    {isLoggedIn && <li><button onClick={handleLogout} className={Styles.logoutButton}>Logout</button></li>}
                    <li className={Styles.userInfo}> {/* Asumiendo que Styles.userInfo es la clase para el mensaje "Hola, {user.name}!" */}
                        <span>Hola, {user.name}!</span> {/* Muestra el nombre del usuario */}
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default Navbar;