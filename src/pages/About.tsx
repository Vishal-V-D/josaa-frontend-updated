import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Github, 
  Twitter, 
  Mail, 
  Heart,
  Target,
  Zap,
  Users,
  Code,
  Database,
  Shield
} from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Real-time data scraping with minimal latency and maximum efficiency."
  },
  {
    icon: Database,
    title: "Comprehensive Data",
    description: "Complete JOSAA database with historical trends and predictions."
  },
  {
    icon: Shield,
    title: "Reliable & Secure",
    description: "Enterprise-grade security with 99.9% uptime guarantee."
  },
  {
    icon: Code,
    title: "Modern Tech Stack",
    description: "Built with cutting-edge technologies for optimal performance."
  }
]

const team = [
  {
    name: "Alex Chen",
    role: "Lead Developer",
    description: "Full-stack engineer with 5+ years in web scraping and data analytics.",
    image: "AC",
    social: { github: "#", twitter: "#", email: "alex@decodex.dev" }
  },
  {
    name: "Priya Sharma",
    role: "Data Scientist",
    description: "ML expert specializing in educational data and predictive modeling.",
    image: "PS",
    social: { github: "#", twitter: "#", email: "priya@decodex.dev" }
  },
  {
    name: "Raj Patel",
    role: "UI/UX Designer",
    description: "Design guru creating intuitive experiences for complex data.",
    image: "RP",
    social: { github: "#", twitter: "#", email: "raj@decodex.dev" }
  }
]

const stats = [
  { label: "Active Users", value: "10K+", color: "text-primary" },
  { label: "Data Points", value: "1M+", color: "text-accent" },
  { label: "Institutes Covered", value: "150+", color: "text-green-500" },
  { label: "Success Rate", value: "99.9%", color: "text-orange-500" }
]

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-surface pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="bg-gradient-primary p-4 w-20 h-20 rounded-2xl mx-auto mb-6 animate-pulse-glow">
            <Target className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gradient-primary mb-6">
            About DecodeX
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're on a mission to democratize access to JOSAA counseling data, 
            helping thousands of students make informed decisions about their engineering future.
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-16 glass hover-lift transition-smooth">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              To provide the most comprehensive, accurate, and accessible JOSAA data platform 
              that empowers students with real-time insights, historical trends, and predictive 
              analytics to make the best possible decisions for their engineering careers.
            </p>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-gradient-primary">Why Choose DecodeX?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={feature.title} 
                className="text-center hover-lift transition-smooth glass animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="bg-gradient-primary p-3 w-12 h-12 rounded-xl mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-gradient-primary">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card 
                key={stat.label} 
                className="text-center hover-lift transition-smooth glass animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-6">
                  <div className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-gradient-primary">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card 
                key={member.name} 
                className="text-center hover-lift transition-smooth glass animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                    {member.image}
                  </div>
                  <CardTitle>{member.name}</CardTitle>
                  <CardDescription>
                    <Badge variant="secondary">{member.role}</Badge>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">{member.description}</p>
                  <div className="flex justify-center space-x-3">
                    <Button variant="ghost" size="icon" asChild className="hover-lift transition-smooth">
                      <a href={member.social.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button variant="ghost" size="icon" asChild className="hover-lift transition-smooth">
                      <a href={member.social.twitter} target="_blank" rel="noopener noreferrer">
                        <Twitter className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button variant="ghost" size="icon" asChild className="hover-lift transition-smooth">
                      <a href={`mailto:${member.social.email}`}>
                        <Mail className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <Card className="text-center glass hover-lift transition-smooth">
          <CardContent className="py-12">
            <Heart className="h-12 w-12 text-red-500 mx-auto mb-6 animate-pulse" />
            <h3 className="text-2xl font-bold mb-4 text-gradient-primary">Built with Love for Students</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Every line of code, every feature, and every update is driven by our passion to help 
              students achieve their dreams. Join thousands who trust DecodeX for their JOSAA journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-gradient-primary hover:shadow-glow transition-smooth">
                <Users className="h-4 w-4 mr-2" />
                Join Our Community
              </Button>
              <Button variant="outline" className="hover-lift transition-smooth">
                <Github className="h-4 w-4 mr-2" />
                View on GitHub
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}