import { Server, Monitor, TestTube, GitBranch, Settings } from 'lucide-react';

const services = [
  {
    icon: Server,
    title: 'Backend Development',
    description: 'RESTful microservices with Spring Boot, event-driven architecture using Kafka, MongoDB/MySQL integration, and robust JWT/RBAC security.',
    features: ['Microservices Architecture', 'RESTful APIs', 'Event-Driven Design', 'Secure Authentication'],
  },
  {
    icon: Monitor,
    title: 'Frontend Development',
    description: 'Dynamic user interfaces with React.js, Micro Frontend dashboards, real-time updates, and responsive designs.',
    features: ['React.js Applications', 'Micro Frontends', 'Real-time Updates', 'Responsive Design'],
  },
  {
    icon: TestTube,
    title: 'Testing & Automation',
    description: 'Comprehensive testing strategies including BDD with Cucumber, unit testing with JUnit/Mockito, and E2E testing with Cypress.',
    features: ['BDD Testing', 'Unit & Integration Tests', 'E2E Automation', 'Test Coverage'],
  },
  {
    icon: GitBranch,
    title: 'CI/CD & DevOps',
    description: 'Automated pipelines with Jenkins, Gradle builds, GitLab version control, and SonarQube code quality gates.',
    features: ['Jenkins Pipelines', 'Gradle Builds', 'Code Quality Gates', 'Version Control'],
  },
  {
    icon: Settings,
    title: 'System Optimization',
    description: 'Non-blocking service flows, modular architecture design, performance tuning, and scalability enhancements.',
    features: ['Performance Tuning', 'Modular Architecture', 'Scalability', 'Code Maintenance'],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="section-label">03 — What I Do</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Services I Offer
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            End-to-end development solutions from architecture design to deployment and maintenance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
