import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Menu,
  Moon,
  Sun,
  Bell,
  Sparkles,
  RotateCcw,
  Info,
  ShieldCheck,
} from "lucide-react";

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const {
    currentTab,
    setCurrentTab,
    darkMode,
    setDarkMode,
    useRealGemini,
    setUseRealGemini,
    unreadNotificationCount,
    student,
    resetToDemoData,
  } = useApp();

  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const getTabTitle = () => {
    switch (currentTab) {
      case "dashboard":
        return { title: "Tổng quan SV5T", subtitle: "Hệ thống theo dõi & Thẩm định Tiêu chuẩn Sinh viên 5 tốt AGU" };
      case "progress":
        return { title: "Tiến độ 5 Tiêu chuẩn", subtitle: "Chi tiết mức độ hoàn thiện từng tiêu chí SV5T" };
      case "eligibility":
        return { title: "Thẩm định Hồ sơ (Eligibility Check)", subtitle: "Mô phỏng động cơ xét duyệt quy chế theo thời gian thực" };
      case "evidence":
        return { title: "Kho Minh chứng", subtitle: "Quản lý và thẩm định các chứng chỉ, giấy khen, quyết định" };
      case "ai_analyzer":
        return { title: "AI Phân tích Minh chứng", subtitle: "Trích xuất thông tin tự động và đối sánh quy chế SV5T" };
      case "ai_advisor":
        return { title: "Cố vấn Thông minh (AI Advisor)", subtitle: "Phân tích điểm mạnh, khoảng cách và lộ trình hành động" };
      case "volunteer_map":
        return { title: "Bản đồ Hoạt động Tình nguyện", subtitle: "Theo dõi địa điểm và tổng tích lũy ngày công tác xã hội" };
      case "regulations":
        return { title: "Quy chế & Bộ Tiêu chuẩn AGU", subtitle: "Khung tiêu chí đánh giá giai đoạn 2026–2028" };
      case "notifications":
        return { title: "Trung tâm Thông báo", subtitle: "Cập nhật tiến độ và kết quả thẩm định" };
      case "profile":
        return { title: "Hồ sơ Sinh viên", subtitle: "Thông tin cá nhân, kết quả học tập và rèn luyện" };
      case "settings":
        return { title: "Cài đặt & Tùy chọn", subtitle: "Cấu hình giao diện, AI và khôi phục dữ liệu" };
      default:
        return { title: "SV5T AI", subtitle: "Nền tảng Thẩm định Sinh viên 5 tốt" };
    }
  };

  const currentTabInfo = getTabTitle();

  return (
    <>
      <header
        id="app-header"
        className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 md:px-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors"
      >
        {/* Left: Mobile Toggle & Breadcrumbs */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            id="mobile-menu-btn"
            onClick={onOpenMobileMenu}
            className="p-2 -ml-1 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg lg:hidden hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Mở menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex flex-col min-w-0">
            <h1 className="text-sm md:text-base font-bold text-slate-900 dark:text-white truncate">
              {currentTabInfo.title}
            </h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block truncate">
              {currentTabInfo.subtitle}
            </p>
          </div>
        </div>

        {/* Right: Mode Indicators & Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Demo Mode / AI Mode Badge */}
          <button
            id="demo-mode-indicator-btn"
            onClick={() => setShowDemoModal(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors cursor-pointer"
            title="Nhấn để xem thông tin chế độ Demo"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="hidden xs:inline">Demo Mode Active</span>
            <span className="xs:hidden">Demo</span>
            <Info className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 ml-0.5" />
          </button>

          {/* Quick AI Mode Toggle Button */}
          <button
            id="quick-ai-mode-toggle"
            onClick={() => setUseRealGemini(!useRealGemini)}
            className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
              useRealGemini
                ? "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800/60"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
            }`}
            title="Chuyển đổi giữa Demo AI (mặc định không cần API key) và Real Gemini API"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{useRealGemini ? "Real Gemini API" : "Demo AI (Deterministic)"}</span>
          </button>

          {/* Quick Reset Demo Button */}
          <button
            id="quick-reset-demo-btn"
            onClick={() => setShowResetConfirm(true)}
            className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Khôi phục lại 10 minh chứng và sinh viên mẫu ban đầu"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Notification Icon */}
          <button
            id="header-notification-btn"
            onClick={() => setCurrentTab("notifications")}
            className="relative p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Xem thông báo"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
            )}
          </button>

          {/* Dark / Light Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={darkMode ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Student Profile Quick Pill */}
          <button
            id="header-profile-pill"
            onClick={() => setCurrentTab("profile")}
            className="flex items-center gap-2 p-1 pl-1.5 sm:pr-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center text-xs font-bold shadow-xs">
              {student.fullName.charAt(0)}
            </div>
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 hidden sm:inline">
              {student.fullName}
            </span>
          </button>
        </div>
      </header>

      {/* Demo Mode Info Modal */}
      {showDemoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-md p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 animate-scale-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Chế độ Demo sẵn sàng (Demo Mode)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Hoạt động đầy đủ không yêu cầu cấu hình API Key
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                Ứng dụng <strong>SV5T AI</strong> khởi chạy ở chế độ <strong>Demo Mode</strong> với đầy đủ:
              </p>
              <ul className="list-disc pl-4 space-y-1.5">
                <li>Bộ dữ liệu mẫu gồm 10 minh chứng thực tế tiếng Việt.</li>
                <li>Động cơ Rule Engine thẩm định 5 tiêu chuẩn theo quy chế ĐH An Giang 2026–2028.</li>
                <li>Hệ thống AI phân tích và cố vấn tự động (Deterministic Mock AI).</li>
                <li>Bản đồ hoạt động tình nguyện tương tác.</li>
                <li>Tự động lưu trữ cục bộ (localStorage) sau khi làm mới trang.</li>
              </ul>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-[11px]">
                💡 <strong>Mẹo trải nghiệm:</strong> Minh chứng số 10 (Hội thao AGU) đang thiếu thông tin giải thưởng. Bạn có thể vào <strong>Kho Minh chứng</strong> để chỉnh sửa thành <em>Huy chương Vàng</em> để xem tiêu chuẩn <strong>Thể lực tốt</strong> tự động hoàn thành!
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                id="close-demo-info-modal"
                onClick={() => setShowDemoModal(false)}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md transition-colors"
              >
                Đã hiểu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Demo Data Confirm Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-sm p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 animate-scale-up">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
              Khôi phục dữ liệu mẫu?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
              Hành động này sẽ đặt lại hồ sơ của sinh viên <strong>Nguyễn Minh Anh</strong> và 10 minh chứng mẫu ban đầu. Mọi thay đổi bạn vừa chỉnh sửa sẽ được hoàn tác về mặc định.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                id="cancel-reset-btn"
                onClick={() => setShowResetConfirm(false)}
                className="px-3.5 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              >
                Hủy bỏ
              </button>
              <button
                id="confirm-reset-btn"
                onClick={() => {
                  resetToDemoData();
                  setShowResetConfirm(false);
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-md transition-colors"
              >
                Khôi phục ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
