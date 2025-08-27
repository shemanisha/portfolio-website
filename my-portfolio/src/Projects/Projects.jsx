import styles from './Projects.module.css'
import Card from '../Card/Card';
import Container from "../Container/Container"

const projects = [
    {
        img: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=900&auto=format&fit=crop',
        title: 'Responsive Website',
    },
    {
        img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=900&auto=format&fit=crop',
        title: 'Brand System',
    },
    {
        img: 'https://images.unsplash.com/photo-1586717799252-bd134ad00e26?q=80&w=900&auto=format&fit=crop',
        title: 'Editorial Layout',
    },
    {
        img: 'https://images.unsplash.com/photo-1586717799252-bd134ad00e26?q=80&w=900&auto=format&fit=crop',
        title: 'Illustration Set',
    }];


export default function Projects() {
    return <div className={styles.container} >
        <Container>
            <section id="projects" className={styles.section}>
                <h1 className={styles.title}>Projects</h1>
                <div className={styles.grid}>
                    {projects.map((project, idx) => (
                        <Card key={idx} img={project.img} title={project.title} />
                    ))}
                </div>
                <div className={styles.viewAllContainer}>
                    <button className={styles.viewAllBtn}>View All</button>
                </div>
            </section>
        </Container>
    </div>
}