const About = () => {
  const skills = [
    { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'DBMS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
    { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
    { name: 'OS', icon: '/operating-system.svg' },
    { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
    { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
  ];

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <h2 className="font-display font-bold text-ink mb-6">About me</h2>

          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-rule">
            {[
              { count: '25+', label: 'Projects completed' },
              { count: '2+', label: 'Years experience' },
            ].map((stat, i) => (
              <div key={i} className="pt-2">
                <div className="font-display font-bold text-3xl md:text-4xl text-ink num">
                  {stat.count}
                </div>
                <p className="text-sm text-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <p className="lead text-ink">
            I’m Aadarsh Jha, a developer focused on thoughtful web interfaces, dependable architectures, and low-level systems.
          </p>
          <p className="text-ink-2 max-w-[62ch]">
            Deeply interested in operating systems and the Linux ecosystem, I enjoy testing different OS architectures, exploring system internals, and understanding how kernels and environments tick.
          </p>
          <p className="text-muted max-w-[62ch]">
            When I’m not shipping features or experimenting with Linux distributions, I’m building modern web tools, contributing to open source, and turning ideas into working software.
          </p>

          <div id="services" className="pt-6 scroll-mt-28">
            <h3 className="text-lg font-display font-bold text-ink mb-4">Core technologies</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-rule border border-rule rounded-card overflow-hidden">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="bg-paper-2 p-4 flex items-center gap-3 min-w-0"
                >
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-6 h-6 object-contain shrink-0"
                  />
                  <span className="text-sm font-medium text-ink truncate">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
