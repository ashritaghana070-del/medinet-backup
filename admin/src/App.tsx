import React, { ReactNode } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import NotFound from "./pages/NotFound";
import Index from "./components/super-admin/page.tsx";
import Loading from "./components/super-admin/loading.tsx";

import { Toaster } from "./ui/toaster";
import { Toaster as Sonner } from "./ui/sonner";
import { TooltipProvider } from "./ui/tooltip";

// Temporary ProtectedRoute
const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const isAuthenticated = true;
  return isAuthenticated ? children : <Navigate to="/" replace />;
};

type AppRoute = {
  path: string;
  element: ReactNode;
  protected?: boolean;
};

const appRoutes: AppRoute[] = [
  { path: "/index", element: <Index /> },
  { path: "*", element: <NotFound /> },
];

const App = () => {
  return (
    <TooltipProvider>
      <Router>
        <Routes>

          {/* Load first -> then redirect to /index */}
          <Route path="/" element={<Loading />} />

          {/* Real index page */}
          <Route path="/index" element={<Index />} />

          {/* Dynamic routes */}
          {appRoutes.map(({ path, element, protected: isProtected }) => (
            <Route
              key={path}
              path={path}
              element={
                isProtected ? (
                  <ProtectedRoute>{element}</ProtectedRoute>
                ) : (
                  element
                )
              }
            />
          ))}
        </Routes>
      </Router>

      <Toaster />
      <Sonner />
    </TooltipProvider>
  );
};

export default App;
