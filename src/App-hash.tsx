import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AcaciasRealLuxury from "./pages/properties/AcaciasRealLuxury";
import BosquesDeAlkali from "./pages/properties/BosquesDeAlkali";
import ReservasDelEden from "./pages/properties/ReservasDelEden";
import SabanaRealLuxury from "./pages/properties/SabanaRealLuxury";
import VersallesExclusive from "./pages/properties/VersallesExclusive";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <HashRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/acacias-real-luxury" element={<AcaciasRealLuxury />} />
          <Route path="/bosques-de-alkali" element={<BosquesDeAlkali />} />
          <Route path="/reservas-del-eden" element={<ReservasDelEden />} />
          <Route path="/sabana-real-luxury" element={<SabanaRealLuxury />} />
          <Route path="/versalles-exclusive" element={<VersallesExclusive />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </HashRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;