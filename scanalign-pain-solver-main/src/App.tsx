// App.tsx

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigationType,
  useNavigate,
} from "react-router-dom";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AboutUs from "./pages/AboutUs";
import Eligibility from "./pages/Eligibility";
import Paediatrics from "./pages/Paediatrics";
import RegisterToRefer from "./pages/RegisterToRefer";
import FAQ from "./pages/FAQ";
import PatientSupport from "./pages/PatientSupport";
import PatientFeedback from "./pages/PatientFeedback";
import PatientsRight from "./pages/PatientsRight";
import TermsOfUse from "./pages/TermsOfUse";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import RefundPolicy from "./pages/RefundPolicy";
import ReschedulingPolicy from "./pages/ReschedulingPolicy";
import ComplaintsProcedure from "./pages/ComplaintsProcedure";
import HipReplacement from "./pages/hip-replacement";
import ThankYou from "./pages/ThankYou";
import Booking from "./pages/Booking";
import Sitemap from "./pages/Sitemap";
import ImageManager from "./pages/ImageManager";
import Auth from "./pages/Auth";

const queryClient = new QueryClient();

/**
 * Smoothly scroll to an element by hash (e.g., "#pricing").
 * Retries allow us to beat images/webfonts/animations finishing later.
 */
function smoothScrollToHash(hash: string) {
  if (!hash || hash === "#") return;
  const el = document.querySelector(hash) as HTMLElement | null;
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Handle hash changes from the router (address bar changes, back/forward, programmatic).
 * We also retry a few times to avoid CLS-induced misses on first paint (hard refresh).
 */
const HashScrollHandler: React.FC = () => {
  const location = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    // Turn off the browser's own scroll restore so we fully control scroll.
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (location.hash) {
      // Multiple retries to beat late layout shifts
      const delays = [0, 80, 180, 360, 700, 1100];
      const timers = delays.map((d) =>
        setTimeout(() => {
          requestAnimationFrame(() => smoothScrollToHash(location.hash));
        }, d)
      );
      return () => timers.forEach(clearTimeout);
    } else if (navType === "POP") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location, navType]);

  return null;
};

/**
 * Intercept all clicks on internal hash links ("/#id" or "#id")
 * to prevent the browser's immediate native jump (which happens
 * before the app settles on first load).
 * We then push the URL ourselves and run our smooth scroll.
 */
const AnchorLinkHandler: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest('a[href^="/#"], a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      const isHashOnly = href.startsWith("#");
      const isRootHash = href.startsWith("/#");

      if (!isHashOnly && !isRootHash) return;

      const hash = isHashOnly ? href : href.replace("/", ""); // "#pricing"
      const newUrl = isHashOnly ? `${location.pathname}${hash}` : `/${hash}`;

      // Stop the browser's native jump
      e.preventDefault();

      // Update URL without reloading
      if (newUrl !== `${location.pathname}${location.search}${location.hash}`) {
        navigate(newUrl, { replace: false });
      }

      // Scroll now and also retry a few times
      const delays = [0, 80, 180, 360, 700, 1100];
      const timers = delays.map((d) =>
        setTimeout(() => {
          requestAnimationFrame(() => smoothScrollToHash(hash));
        }, d)
      );
      // Cleanup on route change/unmount
      return () => timers.forEach(clearTimeout);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [navigate, location.pathname, location.search, location.hash]);

  return null;
};

const App: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        {/* Intercept hash-link clicks and control scrolling */}
        <AnchorLinkHandler />
        {/* React to route/hash changes as well */}
        <HashScrollHandler />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/eligibility" element={<Eligibility />} />
          <Route path="/paediatrics" element={<Paediatrics />} />
          <Route path="/register-to-refer" element={<RegisterToRefer />} />
          <Route path="/faqs" element={<FAQ />} />
          <Route path="/patient-support" element={<PatientSupport />} />
          <Route path="/patient-feedback" element={<PatientFeedback />} />
          <Route path="/patients-right" element={<PatientsRight />} />
          <Route path="/terms-of-use" element={<TermsOfUse />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/rescheduling-policy" element={<ReschedulingPolicy />} />
          <Route path="/complaints-procedure" element={<ComplaintsProcedure />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="/hip-replacement" element={<HipReplacement />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/image-manager" element={<ImageManager />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
