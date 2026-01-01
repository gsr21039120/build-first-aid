import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { MaintenanceOverlay } from "@/components/MaintenanceOverlay";
import { Header } from "@/components/layout/Header";
import { CategoryNav } from "@/components/layout/CategoryNav";

// Pages
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Music from "./pages/Music";
import Sports from "./pages/Sports";
import Cinema from "./pages/Cinema";
import Games from "./pages/Games";
import Literature from "./pages/Literature";
import Stake from "./pages/Stake";
import Store from "./pages/Store";
import Learn from "./pages/Learn";
import Catalogs from "./pages/Catalogs";
import Artists from "./pages/Artists";
import Portfolio from "./pages/Portfolio";
import Friends from "./pages/Friends";
import Events from "./pages/Events";
import Podcasts from "./pages/Podcasts";
import Influencers from "./pages/Influencers";
import Releases from "./pages/Releases";
import AdminImport from "./pages/AdminImport";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <div className="min-h-screen bg-background">
              <Header 
                maintenanceMode={maintenanceMode} 
                onToggleMaintenance={() => setMaintenanceMode(!maintenanceMode)} 
              />
              <CategoryNav />
              {maintenanceMode && <MaintenanceOverlay />}
              <main className="max-w-7xl mx-auto px-4 py-6">
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/auth" element={<Auth />} />
                  
                  {/* Category Routes */}
                  <Route path="/music" element={<Music />} />
                  <Route path="/sports" element={<Sports />} />
                  <Route path="/cinema" element={<Cinema />} />
                  <Route path="/games" element={<Games />} />
                  <Route path="/literature" element={<Literature />} />
                  <Route path="/events" element={<Events />} />
                  <Route path="/podcasts" element={<Podcasts />} />
                  <Route path="/influencers" element={<Influencers />} />
                  
                  {/* Feature Routes */}
                  <Route path="/stake" element={<Stake />} />
                  <Route path="/store" element={<Store />} />
                  <Route path="/learn" element={<Learn />} />
                  <Route path="/friends" element={<Friends />} />
                  
                  {/* Legacy Routes */}
                  <Route path="/catalogs" element={<Catalogs />} />
                  <Route path="/artists" element={<Artists />} />
                  <Route path="/portfolio" element={<Portfolio />} />
                  <Route path="/lancamentos" element={<Releases />} />
                  <Route path="/admin/import" element={<AdminImport />} />
                  
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
