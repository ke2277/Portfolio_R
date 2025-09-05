import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  // State for dark mode
  const [darkMode, setDarkMode] = useState(false)
  // State for typewriter text
  const [typedText, setTypedText] = useState('')
  const textToType = "Hi I'm Kelisha Hughes, I'm looking to break into the tech field"
  const charIndex = useRef(0)

  // Typewriter effect
  useEffect(() => {
    if (charIndex.current < textToType.length) {
      const timeout = setTimeout(() => {
        setTypedText((prev) => prev + textToType.charAt(charIndex.current))
        charIndex.current += 1
      }, 60)
      return () => clearTimeout(timeout)
    }
  }, [typedText, textToType])

  // Toggle dark mode by toggling class on body
  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode)
    return () => {
      document.body.classList.remove('dark-mode')
    }
  }, [darkMode])

  return (
    <>
      <nav>
        <div className="navigation">
          <a href="#" className="logo">Portfolio</a>
          <a className="navbar" href="#home">Home</a>
          <a className="navbar" href="#about">About</a>
          <a className="navbar" href="#projects">Projects</a>
          <a className="navbar" href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="container">
          <h1 id="typewriter-text">{typedText}</h1>
          <p className="profile">Application Developer | CCHT Diaysis Tech</p>
          <a href="#projects" className="btn">View My Work</a>
        </div>
      </section>

      <section id="about" className="about">
        <div className="container">
          <h2>About Me</h2>
          <div className="about-content">
            <img src="assets/keke.png" alt="Profile" />
            <div className="text">
              <h3>I'm a certified hemodialysis Technician</h3>
              <p>I'm a student currently studying full-stack web development. Hoping to land a job in the IT field.</p>
              <div>
                <span className="skills">HTML/CSS</span>
                <span className="skills">PD skills</span>
                <span className="skills">Python</span>
                <span className="skills">HHD skills</span>
                <span className="skills">Phlebotomy</span>
                <br /><br /><br />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="container">
          <h2>My Projects</h2>
          <div className="project-grid">
            <div className="project-card">
              <img src="" alt="Project 1" />
              <h3>Project 1</h3>
              <p>Project 1 description</p>
              <a href="#" className="btn">View Project</a>
            </div>
            <div className="project-card">
              <img src="assets/" alt="Project 2" />
              <h3>Project 2</h3>
              <p>Project 2 description</p>
              <a href="#" className="btn">View Project</a>
            </div>
            <div className="project-card">
              <img src="assets/" alt="Project 3" />
              <h3>Project 3</h3>
              <p>Project 3 description</p>
              <a href="#" className="btn">View Project</a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2>Contact Me</h2>
          <form className="contactinfo">
            <input type="text" placeholder="Your Name" required />
            <br />
            <input type="email" placeholder="Your Email" required /><br />
            <textarea placeholder="Your Message" required></textarea>
            <br />
            <button type="submit" className="submit">Send It</button>
          </form>
        </div>
      </section>

      <button type="button" id="toggle-color" onClick={() => setDarkMode((prev) => !prev)}>
        Toggle color mode
      </button>

      <footer>
        <div className="container">
          <div className="social-links">
            <a href="#"><i className="fab fa-github"></i></a>
            <a href="#"><i className="fab fa-linkedin"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
          </div>
          <p>© 2025 My Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
export default App