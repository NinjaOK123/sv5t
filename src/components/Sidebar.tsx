import React from "react";
import { useApp } from "../context/AppContext";
import {
  LayoutDashboard,
  Target,
  CheckCheck,
  FolderOpen,
  Bot,
  Compass,
  MapPin,
  FileText,
  Bell,
  User,
  Settings,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  X,
} from "lucide-react";

interface SidebarProps {
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isMobileOpen,
  setIsMobileOpen,
  isCollapsed,
  setIsCollapsed,
}) => {
  const { currentTab, setCurrentTab, unreadNotificationCount, ruleResults, evidences } = useApp();

  const navItems = [
    { id: "dashboard", label: "Dashboard", viLabel: "Bảng điều khiển", icon: LayoutDashboard },
    {
      id: "progress",
      label: "My SV5T Progress",
      viLabel: "Tiến độ 5 Tiêu chuẩn",
      icon: Target,
      badge: `${ruleResults.criteriaPassedCount}/5`,
      badgeColor: "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300",
    },
    {
      id: "eligibility",
      label: "Eligibility Check",
      viLabel: "Thẩm định Hồ sơ",
      icon: CheckCheck,
      highlight: true,
    },
    {
      id: "evidence",
      label: "My Evidence",
      viLabel: "Kho Minh chứng",
      icon: FolderOpen,
      badge: `${evidences.length}`,
      badgeColor: "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300",
    },
    {
      id: "ai_analyzer",
      label: "AI Evidence Analyzer",
      viLabel: "AI Phân tích Minh chứng",
      icon: Bot,
      isAi: true,
    },
    {
      id: "ai_advisor",
      label: "AI Advisor",
      viLabel: "Cố vấn Thông minh",
      icon: Compass,
      isAi: true,
    },
    { id: "volunteer_map", label: "Volunteer Map", viLabel: "Bản đồ Tình nguyện", icon: MapPin },
    { id: "regulations", label: "Regulations & Criteria", viLabel: "Quy chế & Tiêu chuẩn", icon: FileText },
    {
      id: "notifications",
      label: "Notifications",
      viLabel: "Thông báo",
      icon: Bell,
      badge: unreadNotificationCount > 0 ? `${unreadNotificationCount}` : undefined,
      badgeColor: "bg-rose-500 text-white font-bold",
    },
    { id: "profile", label: "My Profile", viLabel: "Hồ sơ Sinh viên", icon: User },
    { id: "settings", label: "Settings", viLabel: "Cài đặt hệ thống", icon: Settings },
  ];

  const handleSelect = (id: string) => {
    setCurrentTab(id);
    if (isMobileOpen) {
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          id="sidebar-backdrop"
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden transition-opacity duration-300"
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="app-sidebar"
        className={`fixed top-0 bottom-0 left-0 z-40 flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 ease-in-out ${
          isCollapsed ? "w-20" : "w-64"
        } ${
          isMobileOpen ? "translate-x-0 w-72" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-emerald-500 text-white shadow-md shadow-blue-500/20 shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            {(!isCollapsed || isMobileOpen) && (
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                    SV5T AI
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60">
                    2026–2028
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  Đại học An Giang
                </span>
              </div>
            )}
          </div>

          {/* Close mobile drawer or collapse desktop toggle */}
          {isMobileOpen ? (
            <button
              id="close-mobile-drawer"
              onClick={() => setIsMobileOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          ) : (
            <button
              id="toggle-sidebar-collapse"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={isCollapsed ? "Mở rộng thanh menu" : "Thu gọn"}
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* Navigation List */}
        <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;

            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => handleSelect(item.id)}
                title={isCollapsed && !isMobileOpen ? item.viLabel : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group relative ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20 dark:shadow-blue-600/10 font-semibold"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white"
                } ${item.highlight && !isActive ? "border border-blue-300/40 dark:border-blue-800/40 bg-blue-50/50 dark:bg-blue-950/20" : ""}`}
              >
                <div className="relative shrink-0 flex items-center justify-center">
                  <Icon
                    className={`w-5 h-5 transition-transform duration-200 ${
                      isActive ? "text-white" : "text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                    }`}
                  />
                  {item.isAi && (
                    <Sparkles className="w-2.5 h-2.5 absolute -top-1 -right-1 text-amber-400 animate-pulse" />
                  )}
                </div>

                {(!isCollapsed || isMobileOpen) && (
                  <div className="flex items-center justify-between flex-1 min-w-0">
                    <span className="truncate text-left text-xs font-semibold">
                      {item.viLabel}
                    </span>
                    {item.badge && (
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full shrink-0 ml-2 ${item.badgeColor}`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Student Mini Widget in Sidebar Footer */}
        {(!isCollapsed || isMobileOpen) && (
          <div className="p-3 m-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center font-bold text-xs text-blue-600 dark:text-blue-300">
                SV
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  Nguyễn Minh Anh
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  DTH234567 • CNTT
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] font-medium pt-1.5 border-t border-slate-200 dark:border-slate-700">
              <span className="text-slate-500 dark:text-slate-400">Tiến độ SV5T:</span>
              <span className="font-bold text-blue-600 dark:text-blue-400">
                {ruleResults.overallScorePercentage}%
              </span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};
