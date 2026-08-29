import React, { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { ToastContainer } from "./components/ToastContainer";

import { DashboardView } from "./components/DashboardView";
import { ProgressView } from "./components/ProgressView";
import { EligibilityCheckView } from "./components/EligibilityCheckView";
import { EvidenceView } from "./components/EvidenceView";
import { AiAnalyzerView } from "./components/AiAnalyzerView";
import { AiAdvisorView } from "./components/AiAdvisorView";
import { VolunteerMapView } from "./components/VolunteerMapView";
import { RegulationsView } from "./components/RegulationsView";
import { NotificationsView } from "./components/NotificationsView";
import { ProfileView } from "./components/ProfileView";
import { SettingsView } from "./components/SettingsView";

const AppContent: React.FC = () => {
  const { currentTab } = useApp();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const renderCurrentView = () => {
    switch (currentTab) {
      case "dashboard":
        return <DashboardView />;
      case "progress":
        return <ProgressView />;
      case "eligibility":
        return <EligibilityCheckView />;
      case "evidence":
        return <EvidenceView />;
      case "ai_analyzer":
        return <AiAnalyzerView />;
      case "ai_advisor":
        return <AiAdvisorView />;
      case "volunteer_map":
        return <VolunteerMapView />;
      case "regulations":
        return <RegulationsView />;
      case "notifications":
        return <NotificationsView />;
      case "profile":
        return <ProfileView />;
      case "settings":
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div id="sv5t-app-root" className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Navigation Sidebar */}
      <Sidebar
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      {/* Main Content Area */}
      <div
        className={`flex flex-col min-h-screen transition-all duration-300 ${
          isCollapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        {/* Top Sticky Header */}
        <Header onOpenMobileMenu={() => setIsMobileOpen(true)} />

        {/* Dynamic Main Body Content */}
        <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 md:p-8">
          {renderCurrentView()}
        </main>
      </div>

      {/* Global Toast Notifications */}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
