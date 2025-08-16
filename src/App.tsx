import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { NavBar } from "@/components/nav-bar";
import { Footer } from "@/components/footer";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Results from "./pages/Results";
import Analytics from "./pages/Analytics";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import View from "./pages/view";
import ChatAssist from "./pages/chatassist";
import Josaa from "./pages/Josaa";
import InstitutesLayout from "./components/instituteslayout";
import Exams from "./pages/Exams";
import ExamsLayout from "./components/ExamsLayout";
import TNEA from "./pages/TNEA";
import React, { useState, useEffect } from 'react';

const queryClient = new QueryClient();

// The layout component handles rendering the NavBar, main content, and Footer.
const AppLayout = () => {
  const location = useLocation();
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Define the paths where the NavBar and Footer should be visible
  const navigationPaths = ["/", "/view", "/results", "/analytics", "/dashboard", "/about", "/assist", "/josaa", "/exams", "/institutes", "/tnea","/exam"];

  // Check if the current path is in the list of allowed paths and not in full screen mode
  const shouldShowLayout = navigationPaths.includes(location.pathname) && !isFullScreen;

  // This function is passed to the TNEA component to control the full-screen state
  const handleFullScreenChange = (newIsFullScreenState: boolean) => {
    setIsFullScreen(newIsFullScreenState);
  };
  
  // This effect adds/removes a class to the body to handle scrollbar visibility
  useEffect(() => {
    if (isFullScreen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    // Cleanup function to remove the class when the component unmounts
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isFullScreen]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* The NavBar component now contains its own logic for fixed vs. scrollable headers */}
      {shouldShowLayout && <NavBar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/results" element={<Results />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/about" element={<About />} />
          <Route path="/view" element={<View />} />
          <Route path="/assist" element={<ChatAssist />} />
          <Route path="/josaa" element={<Josaa />} />
          <Route path="/institutes" element={<InstitutesLayout />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/tnea" element={<TNEA onFullScreenChange={handleFullScreenChange} />} />
          <Route path="/exam" element={<ExamsLayout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {/* Conditionally render the Footer */}
      {shouldShowLayout && <Footer />}
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppLayout />
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
