import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Index from "./pages/Index";
import Servicios from "./pages/Servicios";
import Capacitacion from "./pages/Capacitacion";
import PorQueElegirnos from "./pages/PorQueElegirnos";
import Contacto from "./pages/Contacto";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Index} />
      <Route path={"/servicios"} component={Servicios} />
      <Route path={"/capacitacion"} component={Capacitacion} />
      <Route path={"/por-que-elegirnos"} component={PorQueElegirnos} />
      <Route path={"/contacto"} component={Contacto} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
