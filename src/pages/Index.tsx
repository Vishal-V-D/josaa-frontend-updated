import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowRight,
  BarChart3,
  Zap,
  Target,
  TrendingUp,
  Database,
  Shield,
  Sparkles,
  Search,
  Download,
  Users,
  Brain, // New icon for AI Assistant
  Award, // New icon for Rank Predictor
  GraduationCap, // New icon for College Finder
} from "lucide-react";
import { motion } from "framer-motion";

// Updated features data with new icons, descriptions, and navigation links
const features = [
  {
    icon: Brain,
    title: "Personalized AI Assistant",
    description: "Get one-on-one guidance and custom recommendations for your JOSAA journey with our AI-powered personal assistant.",
    link: "/assist",
  },
  {
    icon: Award,
    title: "Rank Predictor",
    description: "Accurately predict your rank based on past trends and data to make smarter choice filling decisions.",
    link: "/rank-predictor",
  },
  {
    icon: GraduationCap,
    title: "College Finder",
    description: "Explore a comprehensive list of top colleges and popular choices, and filter them based on your preferences.",
    link: "/colleges",
  },
];

const stats = [
  { label: "Data Points Scraped", value: "2.5M+", icon: Database },
  { label: "Active Users", value: "15K+", icon: Users },
  { label: "Institutes Covered", value: "150+", icon: Target },
  { label: "Success Rate", value: "99.9%", icon: Sparkles },
];

// Variants for staggered children animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

// Variants for the CTA section
const ctaVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 20,
      when: "beforeChildren",
      staggerChildren: 0.2,
    },
  },
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8"
              variants={itemVariants}
            >
              <Sparkles className="h-4 w-4 text-primary mr-2" />
              <span className="text-sm font-medium text-primary">The Ultimate JOSAA Scraper</span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight tracking-tighter"
              variants={itemVariants}
            >
              <span className="bg-clip-text text-transparent bg-gradient-primary">Decode</span> Your
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-primary">Engineering Future</span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed"
              variants={itemVariants}
            >
              Get real-time JOSAA counseling data, advanced analytics, and AI-powered insights to make informed decisions about your engineering career.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
              variants={itemVariants}
            >
              <Button
                size="lg"
                asChild
                className="bg-gradient-primary hover:shadow-primary text-lg px-8 py-6"
              >
                <Link to="/view">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-lg px-8 py-6 border-border text-foreground hover:bg-muted/50"
              >
                <Link to="/results">
                  View Live Data
                  <BarChart3 className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={containerVariants}
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  className="text-center p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 0, 0, 0.2)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                  <div className="text-2xl font-bold mb-1 bg-clip-text text-transparent bg-gradient-primary">{stat.value}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section - Updated with new data and links */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-primary mb-6 tracking-tighter">
              Powerful Features for Every Student
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to navigate JOSAA counseling with confidence and precision
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={containerVariants}
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                className="group p-8 rounded-2xl border border-border backdrop-blur-sm bg-card"
                variants={itemVariants}
                whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(0, 0, 0, 0.2)" }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                {/* Link wrapper for the entire card */}
                <Link to={feature.link}>
                  <CardHeader className="p-0 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-background p-3 mb-4`}>
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl text-foreground tracking-tight">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <CardDescription className="text-base leading-relaxed text-muted-foreground">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section - Modern and Fabulous */}
      <section className="py-24 bg-card relative overflow-hidden">
        {/* Animated background gradient */}
        <motion.div
          className="absolute inset-0 z-0 bg-gradient-primary rounded-[50%]"
          initial={{ scale: 0.8, rotate: 0 }}
          animate={{ scale: 1.2, rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center backdrop-blur-sm p-12 rounded-3xl border border-border">
          <motion.div
            variants={ctaVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            <motion.h2 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6 leading-tight" variants={itemVariants}>
              Ready to Decode Your Future?
            </motion.h2>
            <motion.p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto" variants={itemVariants}>
              Join thousands of engineering aspirants who trust DecodeX for their JOSAA journey. Unlock your potential today with our AI-powered insights.
            </motion.p>

            <motion.div className="flex flex-col sm:flex-row gap-4 justify-center" variants={itemVariants}>
              <Button
                size="lg"
                asChild
                className="bg-gradient-primary text-primary-foreground hover:shadow-primary text-lg px-8 py-6 shadow-lg"
                whileHover={{ scale: 1.05 }}
              >
                <Link to="/dashboard">
                  <Search className="mr-2 h-5 w-5" />
                  Start Exploring
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-lg px-8 py-6 border-border text-foreground hover:bg-muted/50"
                whileHover={{ scale: 1.05 }}
              >
                <Link to="/analytics">
                  <Download className="mr-2 h-5 w-5" />
                  Download Sample
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;