import './App.css';

function App() {
  return (
    <div>
      <header>
        <h1>My Portfolio</h1>
        <nav>
          <a href="#about">About</a> |
          <a href="#projects">Projects</a> |
          <a href="#skills">Skills</a> |
          <a href="#resume">Resume</a> |
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="about"><h2>About Me</h2><p>Write about yourself here...</p></section>
      <section id="projects"><h2>Projects</h2><p>Show your projects here...</p></section>
      <section id="skills"><h2>Skills</h2><p>List your skills...</p></section>
      <section id="resume"><h2>Resume</h2><a href="/resume.pdf">Download Resume</a></section>
      <section id="contact"><h2>Contact</h2><p>Email: you@example.com</p></section>
    </div>
  );
}

export default App;
