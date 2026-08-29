import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Bell,
  CheckCheck,
  Trash2,
  Calendar,
  AlertTriangle,
  Award,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

export const NotificationsView: React.FC = () => {
  const {
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    clearNotifications,
    setCurrentTab,
    setSelectedEvidenceForAnalysis,
    evidences,
  } = useApp();

  const [filter, setFilter] = useState<"all" | "unread">("all");

  const filtered = notifications.filter((n) => (filter === "unread" ? !n.isRead : true));

  const getIcon = (type: string) => {
    switch (type) {
      case "missing_criteria":
        return <AlertTriangle className="w-5 h-5 text-rose-500" />;
      case "ai_analysis_complete":
        return <Sparkles className="w-5 h-5 text-purple-500" />;
      case "award_congratulation":
        return <Award className="w-5 h-5 text-amber-500" />;
      default:
        return <Bell className="w-5 h-5 text-blue-500" />;
    }
  };

  const handleAction = (item: any) => {
    markNotificationAsRead(item.id);
    if (item.linkTab) {
      if (item.evidenceId) {
        const found = evidences.find((e) => e.id === item.evidenceId);
        if (found) setSelectedEvidenceForAnalysis(found);
      }
      setCurrentTab(item.linkTab);
    }
  };

  return (
    <div id="notifications-view" className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Trung tâm Thông báo
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Cập nhật kết quả thẩm định, nhắc nhở bổ sung minh chứng và khuyến nghị từ AI
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="mark-all-read-btn"
            onClick={markAllNotificationsAsRead}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <CheckCheck className="w-4 h-4 text-blue-500" />
            <span>Đánh dấu tất cả đã đọc</span>
          </button>

          <button
            id="clear-all-notifs-btn"
            onClick={clearNotifications}
            className="p-2 text-slate-400 hover:text-rose-600 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            title="Xóa tất cả thông báo"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFilter("all")}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
            filter === "all"
              ? "bg-blue-600 text-white shadow-xs"
              : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50"
          }`}
        >
          Tất cả ({notifications.length})
        </button>
        <button
          onClick={() => setFilter("unread")}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
            filter === "unread"
              ? "bg-blue-600 text-white shadow-xs"
              : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50"
          }`}
        >
          Chưa đọc ({notifications.filter((n) => !n.isRead).length})
        </button>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <Bell className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Không có thông báo nào
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Bạn đã cập nhật mọi thông tin mới nhất.
            </p>
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              id={`notification-item-${item.id}`}
              onClick={() => handleAction(item)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                !item.isRead
                  ? "bg-blue-50/40 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900/60 shadow-xs"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-90"
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-2xl bg-white dark:bg-slate-800 shadow-xs shrink-0 mt-0.5">
                  {getIcon(item.type)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    {!item.isRead && (
                      <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {item.message}
                  </p>
                  <span className="text-[10px] text-slate-400 mt-1.5 block">
                    {item.timestamp}
                  </span>
                </div>
              </div>

              {item.linkTab && (
                <button className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline shrink-0 flex items-center gap-1 mt-1">
                  <span>Xem</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
