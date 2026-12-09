import {
  CloudSun,
  Code,
  Database,
  Smartphone,
  Globe,
  Zap,
} from 'lucide-react';

const technologies = [
  {
    icon: Code,
    name: 'React',
    description: 'Builds the user interface using reusable components.',
  },
  {
    icon: Globe,
    name: 'Open-Meteo API',
    description: 'Provides real-time weather information and forecasts.',
  },
  {
    icon: Database,
    name: 'Local Storage',
    description: 'Remembers user preferences between browser sessions.',
  },
  {
    icon: Zap,
    name: 'Vite',
    description: 'Provides a fast development environment and build process.',
  },
  {
    icon: Smartphone,
    name: 'Responsive CSS',
    description: 'Adapts the application to desktop, tablet, and mobile screens.',
  },
  {
    icon: Code,
    name: 'React Router',
    description: 'Enables navigation between application pages.',
  },
];

function About() {
  return (
    <div className="content-page">
      <section className="about-hero">
        <div className="about-icon">
          <CloudSun size={42} />
        </div>

        <span className="eyebrow">ABOUT OUR PROJECT</span>

        <h1>Weather information, made simple.</h1>

        <p>
          Atmos is a responsive weather application designed to make
          checking weather conditions simple, convenient, and accessible.
          It allows users to explore current weather information for
          different cities around the world.
        </p>
      </section>

      <section className="about-section">
        <h2>What Atmos offers</h2>
        <p className="section-description">
          Everything you need to understand the weather in one place.
        </p>

        <div className="feature-grid">
          <div className="feature-card">
            <CloudSun size={27} />
            <h3>Live Weather</h3>
            <p>
              View current temperature, weather conditions, and other
              important weather information.
            </p>
          </div>

          <div className="feature-card">
            <Globe size={27} />
            <h3>Global Cities</h3>
            <p>
              Select from different international cities and explore
              their current weather conditions.
            </p>
          </div>

          <div className="feature-card">
            <Database size={27} />
            <h3>Saved Preferences</h3>
            <p>
              Your selected temperature unit and appearance settings
              remain saved in your browser.
            </p>
          </div>
        </div>
      </section>

      <section className="about-section technology-section">
        <h2>Technologies behind Atmos</h2>
        <p className="section-description">
          Built using modern web development technologies.
        </p>

        <div className="technology-grid">
          {technologies.map((technology) => {
            const Icon = technology.icon;

            return (
              <div className="technology-card" key={technology.name}>
                <div className="technology-icon">
                  <Icon size={23} />
                </div>

                <div>
                  <h3>{technology.name}</h3>
                  <p>{technology.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default About;