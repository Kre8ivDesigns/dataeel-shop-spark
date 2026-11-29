import { Component, lazy, ReactNode, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import BuyCredits from "./pages/BuyCredits";
import RaceCardsBrowse from "./pages/RaceCardsBrowse";
import DigitalRaceCard from "./pages/DigitalRaceCard";
import Auth from "./pages/Auth";
import AdminDashboard from "./pages/AdminDashboard";
import Invoices from "./pages/Invoices";
import AdminSettings from "./pages/AdminSettings";
import AdminCreditPackages from "./pages/AdminCreditPackages";
import AccountSettings from "./pages/AccountSettings";
import Terms from "./pages/Terms";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Disclaimer from "./pages/Disclaimer";
import NotFound from "./pages/NotFound";
import BettingBasics from "./pages/BettingBasics";
import HowToReadRacecard from "./pages/HowToReadRacecard";
import Feedback from "./pages/Feedback";
import Insights from "./pages/Insights";
import ProtectedRoute from "./components/ProtectedRoute";
import { HomeSectionHashRedirect } from "./components/HomeSectionHashRedirect";
import { DataeelAiAssistant } from "./components/DataeelAiAssistant";
import { SiteAnalyticsTracker } from "./components/SiteAnalyticsTracker";
import { EditablePage } from "./pages/EditablePage";

const AdminFinancials = lazy(() => import("./pages/AdminFinancials"));
const AdminAnalytics = lazy(() => import("./pages/AdminAnalytics"));
const AdminSupport = lazy(() => import("./pages/AdminSupport"));
const AdminReports = lazy(() => import("./pages/AdminReports"));
const AdminHelp = lazy(() => import("./pages/AdminHelp"));
const AdminSeoTools = lazy(() => import("./pages/AdminSeoTools"));
const AdminPages = lazy(() => import("./pages/AdminPages"));
const PageEditor = lazy(() => import("./pages/PageEditor"));

const adminChartFallback = (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
  </div>
);

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: { componentStack: string }) {
    console.error("App render error:", error, info);
    if (import.meta.env.DEV && error?.message) {
      console.error("App render error.message:", error.message);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
          <p className="text-muted-foreground mb-6">
            The application encountered an unexpected error. Please refresh the page.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 rounded-md bg-primary text-primary-foreground font-semibold hover:brightness-110"
          >
            Refresh
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 30 * 60_000,
      retry: 1,
    },
  },
});

/** SPA navigation does not reset scroll; restore top on route changes. Hash-only changes on `/` stay on pathname `/` so Index hash scroll is unaffected. */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <AuthProvider>
            <HomeSectionHashRedirect />
            <SiteAnalyticsTracker />
            <aside
              role="status"
              aria-label="RaceCard availability"
              className="fixed inset-x-0 bottom-0 z-[60] border-t-4 border-red-300 bg-red-700 py-4 pl-4 pr-24 text-white shadow-2xl sm:pl-6"
            >
              <div className="mx-auto max-w-5xl text-sm leading-relaxed">
                <p className="text-base font-extrabold uppercase tracking-wide text-white sm:text-lg">RaceCards are currently unavailable</p>
                <p>
                  Due to an issue with our data supply, we are currently unable to offer RaceCards.
                  We are exploring alternative data sources. Thank you for your patience.{" "}
                  <a href="/contact" className="font-bold text-white underline underline-offset-4 hover:text-red-100">
                    Contact us with questions
                  </a>.
                </p>
              </div>
            </aside>
            <Routes>
              <Route path="/" element={<EditablePage slug="home" fallback={<Index />} />} />
              <Route path="/pricing" element={<EditablePage slug="pricing" fallback={<Pricing />} />} />
              <Route path="/contact" element={<EditablePage slug="contact" fallback={<Contact />} />} />
              <Route path="/betting-basics" element={<EditablePage slug="betting-basics" fallback={<BettingBasics />} />} />
              <Route path="/how-to-read-racecard" element={<EditablePage slug="how-to-read-racecard" fallback={<HowToReadRacecard />} />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/insights/:slug" element={<Insights />} />
              <Route path="/terms" element={<EditablePage slug="terms" fallback={<Terms />} />} />
              <Route path="/privacy-policy" element={<EditablePage slug="privacy" fallback={<PrivacyPolicy />} />} />
              <Route path="/disclaimer" element={<EditablePage slug="disclaimer" fallback={<Disclaimer />} />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/buy-credits" element={<ProtectedRoute><BuyCredits /></ProtectedRoute>} />
              <Route path="/racecards" element={<RaceCardsBrowse />} />
              <Route path="/racecards/:racecardId" element={<ProtectedRoute><DigitalRaceCard /></ProtectedRoute>} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/admin" element={<ProtectedRoute requireAdmin><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/settings" element={<ProtectedRoute requireAdmin><AdminSettings /></ProtectedRoute>} />
              <Route
                path="/admin/financials"
                element={
                  <ProtectedRoute requireAdmin>
                    <Suspense fallback={adminChartFallback}>
                      <AdminFinancials />
                    </Suspense>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/analytics"
                element={
                  <ProtectedRoute requireAdmin>
                    <Suspense fallback={adminChartFallback}>
                      <AdminAnalytics />
                    </Suspense>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/seo"
                element={
                  <ProtectedRoute requireAdmin>
                    <Suspense fallback={adminChartFallback}>
                      <AdminSeoTools />
                    </Suspense>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/pages"
                element={
                  <ProtectedRoute requireAdmin>
                    <Suspense fallback={adminChartFallback}>
                      <AdminPages />
                    </Suspense>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/page-editor"
                element={
                  <ProtectedRoute requireAdmin>
                    <Suspense fallback={adminChartFallback}>
                      <PageEditor />
                    </Suspense>
                  </ProtectedRoute>
                }
              />
              <Route path="/admin/credit-packages" element={<ProtectedRoute requireAdmin><AdminCreditPackages /></ProtectedRoute>} />
              <Route
                path="/admin/support"
                element={
                  <ProtectedRoute requireAdmin>
                    <Suspense fallback={adminChartFallback}>
                      <AdminSupport />
                    </Suspense>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/reports"
                element={
                  <ProtectedRoute requireAdmin>
                    <Suspense fallback={adminChartFallback}>
                      <AdminReports />
                    </Suspense>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/help/:topicSlug?"
                element={
                  <ProtectedRoute requireAdmin>
                    <Suspense fallback={adminChartFallback}>
                      <AdminHelp />
                    </Suspense>
                  </ProtectedRoute>
                }
              />
              <Route path="/invoices" element={<ProtectedRoute><Invoices /></ProtectedRoute>} />
              <Route path="/account-settings" element={<ProtectedRoute><AccountSettings /></ProtectedRoute>} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            <div className="h-44 sm:h-32" aria-hidden="true" />
            <DataeelAiAssistant />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
