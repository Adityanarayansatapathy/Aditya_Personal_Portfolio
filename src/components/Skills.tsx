import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Code, 
  Database, 
  Globe, 
  Settings, 
  Cloud, 
  GitBranch,
  Server,
  Smartphone,
  Boxes,
  Workflow,
  TrendingUp,
  Award,
  Target
} from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

// const getSkillColor = (skill: any) => {
//   const colorMap: Record<string, string> = {
//     Java: '#F97316',
//     'Spring Boot': '#22C55E',
//     Microservices: '#3B82F6',
//     'REST APIs': '#8B5CF6',
//     'Spring Security': '#EF4444',
//     'Hibernate/JPA': '#EAB308',

//     Angular: '#DC2626',
//     React: '#38BDF8',
//     TypeScript: '#2563EB',
//     JavaScript: '#FACC15',
//     'HTML/CSS': '#FB923C',
//     'Tailwind CSS': '#06B6D4',
//     Bootstrap: '#7C3AED',

//     MySQL: '#2563EB',
//     Oracle: '#B91C1C',
//     MongoDB: '#16A34A',
//     Redis: '#DC2626',
//     PostgreSQL: '#1D4ED8',

//     AWS: '#F59E0B',
//     Docker: '#0EA5E9',
//     Jenkins: '#6B7280',
//     Kubernetes: '#2563EB',

//     Git: '#F97316',
//     Eclipse: '#6366F1',
//     'IntelliJ IDEA': '#000000',
//     'VS Code': '#3B82F6',
//     Postman: '#FB923C',
//     Jira: '#2563EB',
//     Maven: '#EF4444'
//   };

