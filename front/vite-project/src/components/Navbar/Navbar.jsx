
import Styles from "./Navbar.module.css"
import Logo from "../../assets/Logo GiugnoDistribuciones.jpeg"
const Navbar = () =>{
    return(
        <div>
            <nav className={Styles.navbar}>
                <img className={Styles.img} src={Logo} alt="Logo"/>
            <ul className={Styles.navList}>
                <li> <a href="#">Home</a></li>
                <li> <a href="#">My Appointments</a></li>
                <li> <a href="#">Contact</a></li>
            </ul>
            </nav>
        </div>
    )
}

export default Navbar




