import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Download, 
  RefreshCw, 
  Calendar,
  FileText,
  AlertCircle,
  CheckCircle2
} from "lucide-react"

const stats = [
  {
    title: "Total Scraped",
    value: "2,847",
    change: "+12.3%",
    icon: BarChart3,
    color: "text-primary",
  },
  {
    title: "Active Monitors",
    value: "15",
    change: "+2",
    icon: Users,
    color: "text-accent",
  },
  {
    title: "Success Rate",
    value: "98.2%",
    change: "+0.8%",
    icon: TrendingUp,
    color: "text-green-500",
  },
  {
    title: "Data Points",
    value: "45.2K",
    change: "+5.1%",
    icon: FileText,
    color: "text-orange-500",
  },
]

const recentActivity = [
  {
    id: 1,
    action: "Data scraped successfully",
    target: "JOSAA Round 1 Results",
    time: "2 minutes ago",
    status: "success",
  },
  {
    id: 2,
    action: "Monitor started",
    target: "Cutoff Trends Analysis",
    time: "15 minutes ago",
    status: "info",
  },
  {
    id: 3,
    action: "Export completed",
    target: "Institute Rankings CSV",
    time: "1 hour ago",
    status: "success",
  },
  {
    id: 4,
    action: "Alert triggered",
    target: "High traffic detected",
    time: "2 hours ago",
    status: "warning",
  },
]

export default function Dashboard() {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-surface pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 animate-slide-up">
          <div>
            <h1 className="text-3xl font-bold text-gradient-primary mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Monitor your JOSAA scraping activities and insights</p>
          </div>
          <div className="flex space-x-3 mt-4 sm:mt-0">
            <Button 
              variant="outline" 
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="hover-lift transition-smooth"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button className="bg-gradient-primary hover:shadow-glow transition-smooth">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card 
              key={stat.title} 
              className="hover-lift transition-smooth animate-slide-up glass"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">{stat.change}</span> from last period
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Activity Monitor */}
          <Card className="lg:col-span-2 hover-lift transition-smooth glass">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-primary" />
                Scraping Activity
              </CardTitle>
              <CardDescription>Real-time monitoring of data collection</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Current Progress</span>
                  <Badge variant="secondary">In Progress</Badge>
                </div>
                <Progress value={72} className="w-full" />
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Processing</p>
                    <p className="font-medium">Round 6 Allocations</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">ETA</p>
                    <p className="font-medium">~5 minutes</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="hover-lift transition-smooth glass">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-accent" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh Data
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Export Results
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Analytics
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="lg:col-span-3 hover-lift transition-smooth glass">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="h-5 w-5 mr-2 text-orange-500" />
                Recent Activity
              </CardTitle>
              <CardDescription>Latest updates from your scraping operations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 rounded-lg bg-muted/30">
                    <div className={`p-2 rounded-full ${
                      activity.status === 'success' ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400' :
                      activity.status === 'warning' ? 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-400' :
                      'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400'
                    }`}>
                      {activity.status === 'success' ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <AlertCircle className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">{activity.target}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}