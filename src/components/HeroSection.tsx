import { ArrowDown, Code2, Database, Server } from 'lucide-react';
import profilePhoto from '@/assets/profile-photo.jpg';

const skills = [
  { icon: Server, label: 'Backend Development' },
  { icon: Code2, label: 'Frontend Development' },
  { icon: Database, label: 'Database Design' },
];

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
      style={{ background: 'var(--gradient-hero)' }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Greeting Badge */}
            <div className="inline-flex items-center gap-2 mb-6 animate-fade-up">
              <div className="floating-badge">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span>Available for opportunities</span>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-up animation-delay-100">
              <span className="text-foreground">Chintada Abhishek,</span>
            </h1>
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-muted-foreground mb-6 animate-fade-up animation-delay-200">
              Java Full Stack Developer who builds{' '}
              <span className="gradient-text">scalable</span> and{' '}
              <span className="gradient-text">reliable</span> systems
            </h2>

            {/* Tagline */}
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-up animation-delay-300">
              Microservices & Full-Stack Solutions | 1.5+ Years Experience
            </p>

            {/* Skill Pills */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8 animate-fade-up animation-delay-400">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm"
                >
                  <skill.icon className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">{skill.label}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 animate-fade-up animation-delay-500">
              <a
                href="#projects"
                className="inline-flex items-center px-6 py-3 rounded-full font-medium bg-primary text-primary-foreground hover:opacity-90 transition-all glow-effect"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center px-6 py-3 rounded-full font-medium border border-border hover:border-primary/50 hover:bg-primary/5 transition-all"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="flex-shrink-0 animate-fade-up animation-delay-300">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl scale-75" />
              
              {/* Image Container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden gradient-border p-1">
                <img
                  src={profilePhoto}
                  alt="Chintada Abhishek"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 floating-badge animate-float">
                <Code2 className="w-4 h-4" />
                <span>Spring Boot</span>
              </div>
              <div className="absolute -bottom-4 -left-4 floating-badge animate-float" style={{ animationDelay: '1s' }}>
                <Database className="w-4 h-4" />
                <span>MongoDB</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <ArrowDown className="w-4 h-4" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
