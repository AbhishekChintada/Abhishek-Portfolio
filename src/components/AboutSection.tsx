import { GraduationCap, Briefcase, MapPin } from 'lucide-react';

const education = [
  {
    degree: 'B.Tech in Electrical Engineering',
    institution: 'Asansol Engineering College',
    period: '2021 – 2024',
    grade: 'CGPA: 8.57',
  },
  {
    degree: 'Diploma in Electrical Engineering',
    institution: 'Bankura Government Polytechnic',
    period: '2018 – 2021',
    grade: 'OGPA: 8.2',
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <div>
            <span className="section-label">01 — Get To Know Me</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Building the future with{' '}
              <span className="gradient-text">clean code</span> and{' '}
              <span className="gradient-text">smart solutions</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                With <strong className="text-foreground">1.5+ years of experience</strong> in innovative software development, 
                I specialize in building scalable backend systems and full-stack applications using 
                <strong className="text-foreground"> Spring Boot, React.js, MongoDB, and JWT authentication</strong>.
              </p>
              <p>
                I consider myself a versatile and practical developer, passionate about writing 
                <strong className="text-foreground"> clean, maintainable code</strong> that solves real-world problems. 
                My expertise spans from designing microservices architecture to creating dynamic user interfaces.
              </p>
              <p>
                I thrive on problem-solving and am a quick learner who adapts to new technologies 
                and frameworks with ease. My focus is always on delivering high-quality, scalable solutions.
              </p>
            </div>

            {/* Quick Info */}
            <div className="flex flex-wrap gap-6 mt-8">
              <div className="flex items-center gap-2 text-sm">
                <Briefcase className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">Full Stack Developer</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">India</span>
              </div>
            </div>
          </div>

          {/* Right Content - Education Timeline */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-semibold">Education</h3>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1.5 top-2 bottom-2 w-px bg-border" />

              {/* Timeline Items */}
              <div className="space-y-8">
                {education.map((edu, index) => (
                  <div key={index} className="relative pl-8">
                    {/* Timeline Dot */}
                    <div className="absolute left-0 top-2 timeline-dot" />
                    
                    <div className="service-card">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                        <span className="text-sm text-primary font-medium">{edu.period}</span>
                      </div>
                      <p className="text-muted-foreground text-sm mb-1">{edu.institution}</p>
                      <p className="text-sm text-primary/80">{edu.grade}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
