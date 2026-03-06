import { Calendar, MapPin, ExternalLink, Building } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Experience = () => {
  const experiences = [
    {
      company: "Center For Study Of Science Technology And Policy(CSTEP)",
      position: "Software Engineer",
      duration: "Oct 2025 - Present",
      location: "Bangaluru, India",
      type: "Full-time",
      description: [
        "Developed and maintained enterprise-scale web applications for CSTEP using Angular and Spring Boot, supporting state-level power distribution workflows",
        "Implemented modular frontend architecture with lazy-loaded modules and Module Federation, improving application load performance and scalability",
        "Designed and integrated RESTful APIs for user authentication, billing, and system configuration using Spring Boot and Hibernate",
        "Implemented multi-language support using ngx-translate, enabling localization across multiple user-facing modules",
        "Optimized application performance by resolving complex routing, dependency injection, and module-loading issues in large Angular codebases",
        "Collaborated closely with backend, GIS, and QA teams to deliver end-to-end features aligned with project requirements",
      ],

      technologies: [
        "Java",
        "Spring Boot",
        "Angular",
        "TypeScript",
        "PrimeNG",
        "AG Grid",
        "MySQL",
        "PostgreSQL",
        "Hibernate",
        "REST APIs",
        "Module Federation",
        "Micro Frontend",
      ],

      achievements: [
        "Played a key role in stabilizing and optimizing a large-scale Angular application with multiple remote modules",
        "Successfully delivered critical features under tight timelines for production deployments",
        "Resolved complex cross-module issues related to routing, translations, and shared services",
        "Recognized for consistently delivering high-quality, maintainable code and supporting team members",
      ],
    },
    {
      company: "Raju Tech India Private Limited(Project On Track)",
      position: "Associate Software Engineer",
      duration: "Nov 2023 - Oct 2025",
      location: "Hyderabad, India",
      type: "Full-time",
      description: [
        "Lead development of microservices architecture using Spring Boot and Docker, resulting in 40% improved application scalability",
        "Built responsive web applications using Angular and React, serving 10,000+ daily active users",
        "Implemented CI/CD pipelines with Jenkins and AWS, reducing deployment time by 60%",
        "Mentored junior developers and conducted code reviews to maintain high code quality standards",
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "Angular",
        "PrimeNG",
        "AG Grid",
        "MySQL",
        "Redis",
        "TypeScript",
      ],
      achievements: [
        "Employee of the Month - Q2 2023",
        "Delivered 3 major projects on time",
      ],
    },
    {
      company: "Naresh IT",
      position: "Java Full Stack Developer",
      duration: "Nov 2022 - Aug 2023",
      location: "Hyderabad, India",
      type: "Full-time",
      description: [
        "Developed and maintained enterprise web applications using Java, Spring Framework, and Angular",
        "Designed and implemented RESTful APIs consumed by multiple client applications",
        "Optimized database queries and improved application performance by 35%",
        "Collaborated with cross-functional teams in Agile development environment",
      ],
      technologies: [
        "Java",
        "JDBC",
        "JSP",
        "Spring Framework",
        "Angular",
        "MySQL",
        "Oracle",
        "Git",
        "JavaScript",
      ],
      achievements: [
        "Improved app performance by 35%",
        "Successfully delivered 5+ projects",
        "Zero production bugs in Q4 2023",
      ],
    },
    {
      company: "NPPD Care Ltd.",
      position: "Junior Web Developer",
      duration: "Jan 2021 - Jul 2021",
      location: "Remote",
      type: "Internship",
      description: [
        "Developed full-stack web applications using Java Spring Boot backend and React frontend",
        "Integrated third-party APIs and payment gateways for e-commerce functionality",
        "Participated in daily standups and sprint planning meetings",
        "Wrote unit tests and maintained documentation for developed features",
      ],
      technologies: [
        "HTML5",
        "CSS3",
        "Bootstrap5",
        "JavaScript",
        "Java",
        "Spring Boot",
        "REST APIs",
      ],
      achievements: [
        "Completed internship with distinction",
        "Delivered first project ahead of schedule",
        "Received full-time offer",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Work Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My professional journey and the impact I've made in various
            organizations
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-primary"></div>

            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative mb-12 fade-in-delay-${index + 1}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-2 md:left-6 w-4 h-4 bg-gradient-primary rounded-full border-4 border-background"></div>

                {/* Content */}
                <div className="ml-12 md:ml-20">
                  <Card className="glass-strong card-hover">
                    <CardContent className="p-6 md:p-8">
                      {/* Header */}
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                            {exp.position}
                          </h3>
                          <div className="flex items-center space-x-2 text-primary font-semibold mb-2">
                            <Building className="h-4 w-4" />
                            <span>{exp.company}</span>
                          </div>
                        </div>
                        <Badge
                          variant="secondary"
                          className="self-start md:self-center"
                        >
                          {exp.type}
                        </Badge>
                      </div>

                      {/* Duration & Location */}
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>{exp.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="mb-6">
                        <h4 className="font-semibold text-foreground mb-3">
                          Key Responsibilities:
                        </h4>
                        <ul className="space-y-2">
                          {exp.description.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start space-x-2 text-muted-foreground"
                            >
                              <span className="text-primary font-bold mt-1">
                                •
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div className="mb-6">
                        <h4 className="font-semibold text-foreground mb-3">
                          Technologies Used:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <Badge
                              key={tech}
                              variant="outline"
                              className="glass border-primary/20 hover:border-primary/40 transition-colors"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Achievements */}
                      <div>
                        <h4 className="font-semibold text-foreground mb-3">
                          Key Achievements:
                        </h4>
                        <div className="grid md:grid-cols-2 gap-2">
                          {exp.achievements.map((achievement, i) => (
                            <div
                              key={i}
                              className="flex items-center space-x-2 text-success"
                            >
                              <span className="text-lg">🏆</span>
                              <span className="text-sm">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-16 fade-in-delay-3">
          <div className="glass-strong rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-center gradient-text mb-8">
              Career Highlights
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">2+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">3</div>
                <div className="text-muted-foreground">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">15+</div>
                <div className="text-muted-foreground">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">50K+</div>
                <div className="text-muted-foreground">Lines of Code</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
