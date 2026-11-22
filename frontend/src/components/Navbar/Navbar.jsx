import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles["navbar-brand"]}>
        <Link to="/">
        Movie App
        </Link>
      </div>
      <div className={styles["navbar-links"]}>
        <Link to="/" className={styles["nav-link"]}>
          Home
        </Link>
        <Link to="/favorites" className={styles["nav-link"]}>
          Favorites
        </Link>
        <Link to="/quiz" className={styles["nav-link"]}>
          Quiz App
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
