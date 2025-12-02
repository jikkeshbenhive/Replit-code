import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useEffect } from "react";
import { useLocation } from "wouter";

// Pages
import Home from "@/pages/home";
import About from "@/pages/about";
import Programs from "@/pages/programs";
import Impact from "@/pages/impact";
import GetInvolved from "@/pages/get-involved";
import Podcast from "@/pages/podcast";
import PodcastDetail from "@/pages/podcast-detail";
import Contact from "@/pages/contact";
import Gallery from "@/pages/gallery";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/programs" component={Programs} />
      <Route path="/impact" component={Impact} />
      <Route path="/get-involved" component={GetInvolved} />
      <Route path="/podcast" component={Podcast} />
      <Route path="/podcast/:id" component={PodcastDetail} />
      <Route path="/contact" component={Contact} />
      <Route path="/gallery" component={Gallery} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex flex-col min-h-screen bg-background font-sans text-foreground">
        <Navbar />
        <main className="flex-grow">
          <Router />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
