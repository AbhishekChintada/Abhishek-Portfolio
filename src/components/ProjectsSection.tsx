import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Real-Time Fleet Tracking System',
    description: 'A comprehensive fleet management solution with live vehicle tracking, interactive dashboards, and real-time alerts.',
    technologies: ['Spring Boot', 'React.js', 'MySQL', 'JWT', 'WebSockets'],
    features: [
      'Live vehicle tracking with WebSocket updates',
      'Interactive dashboards with real-time data visualization',
      'Automated alert system for geofencing and events',
      'Comprehensive automated testing suite',
      'CI/CD pipelines for continuous deployment',
    ],
    gradient: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    title: 'Enterprise Order & Inventory Management',
    description: 'A modular microservices-based system for managing orders and inventory with dynamic dashboards.',
    technologies: ['Spring Boot', 'React.js', 'MongoDB', 'JWT', 'Cucumber'],
    features: [
      'Modular microservices architecture',
      'JWT authentication with role-based access',
      'Dynamic dashboards with real-time updates',
      'BDD-driven automated testing with Cucumber',
      'Integrated CI/CD pipelines',
    ],
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="section-label">04 — My Work</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real-world applications showcasing my expertise in building scalable full-stack solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card group"
            >
              {/* Gradient Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative p-6 md:p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                      <Github className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Key Features</h4>
                  {project.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
