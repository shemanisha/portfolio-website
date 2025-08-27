import styles from './Header.module.css';
import Container from '../Container/Container';

export default function Header({ className = '' }) {
    return <header className={[styles.nav, className].filter(Boolean).join('')}>
        <Container className={styles.navInner}>
            <a href="#home" className={styles.brand}>MS</a>
            <nav className={styles.navLinks}>
                <a href="#projects">Projects</a>
                <a href="#experience">Experience</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
            </nav>
        </Container>
    </header>
}