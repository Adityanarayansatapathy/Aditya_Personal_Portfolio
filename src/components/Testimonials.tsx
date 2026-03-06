import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Quote, Linkedin, Building, TrendingUp, Award, Users } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const Testimonials = () => {
  const testimonials = [
  {
    name: 'MD Janeshar Akhtar',
    role: 'Senior Technical Manager',
    company: 'Infosys Ltd',
    avatar: '👨‍💼',
    rating: 5,
    text: 'Aditya is an exceptional Java developer with deep expertise in Spring Boot and microservices. His ability to architect scalable solutions and mentor junior developers makes him invaluable to any team.',
    project: 'Enterprise Loan Management System',
    linkedIn: ''
  },
  { 
    name: 'Surya Prakash Singh',
    role: 'Lead Software Architect',
    company: 'Accenture Solutions',
    avatar: '👨‍💻',
    rating: 5,
    text: 'Working with Aditya on our construction ERP system was a game-changer. His full-stack expertise and attention to detail resulted in a robust application that exceeded our expectations.',
    project: 'Construction ERP System',
    linkedIn: ''
  },
  {
    name: 'Sudipta Satapathy',
    role: 'Product Owner',
    company: 'Tata Consultancy Services',
    avatar: '👩‍💻',
    rating: 5,
    text: 'Aditya’s technical skills are matched by his excellent communication and problem-solving abilities. He consistently delivered high-quality code and innovative solutions under tight deadlines.',
    project: 'Employee Management Dashboard',
    linkedIn: ''
  },
  {
    name: 'Rahul Kumar Singh',
    role: 'CTO',
    company: 'Center For Study Of Science, Technology and Policy(CSSTP)',
    avatar: '👨‍🔧',
    rating: 5,
    text: 'Aditya’s understanding of cloud technologies and microservices architecture is impressive. He helped us migrate our monolithic application to a modern, scalable microservices architecture.',
    project: 'Microservices Migration',
    linkedIn: ''
  },
  {
    name: 'Abhisek Nayak',
    role: 'Frontend Team Lead',
    company: 'Wipro Technologies',
    avatar: '👨‍🎨',
    rating: 5,
    text: 'Aditya bridges the gap between backend and frontend beautifully. His Angular and React skills, combined with his API design expertise, made our collaboration seamless and productive.',
    project: 'Analytics Dashboard',
    linkedIn: ''
  },
  {
    name: 'Kirti Ranjan Rout',
    role: 'DevOps Engineer',
    company: 'Cognizant Technology Solutions',
    avatar: '👨‍💼',
    rating: 5,
    text: 'Aditya delivered a complex enterprise platform with high reliability and performance. His code quality, ownership, and system design skills are top-notch.',
    project: 'Enterprise Web Platform',
    linkedIn: ''
  }
];

  // const testimonials = [
  //   {
  //     name: 'Sarah Johnson',
  //     role: 'Senior Technical Manager',
  //     company: 'TechCorp Solutions',
  //     avatar: '👩‍💼',
  //     rating: 5,
  //     text: 'Aditya is an exceptional Java developer with deep expertise in Spring Boot and microservices. His ability to architect scalable solutions and mentor junior developers makes him invaluable to any team.',
  //     project: 'Enterprise Loan Management System',
  //     linkedIn: 'https://linkedin.com/in/sarah-johnson'
  //   },
  //   {
  //     name: 'Michael Chen',
  //     role: 'Lead Software Architect',
  //     company: 'Innovation Labs',
  //     avatar: '👨‍💻',
  //     rating: 5,
  //     text: 'Working with Aditya on our construction ERP system was a game-changer. His full-stack expertise and attention to detail resulted in a robust application that exceeded our expectations.',
  //     project: 'Construction ERP System',
  //     linkedIn: 'https://linkedin.com/in/michael-chen'
  //   },
  //   {
  //     name: 'Emily Rodriguez',
  //     role: 'Product Owner',
  //     company: 'Digital Finance Inc.',
  //     avatar: '👩‍💻',
  //     rating: 5,
  //     text: 'Aditya\'s technical skills are matched by his excellent communication and problem-solving abilities. He consistently delivered high-quality code and innovative solutions under tight deadlines.',
  //     project: 'Employee Management Dashboard',
  //     linkedIn: 'https://linkedin.com/in/emily-rodriguez'
  //   },
  //   {
  //     name: 'David Kumar',
  //     role: 'DevOps Engineer',
  //     company: 'CloudTech Systems',
  //     avatar: '👨‍🔧',
  //     rating: 5,
  //     text: 'Aditya\'s understanding of cloud technologies and microservices architecture is impressive. He helped us migrate our monolithic application to a modern, scalable microservices architecture.',
  //     project: 'Microservices Migration',
  //     linkedIn: 'https://linkedin.com/in/david-kumar'
  //   },
  //   {
  //     name: 'Lisa Wang',
  //     role: 'Frontend Team Lead',
  //     company: 'UX Innovations',
  //     avatar: '👩‍🎨',
  //     rating: 5,
  //     text: 'Aditya bridges the gap between backend and frontend beautifully. His Angular and React skills, combined with his API design expertise, made our collaboration seamless and productive.',
  //     project: 'Analytics Dashboard',
  //     linkedIn: 'https://linkedin.com/in/lisa-wang'
  //   },
  //   {
  //     name: 'James Thompson',
  //     role: 'CTO',
  //     company: 'StartupHub',
  //     avatar: '👨‍💼',
  //     rating: 5,
  //     text: 'Aditya delivered a complex e-commerce platform that handles thousands of transactions daily. His code quality and system design skills are top-notch. Highly recommend for any enterprise project.',
  //     project: 'E-commerce Platform',
  //     linkedIn: 'https://linkedin.com/in/james-thompson'
  //   }
  // ];

  // Dynamic pie chart data for testimonials analysis
  const testimonialAnalytics = [
    { name: 'Excellent', value: 75, color: '#10B981' },
    { name: 'Very Good', value: 20, color: '#3B82F6' },
    { name: 'Good', value: 5, color: '#F59E0B' }
  ];

  const projectTypeDistribution = [
    { name: 'Enterprise Systems', value: 40, color: '#8B5CF6' },
    { name: 'Web Applications', value: 35, color: '#3B82F6' },
    { name: 'API Development', value: 15, color: '#06B6D4' },
    { name: 'Microservices', value: 10, color: '#F59E0B' }
  ];

  const clientSectorAnalysis = [
    { name: 'Tech Companies', value: 45, color: '#3B82F6' },
    { name: 'Financial Services', value: 25, color: '#10B981' },
    { name: 'Healthcare', value: 15, color: '#F59E0B' },
    { name: 'Construction', value: 15, color: '#8B5CF6' }
  ];

  const stats = [
    {
      value: '98%',
      label: 'Client Satisfaction',
      icon: '😊'
    },
    {
      value: '15+',
      label: 'Happy Clients',
      icon: '🤝'
    },
    {
      value: '50+',
      label: 'Projects Delivered',
      icon: '🚀'
    },
    {
      value: '24/7',
      label: 'Support Commitment',
      icon: '💪'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-yellow-500 fill-current' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Client Testimonials
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            What colleagues and clients say about working with me
          </p>
        </div>

        {/* Testimonials Analytics Dashboard */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16 fade-in-delay-1">
          {/* Feedback Quality Distribution */}
          <Card className="luxury-glass premium-card-hover electric-border">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <Award className="w-5 h-5 text-primary mr-2" />
                <h3 className="text-lg font-bold gradient-text">Feedback Quality</h3>
              </div>
              <ChartContainer
                config={{
                  excellent: { label: "Excellent", color: "hsl(var(--chart-1))" },
                  verygood: { label: "Very Good", color: "hsl(var(--chart-2))" },
                  good: { label: "Good", color: "hsl(var(--chart-3))" }
                }}
                className="h-[200px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={testimonialAnalytics}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ value }) => `${value}%`}
                    >
                      {testimonialAnalytics.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Project Types */}
          <Card className="luxury-glass premium-card-hover electric-border">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <TrendingUp className="w-5 h-5 text-primary mr-2" />
                <h3 className="text-lg font-bold gradient-text">Project Types</h3>
              </div>
              <ChartContainer
                config={{
                  enterprise: { label: "Enterprise", color: "hsl(var(--chart-1))" },
                  web: { label: "Web Apps", color: "hsl(var(--chart-2))" },
                  api: { label: "APIs", color: "hsl(var(--chart-3))" },
                  microservices: { label: "Microservices", color: "hsl(var(--chart-4))" }
                }}
                className="h-[200px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={projectTypeDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                      label={({ value }) => `${value}%`}
                    >
                      {projectTypeDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Client Sectors */}
          <Card className="luxury-glass premium-card-hover electric-border">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <Users className="w-5 h-5 text-primary mr-2" />
                <h3 className="text-lg font-bold gradient-text">Client Sectors</h3>
              </div>
              <ChartContainer
                config={{
                  tech: { label: "Tech", color: "hsl(var(--chart-1))" },
                  finance: { label: "Finance", color: "hsl(var(--chart-2))" },
                  healthcare: { label: "Healthcare", color: "hsl(var(--chart-3))" },
                  construction: { label: "Construction", color: "hsl(var(--chart-4))" }
                }}
                className="h-[200px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={clientSectorAnalysis}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                      label={({ value }) => `${value}%`}
                    >
                      {clientSectorAnalysis.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 fade-in-delay-1">
          {stats.map((stat, index) => (
            <Card key={index} className="luxury-glass premium-card-hover text-center">
              <CardContent className="p-6">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 fade-in-delay-2">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="luxury-glass premium-card-hover electric-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{testimonial.avatar}</div>
                    <div>
                      <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  <Quote className="w-6 h-6 text-primary/30" />
                </div>

                {/* Company & Rating */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Building className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{testimonial.company}</span>
                  </div>
                  <div className="flex space-x-1">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>

                {/* Testimonial Text */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  "{testimonial.text}"
                </p>

                {/* Project Badge */}
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    {testimonial.project}
                  </Badge>
                  <a
                    href={testimonial.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-xs text-primary hover:text-primary-light transition-colors"
                  >
                    <Linkedin className="w-3 h-3 mr-1" />
                    LinkedIn
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center fade-in-delay-3">
          <div className="luxury-glass rounded-3xl p-10 max-w-4xl mx-auto electric-border">
            <h3 className="text-3xl font-bold gradient-text mb-6">
              Ready to Work Together?
            </h3>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Join the list of satisfied clients who have experienced 
              <span className="text-primary font-semibold"> exceptional technical expertise</span>, 
              <span className="text-accent font-semibold"> reliable delivery</span>, and 
              <span className="text-accent-gold font-semibold"> outstanding collaboration</span>.
            </p>
            <div className="flex justify-center space-x-6">
              <div className="text-center">
                <div className="text-2xl mb-2">🏆</div>
                <div className="text-sm text-muted-foreground">Quality Assured</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">⚡</div>
                <div className="text-sm text-muted-foreground">Fast Delivery</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🤝</div>
                <div className="text-sm text-muted-foreground">Great Communication</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🔄</div>
                <div className="text-sm text-muted-foreground">Ongoing Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;