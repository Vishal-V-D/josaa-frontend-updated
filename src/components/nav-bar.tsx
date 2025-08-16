import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X, Search, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Home", href: "/" },
  { name: "JOSAA", href: "/josaa" },
  { name: "Exams", href: "/exams" },
  { name: "TNEA", href: "/tnea" },
 
  { name: "About", href: "/about" },
]

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Define URLs where the header should be non-fixed (scrollable)
  const nonFixedHeaderUrls = ["/view", "/institutes", "/josaa","/exams","/tnea","/exam"];

  // Check if the current page is one of the non-fixed header URLs
  const isNonFixedPage = nonFixedHeaderUrls.includes(location.pathname);

  useEffect(() => {
    // Define handleScroll before it's used
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    if (isNonFixedPage) {
      // For these pages, the header should not be fixed, so no scroll listener is needed.
      window.removeEventListener("scroll", handleScroll);
      return; 
    }

    // For all other pages, add the scroll event listener
    window.addEventListener("scroll", handleScroll)
    
    // The cleanup function
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isNonFixedPage]) // Re-run the effect when the page changes

  return (
    <nav
      className={cn(
        // Conditionally apply fixed or relative positioning
        isNonFixedPage ? "relative w-full z-50 transition-all duration-500 shadow-md" : "fixed top-0 w-full z-50 transition-all duration-500",
        // The header's background changes only if it is not a non-fixed page AND the user has scrolled
        scrolled && !isNonFixedPage
          ? "bg-background/70 backdrop-blur-2xl border-b border-border/50 shadow-elegant"
          : "bg-transparent"
      )}
    >
      <div className="max-w mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center hover-lift transition-smooth">
            <span className="text-xl font-bold text-gradient-primary">DecodeX</span>
          </Link>
         <div className="hidden md:flex items-center space-x-8 ml-20">
  {navigation.map((item) => (
    <Link
      key={item.name}
      to={item.href}
      className={cn(
        "relative text-sm font-medium transition-smooth hover:text-primary",
        "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300",
        "hover:after:w-full",
        location.pathname === item.href
          ? "text-primary after:w-full"
          : "text-muted-foreground"
      )}
    >
      {item.name}
    </Link>
  ))}
</div>

          <div className="hidden md:flex items-center space-x-4">
           
            <ThemeToggle />
            <Button className="bg-gradient-primary hover:shadow-glow transition-smooth">
              Get Started
            </Button>
          </div>
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="transition-smooth"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 z-40 animate-slide-up">
          <div className="bg-background/95 backdrop-blur-2xl rounded-2xl shadow-elegant border border-border/50 p-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-4 py-3 text-sm font-medium transition-smooth rounded-xl",
                  location.pathname === item.href
                    ? "bg-gradient-primary text-white shadow-glow"
                    : "text-muted-foreground hover:text-primary hover:bg-gradient-primary/10"
                )}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-2">
              <Button className="w-full bg-gradient-primary hover:shadow-glow transition-smooth">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}