import "./App.css";

function App() {
  return (
    <div>
      {/* Header Section */}
      <section className="section">
        <h1>Selene Yu</h1>
        <p>Frontend Developer | React Enthusiast</p>
      </section>

      {/* About Section */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          I am Selene Yu, a passionate frontend developer with strong knowledge
          of ReactJS, JavaScript, HTML, and CSS. I love building clean and
          user-friendly web applications.
        </p>
      </section>

      {/* Projects Section */}
      <section className="section">
        <h2>Projects</h2>
        <ul>
          <li>Personal Portfolio Website</li>
          <li>Student Management System</li>
          <li>Shopping Cart Application</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section className="section">
        <h2>Contact</h2>
        <p>Email: selene@example.com</p>
        <p>LinkedIn: linkedin.com/in/selene-yu</p>
      </section>
    </div>
  );
}

export default App;