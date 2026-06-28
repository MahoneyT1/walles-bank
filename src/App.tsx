import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Personal from "./pages/Personal.tsx";
import Corporate from "./pages/Corporate.tsx";
import Mortgage from "./pages/Mortgage.tsx";
import Insurance from "./pages/Insurance.tsx";
import Auth from "./pages/Auth.tsx";
import Home from "./pages/Home.tsx";
import { AuthProvider } from "./hooks/useAuth";
import { ProtectedRoute } from "./components/site/ProtectedRoute";

export const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/personal" element={<Personal />} />
            <Route path="/corporate" element={<Corporate />} />
            <Route path="/mortgage" element={<Mortgage />} />
            <Route path="/insurance" element={<Insurance />} />
            <Route path="/auth" element={<Auth />} />
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
