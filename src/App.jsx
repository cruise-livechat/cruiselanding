import { lazy, Suspense } from "react";
import LandingPage from "./landing/LandingPage.jsx";

// Legal pages load on demand, so their older stylesheet (App.css) never touches the landing page.
const TermsPage = lazy(() => import("./pages/TermsPage.jsx"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage.jsx"));
const DeleteAccountPage = lazy(() => import("./pages/DeleteAccountPage.jsx"));

const ROUTES = {
  "/terms": TermsPage,
  "/privacy": PrivacyPage,
  "/delete-account": DeleteAccountPage,
};

function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const Page = ROUTES[path];
  if (!Page) return <LandingPage />;
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#111210" }} />}>
      <Page />
    </Suspense>
  );
}

export default App;
