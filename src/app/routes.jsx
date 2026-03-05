import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/landing";
import { AuthPage } from "./pages/auth";
import { DashboardLayout } from "./components/dashboard-layout";
import { Dashboard } from "./pages/dashboard";
import { Calculator } from "./pages/calculator";
import { Credits } from "./pages/credits";
import { Actions } from "./pages/actions";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/auth",
    Component: AuthPage,
  },
  {
    path: "/app",
    Component: DashboardLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "calculator", Component: Calculator },
      { path: "credits", Component: Credits },
      { path: "actions", Component: Actions },
    ],
  },
]);
