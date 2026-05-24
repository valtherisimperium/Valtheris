import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import RegistriesHub from "./pages/RegistriesHub";
import RegistryPage, {
  BLACKLIST_DATA,
  SUSPENSIONS_DATA,
  AUDITLOG_DATA,
  GLOBALBANS_DATA,
  GROUPBANS_DATA,
} from "./pages/RegistryPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/registries/hub" component={RegistriesHub} />
      <Route path="/registries/blacklist">
        {() => (
          <RegistryPage
            title="BLACKLISTS"
            appealLabel="APPEAL"
            entries={BLACKLIST_DATA}
          />
        )}
      </Route>
      <Route path="/registries/suspensions">
        {() => (
          <RegistryPage
            title="SUSPENSIONS"
            entries={SUSPENSIONS_DATA}
          />
        )}
      </Route>
      <Route path="/registries/auditlog">
        {() => (
          <RegistryPage
            title="AUDIT LOG"
            entries={AUDITLOG_DATA}
            columns={["Username", "User ID", "Category", "Issued By", "Issued Date", "Details"]}
          />
        )}
      </Route>
      <Route path="/registries/globalbans">
        {() => (
          <RegistryPage
            title="GLOBAL BANS"
            entries={GLOBALBANS_DATA}
          />
        )}
      </Route>
      <Route path="/registries/groupbans">
        {() => (
          <RegistryPage
            title="GROUP BANS"
            entries={GROUPBANS_DATA}
          />
        )}
      </Route>
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
