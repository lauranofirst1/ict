import { createBrowserRouter, Navigate } from "react-router-dom";

import { AppLayout } from "@/components/layout/AppLayout";
import { DashboardPage } from "@/pages/DashboardPage";
import { StartPage } from "@/pages/StartPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { IncidentDetailPage } from "@/pages/incidents/IncidentDetailPage";
import { IncidentsPage } from "@/pages/incidents/IncidentsPage";
import { ReportDetailPage } from "@/pages/reports/ReportDetailPage";
import { ReportsPage } from "@/pages/reports/ReportsPage";
import { StandardsPage } from "@/pages/standards/StandardsPage";
import { TankDetailPage } from "@/pages/tanks/TankDetailPage";
import { TanksPage } from "@/pages/tanks/TanksPage";

export const router = createBrowserRouter([
  { path: "/", element: <StartPage /> },
  {
    element: <AppLayout />,
    children: [
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/tanks", element: <TanksPage /> },
      { path: "/tanks/:tankId", element: <TankDetailPage /> },
      { path: "/incidents", element: <IncidentsPage /> },
      { path: "/incidents/:incidentId", element: <IncidentDetailPage /> },
      { path: "/reports", element: <ReportsPage /> },
      { path: "/reports/:reportId", element: <ReportDetailPage /> },
      { path: "/standards", element: <StandardsPage /> },
      { path: "/standards/:incidentId", element: <StandardsPage /> },
      { path: "/settings", element: <SettingsPage /> },
      { path: "*", element: <Navigate to="/dashboard" replace /> },
    ],
  },
]);
