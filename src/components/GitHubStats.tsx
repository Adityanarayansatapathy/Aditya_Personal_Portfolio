import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, GitBranch, Star, Users, Code, Calendar, TrendingUp, Award } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from 'recharts';
import { useCountAnimation } from '@/hooks/useCountAnimation';

const GitHubStats = () => {
  // Animated counters for stats
  const reposCount = useCountAnimation({ end: 42, duration: 2000, delay: 200 });
  const starsCount = useCountAnimation({ end: 234, duration: 2500, delay: 400 });
  const commitsCount = useCountAnimation({ end: 1256, duration: 3000, delay: 600 });
  const streakCount = useCountAnimation({ end: 23, duration: 1500, delay: 800 });
  const contributionData = [
    { month: 'Jan', commits: 45, pullRequests: 12, issues: 8 },
    { month: 'Feb', commits: 52, pullRequests: 15, issues: 10 },
    { month: 'Mar', commits: 38, pullRequests: 9, issues: 6 },
    { month: 'Apr', commits: 67, pullRequests: 18, issues: 12 },
    { month: 'May', commits: 71, pullRequests: 22, issues: 14 },
    { month: 'Jun', commits: 59, pullRequests: 16, issues: 11 },
    { month: 'Jul', commits: 84, pullRequests: 25, issues: 18 },
    { month: 'Aug', commits: 73, pullRequests: 20, issues: 15 },
    { month: 'Sep', commits: 66, pullRequests: 17, issues: 13 },
    { month: 'Oct', commits: 89, pullRequests: 28, issues: 20 },
    { month: 'Nov', commits: 95, pullRequests: 31, issues: 22 },
    { month: 'Dec', commits: 78, pullRequests: 24, issues: 16 }
  ];

  const languageStats = [
    { language: 'Java', percentage: 45, lines: 125000, color: '#f89820' },
    { language: 'TypeScript', percentage: 25, lines: 68000, color: '#3178c6' },
    { language: 'JavaScript', percentage: 15, lines: 42000, color: '#f1e05a' },
    { language: 'SQL', percentage: 8, lines: 22000, color: '#e38c00' },
    { language: 'HTML/CSS', percentage: 5, lines: 14000, color: '#e34c26' },
    { language: 'Python', percentage: 2, lines: 5500, color: '#3572A5' }
  ];

  const repositories = [
    {
      name: 'loan-management-system',
      description: 'Enterprise loan management platform built with Spring Boot and Angular',
      language: 'Java',
      stars: 45,
      forks: 12,
      watchers: 8,
      lastUpdate: '2 days ago',
      isPrivate: false,
      topics: ['spring-boot', 'angular', 'microservices', 'fintech']
    },
    {
      name: 'construction-erp',
      description: 'Complete ERP solution for construction project management',
      language: 'Java',
      stars: 32,
      forks: 8,
      watchers: 5,
      lastUpdate: '1 week ago',
      isPrivate: false,
      topics: ['erp', 'spring-boot', 'oracle', 'project-management']
    },
    {
      name: 'employee-dashboard',
      description: 'Modern HR management system with React and Spring Boot',
      language: 'TypeScript',
      stars: 28,
      forks: 6,
      watchers: 4,
      lastUpdate: '3 days ago',
      isPrivate: false,
      topics: ['react', 'hr-management', 'postgresql', 'redis']
    },
    {
      name: 'analytics-dashboard',
      description: 'Real-time business intelligence dashboard with interactive charts',
      language: 'TypeScript',
      stars: 38,
      forks: 10,
      watchers: 7,
      lastUpdate: '5 days ago',
      isPrivate: false,
      topics: ['react', 'analytics', 'd3js', 'websocket']
    },
    {
      name: 'microservices-ecommerce',
      description: 'Scalable e-commerce backend with microservices architecture',
      language: 'Java',
      stars: 67,
      forks: 23,
      watchers: 15,
      lastUpdate: '1 day ago',
      isPrivate: false,
      topics: ['microservices', 'docker', 'kubernetes', 'aws']
    },
    {
      name: 'task-management-pwa',
      description: 'Progressive web app for team task management',
      language: 'TypeScript',
      stars: 24,
      forks: 5,
      watchers: 3,
      lastUpdate: '4 days ago',
      isPrivate: false,
      topics: ['pwa', 'react', 'offline-first', 'service-worker']
    }
  ];

  const githubStats = {
    totalRepos: 42,
    totalStars: 234,
    totalForks: 64,
    totalCommits: 1256,
    totalContributions: 852,
    currentStreak: 23,
    longestStreak: 87,
    profileViews: 1543
  };

  const achievements = [
    { title: 'Arctic Code Vault Contributor', icon: '🏔️', description: 'Code preserved in the Arctic Code Vault' },
    { title: 'Pull Shark', icon: '🦈', description: 'Opened multiple pull requests' },
    { title: 'Quickdraw', icon: '⚡', description: 'Closed issues and PRs quickly' },
    { title: 'YOLO', icon: '🎯', description: 'Merged pull requests without reviews' }
  ];

  return (
    <section id="github-stats" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            GitHub Analytics
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Open source contributions, coding patterns, and development activity insights
          </p>
        </div>

        {/* GitHub Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 fade-in-delay-1">
          <Card className="luxury-glass premium-card-hover text-center">
            <CardContent className="p-6">
              <Github className="w-8 h-8 text-primary mx-auto mb-2" />
              <div 
                ref={reposCount.elementRef}
                className="text-2xl font-bold text-primary mb-1 tabular-nums"
              >
                {reposCount.count}
              </div>
              <div className="text-sm text-muted-foreground">Repositories</div>
            </CardContent>
          </Card>

          <Card className="luxury-glass premium-card-hover text-center">
            <CardContent className="p-6">
              <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <div 
                ref={starsCount.elementRef}
                className="text-2xl font-bold text-primary mb-1 tabular-nums"
              >
                {starsCount.count}
              </div>
              <div className="text-sm text-muted-foreground">Total Stars</div>
            </CardContent>
          </Card>

          <Card className="luxury-glass premium-card-hover text-center">
            <CardContent className="p-6">
              <GitBranch className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <div 
                ref={commitsCount.elementRef}
                className="text-2xl font-bold text-primary mb-1 tabular-nums"
              >
                {commitsCount.count.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Commits</div>
            </CardContent>
          </Card>

          <Card className="luxury-glass premium-card-hover text-center">
            <CardContent className="p-6">
              <TrendingUp className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <div 
                ref={streakCount.elementRef}
                className="text-2xl font-bold text-primary mb-1 tabular-nums"
              >
                {streakCount.count}
              </div>
              <div className="text-sm text-muted-foreground">Day Streak</div>
            </CardContent>
          </Card>
        </div>

        {/* Contribution Activity & Language Stats */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16 fade-in-delay-2">
          {/* Contribution Chart */}
          <Card className="luxury-glass premium-card-hover electric-border">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Calendar className="w-6 h-6 text-primary mr-3" />
                <h3 className="text-2xl font-bold gradient-text">Contribution Activity</h3>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={contributionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="month" 
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                    />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }} 
                    />
                    <Area
                      type="monotone"
                      dataKey="commits"
                      stackId="1"
                      stroke="#3B82F6"
                      fill="#3B82F6"
                      fillOpacity={0.3}
                    />
                    <Area
                      type="monotone"
                      dataKey="pullRequests"
                      stackId="1"
                      stroke="#8B5CF6"
                      fill="#8B5CF6"
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Language Distribution */}
          <Card className="luxury-glass premium-card-hover electric-border">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Code className="w-6 h-6 text-primary mr-3" />
                <h3 className="text-2xl font-bold gradient-text">Language Distribution</h3>
              </div>
              <div className="space-y-4">
                {languageStats.map((lang, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: lang.color }}
                        ></div>
                        <span className="text-sm font-medium">{lang.language}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-primary">{lang.percentage}%</div>
                        <div className="text-xs text-muted-foreground">{lang.lines.toLocaleString()} lines</div>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all duration-1000"
                        style={{ 
                          width: `${lang.percentage}%`,
                          backgroundColor: lang.color
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Repositories */}
        <div className="mb-16 fade-in-delay-3">
          <h3 className="text-3xl font-bold gradient-text text-center mb-8">Featured Repositories</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repositories.map((repo, index) => (
              <Card 
                key={index} 
                className="luxury-glass premium-card-hover electric-border"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Github className="w-5 h-5 text-primary" />
                      <h4 className="text-lg font-bold text-foreground">{repo.name}</h4>
                    </div>
                    {!repo.isPrivate && <Badge variant="outline" className="text-xs">Public</Badge>}
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {repo.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {repo.topics.slice(0, 3).map((topic, topicIndex) => (
                      <Badge 
                        key={topicIndex} 
                        variant="outline" 
                        className="text-xs"
                      >
                        {topic}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: languageStats.find(l => l.language === repo.language)?.color || '#ccc' }}
                        ></div>
                        <span>{repo.language}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3" />
                        <span>{repo.stars}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <GitBranch className="w-3 h-3" />
                        <span>{repo.forks}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-muted-foreground">
                    Updated {repo.lastUpdate}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* GitHub Achievements */}
        <div className="fade-in-delay-3">
          <h3 className="text-3xl font-bold gradient-text text-center mb-8">GitHub Achievements</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <Card 
                key={index} 
                className="luxury-glass premium-card-hover text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{achievement.icon}</div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GitHubStats;