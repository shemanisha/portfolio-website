import app from './App.module.css'
import Contact from './Contact/Contact';
import Header from './Header/Header';
import Hero from './Hero/Hero';
import Projects from './Projects/Projects';
import Footer from './Footer/Footer';

function App() {
  return (
    <div className={app.theme}>
      <div className={app.woodBg}>
       <Header/>
        <Hero />
        <Projects />
        <Contact/>
        <Footer/>
      </div>
    </div>
  )
}

export default App
