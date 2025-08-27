
import Container from "../Container/Container"
import styles from './Hero.module.css'

export default function Hero() {
    const IMG2 = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop'

    return (
        <Container>
            <section id="home" className={styles.hero}>
                <div>
                    <h1>Hello, I'm
                        <br />
                        <span className={styles.name}>Manisha Shete</span>
                    </h1>
                    <p className={styles.tagline}>A passionate Software Developer</p>
                </div>
                <div className={styles.imgWrap}>
                    <img src={IMG2} alt="Manisha Shete"  className={styles.portrait }/>
                </div>
            </section>
        </Container>
    )
}