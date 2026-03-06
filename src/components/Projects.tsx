import { useState } from "react";
import { Github, ExternalLink, Code, Database, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", name: "All Projects", icon: Code },
    { id: "fullstack", name: "Full Stack", icon: Globe },
    { id: "backend", name: "Backend", icon: Database },
    { id: "frontend", name: "Frontend", icon: Globe },
  ];

  const projects = [
    {
      title: "RTSE – Rooftop Solar Explorer (CSTEP)",
      description:
        "Enterprise-grade web application developed for CSTEP to analyze rooftop solar potential using GIS data, system sizing logic, and energy generation simulations. The platform supports end-to-end user journeys from building selection to solar feasibility insights.",
      image: "🌞",
      category: "enterprise-web",
      technologies: [
        "Angular",
        "TypeScript",
        "Angular Material",
        "AG Grid",
        "Spring Boot",
        "REST APIs",
        "PostgreSQL",
        "GIS",
        "Module Federation",
        "Micro Frontend",
      ],
      features: [
        "GIS-based rooftop mapping and building selection",
        "Automated solar system sizing and feasibility calculations",
        "Interactive dashboards for energy generation and cost analysis",
        "Multi-step user workflows with role-based access",
        "Multi-language support using ngx-translate",
        "Responsive UI optimized for large-scale datasets",
      ],
      github: "",
      demo: "",
      status: "Production",
      impact:
        "Deployed for state-level rooftop solar planning and analysis, supporting large-scale adoption and decision-making",
    },
    {
      title: "Construction ERP System",
      description:
        "Complete ERP solution for construction companies managing projects, resources, inventory, and financials. Features project timeline tracking, resource allocation, and cost management.",
      image: "🏗️",
      category: "fullstack",
      technologies: ["Java", "Spring Boot", "Angular", "Oracle", "Jenkins"],
      features: [
        "Project lifecycle management",
        "Resource planning & allocation",
        "Inventory management",
        "Cost tracking & budgeting",
        "Gantt chart visualization",
      ],
      github: "https://github.com/aditya/construction-erp",
      demo: "https://erp-demo.adityaportfolio.com",
      status: "Production",
      impact: "Manages $2M+ worth of projects",
    },
    {
      title: "Real-time Analytics Dashboard",
      description:
        "Interactive business intelligence dashboard with real-time data visualization, custom reporting, and automated insights. Built for data-driven decision making.",
      image: "📊",
      category: "frontend",
      technologies: [
        "React",
        "TypeScript",
        "Angular",
        "Tailwind CSS",
        "WebSocket",
      ],
      features: [
        "Real-time data visualization",
        "Custom report builder",
        "Interactive charts & graphs",
        "Automated insights",
        "Export capabilities",
      ],
      github: "https://github.com/aditya/analytics-dashboard",
      demo: "https://analytics-demo.adityaportfolio.com",
      status: "Production",
      impact: "Processes 1M+ data points daily",
    },

    {
      title: "Enterprise Loan Management System",
      description:
        "A comprehensive loan management platform built for a financial institution. Features include loan application processing, approval workflows, payment tracking, and customer management with role-based access control.",
      image: "🏦",
      category: "fullstack",
      technologies: [
        "Java",
        "Spring Boot",
        "Angular",
        "Typescript",
        "MySQL",
        "AWS",
        "Docker",
      ],
      features: [
        "Multi-step loan application process",
        "Automated approval workflows",
        "Payment gateway integration",
        "Real-time notifications",
        "Document management system",
      ],
      github: "https://github.com/aditya/loan-management",
      demo: "https://loan-demo.adityaportfolio.com",
      status: "Production",
      impact: "Reduced loan processing time by 60%",
    },
    {
      title: "Employee Management System",
      description:
        "Modern HR management system with employee onboarding, attendance tracking, payroll management, and performance evaluation modules. Built with microservices architecture for scalability.",
      image: "👥",
      category: "fullstack",
      technologies: [
        "Spring Boot",
        "ReactJS",
        "PostgreSQL",
        "Redis",
        "Kubernetes",
      ],
      features: [
        "Employee lifecycle management",
        "Attendance and leave tracking",
        "Payroll automation",
        "Performance reviews",
        "Real-time analytics dashboard",
      ],
      github: "https://github.com/aditya/employee-management",
      demo: "https://hr-demo.adityaportfolio.com",
      status: "Production",
      impact: "Serves 500+ employees across 3 locations",
    },

    {
      title: "Flipkart E-commerece Application",
      description:
        "Scalable e-commerce backend built with microservices architecture. Includes user management, product catalog, order processing, payment integration, and inventory management services.",
      image: "🛒",
      category: "backend",
      technologies: [
        "Spring Boot",
        "MySQL",
        "Angular",
        "Typescript",
        "HTML,Css,JS",
        "AWS",
      ],
      features: [
        "User authentication & authorization",
        "Product catalog management",
        "Order processing pipeline",
        "Payment gateway integration",
        "Inventory management",
      ],
      github: "https://github.com/aditya/ecommerce-microservices",
      demo: "https://api-docs.adityaportfolio.com",
      status: "Production",
      impact: "Handles 10K+ requests per minute",
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore some of my recent work and the impact they've made
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 fade-in-delay-1">
          {filters.map((filter) => {
            const Icon = filter.icon;
            return (
              <Button
                key={filter.id}
                variant={activeFilter === filter.id ? "default" : "outline"}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 ${
                  activeFilter === filter.id ? "btn-hero" : "btn-ghost"
                } group`}
              >
                <Icon className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                {filter.name}
              </Button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 fade-in-delay-2">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.title}
              className="luxury-glass premium-card-hover group overflow-hidden electric-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-0">
                {/* Project Image/Icon */}
                <div className="h-48 bg-gradient-card flex items-center justify-center border-b border-border/50">
                  <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {project.image}
                  </div>
                </div>

                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                        {project.title}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant={
                            project.status === "Production"
                              ? "default"
                              : "secondary"
                          }
                          className="text-xs"
                        >
                          {project.status}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {project.category}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-foreground mb-2">
                      Key Features:
                    </h4>
                    <ul className="space-y-1">
                      {project.features.slice(0, 3).map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start space-x-2 text-xs text-muted-foreground"
                        >
                          <span className="text-primary font-bold mt-0.5">
                            •
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="text-xs glass border-primary/20 hover:border-primary/40 transition-colors"
                        >
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.technologies.length - 4}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Impact */}
                  <div className="mb-6 p-3 glass rounded-lg">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm">📈</span>
                      <span className="text-sm font-medium text-success">
                        {project.impact}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 group"
                      onClick={() => window.open(project.github, "_blank")}
                    >
                      <Github className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                      Code
                    </Button>
                    <Button
                      variant="default"
                      size="sm"
                      className="flex-1 btn-hero group"
                      onClick={() => window.open(project.demo, "_blank")}
                    >
                      <ExternalLink className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                      Demo
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Project Stats */}
        <div className="mt-16 fade-in-delay-3">
          <div className="luxury-glass rounded-3xl p-10 electric-border">
            <h3 className="text-3xl font-bold text-center gradient-text mb-10">
              Engineering Impact
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">20+</div>
                <div className="text-muted-foreground">
                  Applications Delivered
                </div>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">6</div>
                <div className="text-muted-foreground">Production Systems</div>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">1K+</div>
                <div className="text-muted-foreground">Active Users Served</div>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">
                  99.9%
                </div>
                <div className="text-muted-foreground">System Availability</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
