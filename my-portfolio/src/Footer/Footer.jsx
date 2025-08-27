import styles from './Footer.module.css';
import Container from '../Container/Container';

export default function Footer({ className = '' }) {
    return <footer className={[styles.footer, className].filter(Boolean).join('')}>
        <Container className={styles.navInner}>
            <p className={styles.footerText}>© {new Date().getFullYear()} Manisha Shete. All rights reserved.</p>
        </Container>
    </footer>
}