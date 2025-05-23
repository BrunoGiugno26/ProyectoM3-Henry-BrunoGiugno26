
import Styles from "./Navbar.module.css"

const Navbar = () =>{
    return(
        <nav className={Styles.navbar}>
            <ul className={Styles.navList}>
                <li> <a href="#">Home</a></li>
                <li> <a href="#">My Appointments</a></li>
                <li> <a href="#">Contact</a></li>
            </ul>
        </nav>
    )
}

export default Navbar




