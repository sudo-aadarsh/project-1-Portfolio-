import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CodeSnippet from './components/CodeSnippet';

function App() {
  return (
    <div className="min-h-svh bg-paper text-ink">
      <Navbar />
      <main className="container">
        <Hero />
        <CodeSnippet />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="container py-16 mt-24 border-t border-rule flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-muted">
        <p>© {new Date().getFullYear()} Aadarsh Jha</p>
        <div className="flex items-center gap-6">
          <a href="mailto:jhaaadarsh2003@gmail.com" className="hover:text-mark transition-colors">
            jhaaadarsh2003@gmail.com
          </a>
          <a href="https://github.com/sudo-aadarsh" target="_blank" rel="noopener noreferrer" className="hover:text-mark transition-colors">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/aadarsh-jha-b87a6b26b/" target="_blank" rel="noopener noreferrer" className="hover:text-mark transition-colors">
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
