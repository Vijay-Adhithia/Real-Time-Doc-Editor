import Link from "next/link"
import styles from "./Navbar.module.css"
export default function Navbar(){
    return(
        <nav className={styles.nav}>
            <Link className={styles.link} href="/">Home</Link>
            <Link className={styles.link} href="/ ">About</Link>
            <Link className={styles.link} href="/">Login</Link>
        </nav>
    );
}