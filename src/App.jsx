import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CodeSnippet from './components/CodeSnippet';

function App() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen selection:bg-neon-cyan/30 selection:text-neon-cyan">
        <main className="container mx-auto px-4 md:px-6 space-y-6 md:space-y-12 py-8 md:py-16">
          <Hero />
          <CodeSnippet />
          <About />
          <Projects />
          <Contact />
        </main>
        <footer className="py-12 text-center">
          <div className="container mx-auto px-6 text-[#242817]/80 text-sm font-medium">
            <p>© {new Date().getFullYear()} Aadarsh Jha. Built with passion & precision.</p>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
