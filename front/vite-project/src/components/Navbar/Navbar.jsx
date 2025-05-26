import { Link } from "react-router-dom"
import Styles from "./Navbar.module.css"
import Logo from "../../assets/Logo GiugnoDistribuciones.jpeg"
const Navbar = () =>{
    return(
        <div>
            <nav className={Styles.navbar}>
                <img className={Styles.img} src={Logo} alt="Logo"/>
            <ul className={Styles.navList}>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/turnos">My appointments</Link></li>
                <li><Link to="/register">Register</Link></li>
                <li><Link to="/login">Login</Link></li>
                
            </ul>
            </nav>
        </div>
    )
}

export default Navbar