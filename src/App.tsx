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
import TneaLayout from "./components/TneaLayout";

const queryClient = new QueryClient();

const AppLayout = () => {
  const location = useLocation();
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Define regex patterns for the paths where NavBar and Footer should be visible
  const navigationPatterns = [
    /^\/$/,                 // Home
    /^\/view$/,             // View
    /^\/results$/,          // Results
    /^\/analytics$/,        // Analytics
    /^\/dashboard$/,        // Dashboard
    /^\/about$/,            // About
    /^\/assist$/,           // ChatAssist
    /^\/josaa$/,            // Josaa
    /^\/institutes$/,       // Institutes
    /^\/exams$/,            // Exams
    /^\/tnea$/,             // TNEA
    /^\/exam\/[^/]+$/,
        /^\/tnea-colleges$/,          // Dynamic: /exam/:examName
  ];

  // Check if the current path matches any allowed pattern and not in full screen mode
  const shouldShowLayout = navigationPatterns.some((pattern) =>
    pattern.test(location.pathname)
  ) && !isFullScreen;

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
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isFullScreen]);

  return (
    <div className="min-h-screen flex flex-col">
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
          <Route path="/exam/:examName" element={<ExamsLayout />} />
           <Route path="/tnea-colleges" element={<TneaLayout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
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