//   return colorMap[skill.name] || '#3B82F6';
// };

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const skillCategories = [
    { id: 'all', name: 'All Skills', icon: Code },
    { id: 'backend', name: 'Backend', icon: Server },
    { id: 'frontend', name: 'Frontend', icon: Globe },
    { id: 'database', name: 'Database', icon: Database },
    { id: 'cloud', name: 'Cloud & DevOps', icon: Cloud },
    { id: 'tools', name: 'Tools', icon: Settings }
  ];

 const skills = [
  // Backend
  { name: 'Java', level: 95, category: 'backend', icon: '☕', color: 'bg-orange-500' },
  { name: 'Spring Boot', level: 90, category: 'backend', icon: '🌱', color: 'bg-green-500' },
  { name: 'Microservices', level: 85, category: 'backend', icon: '🔗', color: 'bg-blue-500' },
  { name: 'REST APIs', level: 90, category: 'backend', icon: '🌐', color: 'bg-purple-500' },
  { name: 'Spring Security', level: 80, category: 'backend', icon: '🛡️', color: 'bg-red-500' },
  { name: 'Hibernate/JPA', level: 85, category: 'backend', icon: '🗄️', color: 'bg-yellow-500' },

  // Frontend
  { name: 'Angular', level: 88, category: 'frontend', icon: '🅰️', color: 'bg-red-600' },
  { name: 'React', level: 85, category: 'frontend', icon: '⚛️', color: 'bg-blue-400' },
  { name: 'TypeScript', level: 90, category: 'frontend', icon: '📘', color: 'bg-blue-600' },
  { name: 'JavaScript', level: 90, category: 'frontend', icon: '📜', color: 'bg-yellow-400' },
  { name: 'HTML/CSS', level: 92, category: 'frontend', icon: '🎨', color: 'bg-orange-400' },
  { name: 'Tailwind CSS', level: 85, category: 'frontend', icon: '💨', color: 'bg-cyan-500' },
  { name: 'Bootstrap', level: 80, category: 'frontend', icon: '📚', color: 'bg-purple-600' },

  // Database
  { name: 'MySQL', level: 90, category: 'database', icon: '🐬', color: 'bg-blue-700' },
  { name: 'Oracle', level: 75, category: 'database', icon: '🏛️', color: 'bg-red-700' },
  { name: 'MongoDB', level: 70, category: 'database', icon: '🍃', color: 'bg-green-600' },
  { name: 'Redis', level: 65, category: 'database', icon: '🧩', color: 'bg-red-600' },
  { name: 'PostgreSQL', level: 75, category: 'database', icon: '🗄️', color: 'bg-blue-700' },

  // Cloud & DevOps
  { name: 'AWS', level: 75, category: 'cloud', icon: '☁️', color: 'bg-orange-600' },
  { name: 'Docker', level: 80, category: 'cloud', icon: '🐳', color: 'bg-blue-500' },
  { name: 'Jenkins', level: 70, category: 'cloud', icon: '🤖', color: 'bg-gray-600' },
  { name: 'Kubernetes', level: 65, category: 'cloud', icon: '☸️', color: 'bg-blue-600' },

  // Tools
  { name: 'Git', level: 90, category: 'tools', icon: '🔧', color: 'bg-orange-500' },
  { name: 'Eclipse', level: 85, category: 'tools', icon: '💻', color: 'bg-indigo-600' },
  { name: 'IntelliJ IDEA', level: 95, category: 'tools', icon: '🧠', color: 'bg-black' },
  { name: 'VS Code', level: 90, category: 'tools', icon: '📝', color: 'bg-blue-500' },
  { name: 'Postman', level: 85, category: 'tools', icon: '📮', color: 'bg-orange-500' },
  { name: 'Jira', level: 75, category: 'tools', icon: '📊', color: 'bg-blue-600' },
  { name: 'Maven', level: 85, category: 'tools', icon: '⚙️', color: 'bg-red-500' },
  { name: 'GitHub Copilot', level: 85, category: 'ai-tools', icon: '🤖', color: 'bg-gray-900' },
{ name: 'Figma AI', level: 80, category: 'ai-tools', icon: '🎨', color: 'bg-purple-500' },
{ name: 'Vercel', level: 90, category: 'ai-tools', icon: '▲', color: 'bg-black' }
];


  // Data for pie charts
  const skillCategoryData = [
    { name: 'Backend', value: 35, color: '#3B82F6' },
    { name: 'Frontend', value: 30, color: '#8B5CF6' },
    { name: 'Database', value: 15, color: '#06B6D4' },
    { name: 'Cloud & DevOps', value: 12, color: '#F59E0B' },
    { name: 'Tools', value: 8, color: '#10B981' }
  ];

  const experienceData = [
    { name: 'Java', years: 3, level: 95 },
    { name: 'Spring Boot', years: 2.5, level: 90 },
    { name: 'Angular', years: 2, level: 88 },
    { name: 'React', years: 1.8, level: 85 },
    { name: 'MySQL', years: 2.5, level: 90 },
    { name: 'AWS', years: 1.5, level: 75 }
  ];

  const radarData = [
    { skill: 'Frontend Development', A: 95, fullMark: 100 },
    { skill: 'Backend Development', A: 85, fullMark: 100 },
    { skill: 'Database Design', A: 90, fullMark: 100 },
    { skill: 'Cloud Services', A: 75, fullMark: 100 },
    { skill: 'System Architecture', A: 80, fullMark: 100 },
    { skill: 'API Development', A: 92, fullMark: 100 }
  ];

  const proficiencyData = [
    { category: 'Frontend Technologies', skills: ['Angular', 'React', 'TypeScript', 'JavaScript'], proficiency: 95 },
    { category: 'Backend Ecosystem', skills: ['Core Java', 'Spring Boot', 'Hibernate' , 'Reast APIs'], proficiency: 85 },
    { category: 'Database Technologies', skills: ['MySQL', 'Oracle', 'MongoDB'], proficiency: 80 },
    { category: 'Cloud & DevOps', skills: ['AWS', 'Docker', 'Jenkins'], proficiency: 75 },
    { category: 'Development Tools', skills: ['Git', 'IntelliJIdea', 'VS Code'], proficiency: 70 },
    {
    category: 'Other Technologies',  // You can rename this as you like
    skills: ['Redis', 'Elasticsearch', 'Kafka', 'Maven/Gradle' , 'AI and AI tools'],
    proficiency: 65
    }
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  const getSkillIcon = (category: string) => {
    const categoryIcons: { [key: string]: unknown } = {
      backend: Server,
      frontend: Globe,
      database: Database,
      cloud: Cloud,
      tools: Settings
    };
    return categoryIcons[category] || Code;
  };

  const COLORS = ['#3B82F6', '#8B5CF6', '#06B6D4', '#F59E0B', '#10B981'];

  // Career highlights data
  const careerHighlights = [
    { name: 'Projects Completed', value: 15, color: '#3B82F6' },
    { name: 'Client Satisfaction', value: 98, color: '#10B981' },
    { name: 'Code Quality Score', value: 92, color: '#8B5CF6' },
    { name: 'Team Collaboration', value: 95, color: '#F59E0B' }
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Technical Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive visualization of my technical skills, experience levels, and proficiency across different technologies
          </p>
        </div>

        {/* Skills Analytics Dashboard */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16 fade-in-delay-1">
          {/* Skills Distribution Chart */}
          <Card className="luxury-glass premium-card-hover electric-border">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Target className="w-6 h-6 text-primary mr-3" />
                <h3 className="text-2xl font-bold gradient-text">Skills Distribution</h3>
              </div>
              <ChartContainer
                config={{
                  backend: { label: "Backend", color: "hsl(var(--chart-1))" },
                  frontend: { label: "Frontend", color: "hsl(var(--chart-2))" },
                  database: { label: "Database", color: "hsl(var(--chart-3))" },
                  cloud: { label: "Cloud & DevOps", color: "hsl(var(--chart-4))" },
                  tools: { label: "Tools", color: "hsl(var(--chart-5))" }
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={skillCategoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name}\n${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {skillCategoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Career Highlights Chart */}
          <Card className="luxury-glass premium-card-hover electric-border">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Award className="w-6 h-6 text-primary mr-3" />
                <h3 className="text-2xl font-bold gradient-text">Career Highlights</h3>
              </div>
              <ChartContainer
                config={{
                  projects: { label: "Projects", color: "hsl(var(--chart-1))" },
                  satisfaction: { label: "Satisfaction", color: "hsl(var(--chart-2))" },
                  quality: { label: "Quality", color: "hsl(var(--chart-3))" },
                  collaboration: { label: "Collaboration", color: "hsl(var(--chart-4))" }
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={careerHighlights}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={110}
                      paddingAngle={3}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}${name.includes('Score') || name.includes('Satisfaction') || name.includes('Collaboration') ? '%' : ''}`}
                      labelLine={false}
                    >
                      {careerHighlights.map((entry, index) => (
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

        {/* Radar Chart - Skill Areas */}
        <div className="mb-16 fade-in-delay-2">
          <Card className="luxury-glass premium-card-hover electric-border">
            <CardContent className="p-8">
              <div className="flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-primary mr-3" />
                <h3 className="text-2xl font-bold gradient-text">Technical Competency Radar</h3>
              </div>
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData} margin={{ top: 20, right: 80, bottom: 20, left: 80 }}>
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis 
                      dataKey="skill" 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    />
                    <PolarRadiusAxis 
                      angle={30} 
                      domain={[0, 100]} 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                    />
                    <Radar
                      name="Proficiency"
                      dataKey="A"
                      stroke="#3B82F6"
                      fill="#3B82F6"
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }} 
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Proficiency Meters */}
        <div className="mb-16 fade-in-delay-2">
          <h3 className="text-3xl font-bold gradient-text text-center mb-8">Technology Proficiency</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {proficiencyData.map((item, index) => (
              <Card key={index} className="luxury-glass premium-card-hover">
                <CardContent className="p-6">
                  <h4 className="text-lg font-bold text-foreground mb-4">{item.category}</h4>
                  <div className="space-y-3 mb-4">
                    {item.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="mr-2 mb-2">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Proficiency</span>
                      <span className="font-bold text-primary">{item.proficiency}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-primary rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: `${item.proficiency}%`,
                          animationDelay: `${index * 0.2}s`
                        }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 fade-in-delay-1">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 ${
                  activeCategory === category.id 
                    ? 'btn-hero' 
                    : 'btn-ghost'
                } group`}
              >
                <Icon className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                {category.name}
              </Button>
            );
          })}
        </div>

        {/* Skills Grid - Individual Donut Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 fade-in-delay-2">
          {filteredSkills.map((skill, index) => (
            <Card 
              key={skill.name} 
              className="luxury-glass premium-card-hover group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{skill.icon}</div>
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {skill.name}
                      </h3>
                      <Badge variant="secondary" className="text-xs">
                        {skill.category}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Individual Donut Chart */}
                <div className="relative h-32 mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Proficiency', value: skill.level, fill: '#3B82F6' },
                          { name: 'Remaining', value: 100 - skill.level, fill: '#E5E7EB' }
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={30}
                        outerRadius={50}
                        startAngle={90}
                        endAngle={450}
                        dataKey="value"
                      >
                        <Cell key="proficiency" fill="#3B82F6" />
                        <Cell key="remaining" fill="hsl(var(--muted))" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold text-primary">{skill.level}%</span>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-xs text-muted-foreground">Proficiency Level</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Skill Summary Stats */}
        <div className="mt-16 fade-in-delay-3">
          <div className="luxury-glass rounded-3xl p-10 electric-border">
            <h3 className="text-3xl font-bold text-center gradient-text mb-10">
              Technical Arsenal
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">8+</div>
                <div className="text-muted-foreground">Backend Technologies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">6+</div>
                <div className="text-muted-foreground">Frontend Frameworks</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">4+</div>
                <div className="text-muted-foreground">Database Systems</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">10+</div>
                <div className="text-muted-foreground">Development Tools</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;