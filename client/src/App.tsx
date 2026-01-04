import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path={"/"} component={Home} />
        {/* Placeholder routes for other pages to avoid 404s during demo */}
        <Route path="/about" component={Home} />
        <Route path="/services" component={Home} />
        <Route path="/blogs" component={Home} />
        <Route path="/events" component={Home} />
        <Route path="/contact" component={Home} />
        <Route path="/consultation" component={Home} />
        
        <Route path={"/404"} component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
