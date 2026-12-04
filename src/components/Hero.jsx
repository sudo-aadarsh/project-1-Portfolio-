import { useState, useEffect } from 'react';

const Hero = () => {
  const [binaryName, setBinaryName] = useState('Aadarsh');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targetName = 'Aadarsh';
    let iteration = 0;
    let interval = null;

    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        setBinaryName(
          targetName
            .split('')
            .map((char, index) => {
              if (index < Math.floor(iteration)) return char;
              return Math.round(Math.random()).toString();
            })
            .join('')
        );

        if (iteration >= targetName.length) {
          clearInterval(interval);
        }

        iteration += 1 / 3;
      }, 45);
    }, 300);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  const scrollToProjects = () => {
    document.getElementById('project')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-[calc(100svh-5rem)] flex items-center py-12 md:py-16"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center w-full">
        <div className="md:col-span-7 flex flex-col items-start text-left">
          <h1 className="text-ink font-display font-bold tracking-tight mb-6">
            Hi, I’m {binaryName}
          </h1>

          <p className="lead text-ink-2 mb-8 max-w-[44ch]">
            I build fast web applications focused on system design and frontend architecture.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-10">
            <button
              type="button"
              onClick={scrollToProjects}
              className="btn btn--primary"
            >
              View my work
            </button>

            <a
              href="/My_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary no-underline"
            >
              View resume
            </a>

            <a
              href="/My_Resume.pdf"
              download="My_Resume.pdf"
              aria-label="Download resume PDF"
              className="btn btn--secondary no-underline"
            >
              Download PDF
            </a>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted">
            <a
              href="https://github.com/sudo-aadarsh"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-mark transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/aadarsh-jha-b87a6b26b/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-mark transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/im_adars_h/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-mark transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-start md:justify-end">
          <div className="w-full max-w-[380px] aspect-[4/5] bg-paper-2 rounded-card overflow-hidden">
            <img
              src="/profile.jpg"
              alt="Portrait of Aadarsh Jha"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
