import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        BIOHAZARD <span className={styles.destaque}>ARCHIVE</span>
      </div>
      <nav>
        <ul className={styles.listaLinks}>
          <li><Link to="/" className={styles.link}>Início</Link></li>
          <li><Link to="/personagens" className={styles.link}>Personagens</Link></li>
          <li><Link to="/jogos" className={styles.link}>Jogos</Link></li>
          <li><Link to="/umbrella" className={styles.link}>Umbrella Corp</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;