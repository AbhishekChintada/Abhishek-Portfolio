import { useEffect, useRef, useState } from 'react';

const skillCategories = [
  {
    title: 'Programming & Frameworks',
    skills: [
      { name: 'Java', level: 90 },
      { name: 'Spring Boot', level: 85 },
      { name: 'C', level: 70 },
    ],
  },
  {
    title: 'Frontend & Web',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'HTML/CSS', level: 90 },
      { name: 'Micro Frontend', level: 75 },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'MySQL', level: 80 },
    ],
  },
  {
    title: 'Event-Driven Systems',
    skills: [
      { name: 'Apache Kafka', level: 75 },
      { name: 'Mercury Framework', level: 70 },
    ],
  },
  {
    title: 'Testing & QA',
    skills: [
      { name: 'Cucumber (BDD)', level: 85 },
      { name: 'JUnit/Mockito', level: 85 },
      { name: 'Cypress/Vitest', level: 80 },
    ],
  },
  {
    title: 'DevOps & Tools',
    skills: [
      { name: 'GitLab', level: 85 },
      { name: 'Jenkins', level: 80 },
      { name: 'SonarQube', level: 75 },
      { name: 'JIRA', level: 85 },
    ],
  },
];

const techIcons = [
  'Java', 'Spring', 'React', 'MongoDB', 'MySQL', 'Kafka', 
  'Docker', 'Jenkins', 'Git', 'JWT'
];

const SkillBar = ({ name, level, isVisible }: { name: string; level: number; isVisible: boolean }) => {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-sm text-primary font-mono">{level}%</span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-bar-fill"
          style={{ width: isVisible ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  );
};

const SkillsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-24 bg-secondary/20" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="section-label">02 — Skills & Expertise</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technologies I work with
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications from backend to frontend
          </p>
        </div>

        {/* Tech Icons Row */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {techIcons.map((tech, index) => (
            <div
              key={index}
              className="px-4 py-2 rounded-lg bg-card border border-border/50 text-sm text-muted-foreground hover:text-primary hover:border-primary/30 transition-all cursor-default"
            >
              {tech}
            </div>
          ))}
        </div>

        {/* Skill Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="service-card"
              style={{ animationDelay: `${categoryIndex * 100}ms` }}
            >
              <h3 className="text-lg font-semibold mb-6 gradient-text">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skillIndex}
                    name={skill.name}
                    level={skill.level}
                    isVisible={isVisible}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Security Badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card border border-border/50">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-sm text-muted-foreground">
              <strong className="text-foreground">Security Expertise:</strong> JWT Authentication & RBAC Implementation
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
