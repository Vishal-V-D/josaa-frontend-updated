import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  Filter, 
  Download, 
  ExternalLink, 
  TrendingUp,
  Building,
  GraduationCap,
  MapPin
} from "lucide-react"

const mockResults = [
  {
    id: 1,
    institute: "IIT Delhi",
    program: "Computer Science and Engineering",
    category: "General",
    openingRank: 1,
    closingRank: 144,
    round: "Round 6",
    seats: 83,
    status: "Active",
  },
  {
    id: 2,
    institute: "IIT Bombay",
    program: "Electrical Engineering",
    category: "General",
    openingRank: 45,
    closingRank: 289,
    round: "Round 6",
    seats: 67,
    status: "Active",
  },
  {
    id: 3,
    institute: "IIT Kanpur",
    program: "Mechanical Engineering",
    category: "OBC-NCL",
    openingRank: 156,
    closingRank: 445,
    round: "Round 6",
    seats: 54,
    status: "Active",
  },
  {
    id: 4,
    institute: "NIT Trichy",
    program: "Computer Science and Engineering",
    category: "General",
    openingRank: 1200,
    closingRank: 2845,
    round: "Round 6",
    seats: 122,
    status: "Active",
  },
  {
    id: 5,
    institute: "IIIT Hyderabad",
    program: "Computer Science and Engineering",
    category: "General",
    openingRank: 245,
    closingRank: 1156,
    round: "Round 6",
    seats: 89,
    status: "Active",
  },
]

const categories = ["All", "General", "OBC-NCL", "SC", "ST", "EWS"]
const institutes = ["All", "IIT", "NIT", "IIIT", "GFTI"]

export default function Results() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedInstitute, setSelectedInstitute] = useState("All")

  const filteredResults = mockResults.filter(result => {
    const matchesSearch = result.institute.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.program.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || result.category === selectedCategory
    const matchesInstitute = selectedInstitute === "All" || 
                            result.institute.toLowerCase().includes(selectedInstitute.toLowerCase())
    
    return matchesSearch && matchesCategory && matchesInstitute
  })

  return (
    <div className="min-h-screen bg-gradient-surface pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 animate-slide-up">
          <div>
            <h1 className="text-3xl font-bold text-gradient-primary mb-2">JOSAA Results</h1>
            <p className="text-muted-foreground">Latest counseling results and cutoff data</p>
          </div>
          <div className="flex space-x-3 mt-4 sm:mt-0">
            <Button variant="outline" className="hover-lift transition-smooth">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button className="bg-gradient-primary hover:shadow-glow transition-smooth">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="hover-lift transition-smooth glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Results</CardTitle>
              <Building className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2,847</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500">+12</span> new today
              </p>
            </CardContent>
          </Card>
          
          <Card className="hover-lift transition-smooth glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Institutes</CardTitle>
              <GraduationCap className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">129</div>
              <p className="text-xs text-muted-foreground">Across India</p>
            </CardContent>
          </Card>

          <Card className="hover-lift transition-smooth glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Round</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Round 6</div>
              <p className="text-xs text-muted-foreground">Active now</p>
            </CardContent>
          </Card>

          <Card className="hover-lift transition-smooth glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Last Updated</CardTitle>
              <MapPin className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5 min</div>
              <p className="text-xs text-muted-foreground">ago</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8 glass">
          <CardHeader>
            <CardTitle>Search & Filter Results</CardTitle>
            <CardDescription>Find specific institutes, programs, or cutoff ranges</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search institutes or programs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select 
                  className="px-3 py-2 border border-border rounded-md bg-background"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <select 
                  className="px-3 py-2 border border-border rounded-md bg-background"
                  value={selectedInstitute}
                  onChange={(e) => setSelectedInstitute(e.target.value)}
                >
                  {institutes.map(inst => (
                    <option key={inst} value={inst}>{inst}</option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Table */}
        <Card className="glass">
          <CardHeader>
            <CardTitle>Counseling Results</CardTitle>
            <CardDescription>
              Showing {filteredResults.length} results
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium">Institute</th>
                    <th className="text-left py-3 px-4 font-medium">Program</th>
                    <th className="text-left py-3 px-4 font-medium">Category</th>
                    <th className="text-left py-3 px-4 font-medium">Opening Rank</th>
                    <th className="text-left py-3 px-4 font-medium">Closing Rank</th>
                    <th className="text-left py-3 px-4 font-medium">Seats</th>
                    <th className="text-left py-3 px-4 font-medium">Status</th>
                    <th className="text-left py-3 px-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredResults.map((result) => (
                    <tr key={result.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4 font-medium">{result.institute}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground max-w-xs truncate">
                        {result.program}
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="secondary">{result.category}</Badge>
                      </td>
                      <td className="py-3 px-4 font-medium">{result.openingRank}</td>
                      <td className="py-3 px-4 font-medium">{result.closingRank}</td>
                      <td className="py-3 px-4">{result.seats}</td>
                      <td className="py-3 px-4">
                        <Badge variant="default" className="bg-green-500 text-white">
                          {result.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Button variant="ghost" size="sm" className="hover-lift transition-smooth">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}