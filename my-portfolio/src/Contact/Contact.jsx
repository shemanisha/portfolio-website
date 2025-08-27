import app from '../App.module.css'
import Container from '../Container/Container'
import SocialIcons from '../SocialIcons/SocialIcons'
import styles from './Contact.module.css'


export default function Contact() {
    return (
        <div className={`${app.woodBg} ${app.borderTop}`}>
            <Container>
                <section id="contact" className={styles.section}>
                    <h3 className={styles.sectionTitle}>Contact</h3>
                    <p>Get in touch if you’d like to discuss a project or just say hello!</p>
                    <div>
                        <a href="mailto:shetemanisha1509@gmail.com">
                            <button className={styles.sndMsgBtn}>Send Message</button>
                        </a>
                    </div>
                    <SocialIcons
                        className={styles.social}
                        links={{
                            linkedin: "https://linkedin.com/in/your-handle",
                            github: "https://github.com/your-handle",
                            instagram: "https://instagram.com/your-handle",
                        }}
                    />
                </section>

            </Container>
        </div>
    )
}