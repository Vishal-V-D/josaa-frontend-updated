import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  Activity,
  Calendar,
  Download,
  RefreshCw,
  Target
} from "lucide-react"

const trendData = [
  { institute: "IIT Delhi", trend: "up", change: "+15%", category: "CSE" },
  { institute: "IIT Bombay", trend: "up", change: "+12%", category: "EE" },
  { institute: "IIT Kanpur", trend: "down", change: "-3%", category: "ME" },
  { institute: "NIT Trichy", trend: "up", change: "+8%", category: "CSE" },
  { institute: "IIIT Hyderabad", trend: "up", change: "+22%", category: "CSE" },
]

const categoryStats = [
  { name: "Computer Science & AI", percentage: 45, color: "bg-gradient-primary" },
  { name: "Electrical & Electronics", percentage: 20, color: "bg-gradient-secondary" },
  { name: "Mechanical & Aerospace", percentage: 15, color: "bg-gradient-cyan-orange" },
  { name: "Civil & Architecture", percentage: 12, color: "bg-gradient-purple-pink" },
  { name: "Chemical & Bio-tech", percentage: 8, color: "bg-gradient-hero" },
]

export default function Analytics() {
  return (
    <div className="min-h-screen bg-gradient-surface pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 animate-slide-up">
          <div>
            <h1 className="text-3xl font-bold text-gradient-hero mb-2">Analytics Dashboard</h1>
            <p className="text-gradient-cyan-orange">Advanced AI-powered insights into JOSAA trends, patterns, and predictive analytics</p>
          </div>
          <div className="flex space-x-3 mt-4 sm:mt-0">
            <Button variant="outline" className="hover-lift transition-smooth">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button className="bg-gradient-primary hover:shadow-glow transition-smooth">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="hover-lift transition-smooth glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gradient-cyan-orange">Avg. Cutoff Trend</CardTitle>
              <TrendingUp className="h-4 w-4 text-gradient-hero" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gradient-primary">+12.5%</div>
              <p className="text-xs text-gradient-purple-pink">Compared to last year</p>
            </CardContent>
          </Card>

          <Card className="hover-lift transition-smooth glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gradient-cyan-orange">Most Competitive</CardTitle>
              <Target className="h-4 w-4 text-gradient-hero" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gradient-secondary">CSE + AI</div>
              <p className="text-xs text-gradient-purple-pink">Computer Science & AI</p>
            </CardContent>
          </Card>

          <Card className="hover-lift transition-smooth glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gradient-cyan-orange">Total Applicants</CardTitle>
              <Activity className="h-4 w-4 text-gradient-hero" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gradient-primary">12.8L</div>
              <p className="text-xs text-gradient-purple-pink">+12% from last year</p>
            </CardContent>
          </Card>

          <Card className="hover-lift transition-smooth glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gradient-cyan-orange">Seat Utilization</CardTitle>
              <PieChart className="h-4 w-4 text-gradient-hero" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gradient-secondary">94.7%</div>
              <p className="text-xs text-gradient-purple-pink">Highest ever recorded</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Trending Institutes */}
          <Card className="hover-lift transition-smooth glass">
            <CardHeader>
              <CardTitle className="flex items-center text-gradient-hero">
                <TrendingUp className="h-5 w-5 mr-2 text-gradient-primary" />
                AI-Powered Institute Trends
              </CardTitle>
              <CardDescription className="text-gradient-purple-pink">Real-time analysis of institutes with significant cutoff changes and predictions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trendData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-full ${
                        item.trend === 'up' ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400' :
                        'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400'
                      }`}>
                        <TrendingUp className={`h-4 w-4 ${item.trend === 'down' ? 'rotate-180' : ''}`} />
                      </div>
                      <div>
                        <p className="font-medium">{item.institute}</p>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                      </div>
                    </div>
                    <Badge variant={item.trend === 'up' ? 'default' : 'destructive'}>
                      {item.change}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Program Distribution */}
          <Card className="hover-lift transition-smooth glass">
            <CardHeader>
              <CardTitle className="flex items-center text-gradient-hero">
                <PieChart className="h-5 w-5 mr-2 text-gradient-secondary" />
                Advanced Program Analytics
              </CardTitle>
              <CardDescription className="text-gradient-cyan-orange">Real-time distribution of engineering branches with AI-driven insights</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {categoryStats.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gradient-hero">{category.name}</span>
                      <span className="text-gradient-purple-pink font-bold">{category.percentage}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${category.color} transition-all duration-500 ease-out`}
                        style={{ width: `${category.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Analytics */}
        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center text-gradient-hero">
              <BarChart3 className="h-5 w-5 mr-2 text-gradient-primary" />
              AI-Enhanced Round-wise Analysis
            </CardTitle>
            <CardDescription className="text-gradient-cyan-orange">Advanced seat allocation trends with predictive modeling across all counseling rounds</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="text-center p-4 rounded-lg bg-muted/30">
                  <div className="text-2xl font-bold text-gradient-hero mb-1">Round {i + 1}</div>
                  <div className="text-sm text-gradient-purple-pink mb-2 font-medium">
                    {Math.floor(Math.random() * 5000 + 15000)} seats
                  </div>
                  <div className="h-20 bg-muted rounded relative overflow-hidden">
                    <div 
                      className="absolute bottom-0 left-0 right-0 bg-gradient-primary transition-all duration-700 ease-out"
                      style={{ height: `${Math.floor(Math.random() * 80 + 20)}%` }}
                    />
                  </div>
                  <div className="text-xs text-gradient-cyan-orange mt-2 font-medium">
                    {Math.floor(Math.random() * 15 + 85)}% filled
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}