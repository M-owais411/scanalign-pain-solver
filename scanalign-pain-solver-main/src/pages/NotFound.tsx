import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);
  return <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 flex items-center justify-center bg-background pt-40 pb-40">
        <div className="text-center space-y-6 px-4 animate-fade-in">
          <div className="space-y-2">
            <h1 className="text-9xl font-bold text-primary">404</h1>
            <div className="h-1 w-24 mx-auto bg-gradient-to-r from-primary to-primary/50 rounded-full" />
          </div>
          
          <div className="space-y-3">
            <h2 className="text-3xl font-semibold text-foreground">Page Not Found</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              The page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          <Button onClick={() => navigate("/")} size="lg" className="gap-2 mt-8">
            <Home className="w-4 h-4" />
            Back to Home
          </Button>
        </div>
      </main>

      <Footer />
    </div>;
};
export default NotFound;