import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Settings,
  Moon,
  Sun,
  Bot,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Cpu,
  Info,
  CheckCircle2,
} from "lucide-react";

export const SettingsView: React.FC = () => {
  const {
    darkMode,
    setDarkMode,
    useRealGemini,
    setUseRealGemini,
    resetToDemoData,
    showToast,
  } = useApp();

  const [showConfirmReset, setShowConfirmReset] = useState(false);

  return (
    <div id="settings-view" className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
          Cài đặt & Tùy chọn Hệ thống
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Tùy chỉnh giao diện, chế độ AI phân tích và quản lý cơ sở dữ liệu cục bộ
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Theme Settings */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
              <Sun className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Giao diện Ứng dụng
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Chuyển đổi giữa chế độ sáng và tối
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              id="set-light-theme-btn"
              onClick={() => setDarkMode(false)}
              className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                !darkMode
                  ? "bg-blue-50 border-blue-600 text-blue-700 shadow-xs"
                  : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              }`}
            >
              <Sun className="w-4 h-4 text-amber-500" />
              <span>Giao diện Sáng (Light)</span>
            </button>

            <button
              id="set-dark-theme-btn"
              onClick={() => setDarkMode(true)}
              className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                darkMode
                  ? "bg-slate-800 border-blue-500 text-white shadow-xs"
                  : "bg-slate-50 border-slate-200 text-slate-600"
              }`}
            >
              <Moon className="w-4 h-4 text-blue-400" />
              <span>Giao diện Tối (Dark)</span>
            </button>
          </div>
        </div>

        {/* AI Engine Settings */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Mô hình Trí tuệ Nhân tạo (AI Engine)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Chọn nguồn xử lý phân tích và cố vấn
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <label className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer">
              <input
                type="radio"
                name="aiMode"
                checked={!useRealGemini}
                onChange={() => setUseRealGemini(false)}
                className="mt-1 text-blue-600 focus:ring-blue-500"
              />
              <div className="text-xs">
                <span className="font-bold text-slate-900 dark:text-white block">
                  Demo AI (Deterministic Mock Engine) - Khuyên dùng
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Hoạt động ổn định tức thì, không phụ thuộc API key ngoài, hỗ trợ đầy đủ 10 kịch bản minh chứng.
                </span>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer">
              <input
                type="radio"
                name="aiMode"
                checked={useRealGemini}
                onChange={() => setUseRealGemini(true)}
                className="mt-1 text-purple-600 focus:ring-purple-500"
              />
              <div className="text-xs">
                <span className="font-bold text-slate-900 dark:text-white block">
                  Gemini API Server Proxy (GEMINI_API_KEY)
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Sử dụng mô hình Gemini 3.7 Flash qua endpoint máy chủ Express backend.
                </span>
              </div>
            </label>
          </div>
        </div>

        {/* Data Persistence & Reset */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Khôi phục Dữ liệu Mẫu (Demo Reset)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Đặt lại hồ sơ sinh viên và 10 minh chứng mẫu ban đầu
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Nếu bạn đã chỉnh sửa nhiều minh chứng hoặc muốn quay lại trạng thái trình diễn ban đầu với sinh viên Nguyễn Minh Anh, nhấn nút bên dưới.
          </p>

          <button
            id="settings-reset-data-btn"
            onClick={() => setShowConfirmReset(true)}
            className="w-full py-2.5 px-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 hover:bg-rose-100 font-bold text-xs transition-colors"
          >
            Khôi phục toàn bộ dữ liệu mẫu
          </button>
        </div>

        {/* System & Regulation Version */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Thông tin Phiên bản & Quy chuẩn
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Trường Đại học An Giang - ĐHQG-HCM
              </p>
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
              <span>Khung tiêu chuẩn:</span>
              <strong className="text-slate-900 dark:text-white">AGU SV5T 2026–2028</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
              <span>Động cơ Rule Engine:</span>
              <strong className="text-emerald-600">v2.4 Live Evaluation</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
              <span>Lưu trữ cục bộ:</span>
              <strong className="text-slate-900 dark:text-white">localStorage Sync Active</strong>
            </div>
            <div className="flex justify-between py-1">
              <span>Mô hình AI Multimodal:</span>
              <strong className="text-purple-600">Gemini 3.7 Flash</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Confirm Modal */}
      {showConfirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-sm p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 animate-scale-up space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Xác nhận khôi phục dữ liệu mẫu?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Mọi thay đổi trong hồ sơ và danh sách minh chứng sẽ được đưa về dữ liệu khởi tạo ban đầu.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowConfirmReset(false)}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
              >
                Hủy bỏ
              </button>
              <button
                onClick={() => {
                  resetToDemoData();
                  setShowConfirmReset(false);
                }}
                className="px-4 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-md"
              >
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
