import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import ReactSkills from './components/ReactSkills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

// App is the top-level component. It just lays out all the page
// sections in order - each section is its own reusable component.
function App() {
  return (
    <div className="min-h-screen text-slate-950 dark:text-slate-100 transition-colors duration-500">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <ReactSkills />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
