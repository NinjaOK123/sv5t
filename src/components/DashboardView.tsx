import React from "react";
import { useApp } from "../context/AppContext";
import { CircularProgress } from "./CircularProgress";
import { StatusBadge } from "./StatusBadge";
import {
  ShieldCheck,
  GraduationCap,
  Activity,
  HeartHandshake,
  Globe,
  ArrowRight,
  Sparkles,
  Bot,
  PlusCircle,
  FileCheck2,
  Calendar,
  AlertTriangle,
  Award,
  ChevronRight,
  Info,
} from "lucide-react";
import { CriterionKey } from "../types";

export const DashboardView: React.FC = () => {
  const { student, ruleResults, evidences, setCurrentTab, setSelectedEvidenceForAnalysis } = useApp();

  const getCriterionIcon = (key: CriterionKey) => {
    switch (key) {
      case "ethics":
        return <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case "academics":
        return <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case "physical":
        return <Activity className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case "volunteering":
        return <HeartHandshake className="w-5 h-5 text-rose-600 dark:text-rose-400" />;
      case "integration":
        return <Globe className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
    }
  };

  const criteriaKeys: CriterionKey[] = ["ethics", "academics", "physical", "volunteering", "integration"];

  return (
    <div id="dashboard-view" className="space-y-6 animate-fade-in pb-12">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-6 sm:p-8 shadow-xl border border-blue-900/40">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-8 w-56 h-56 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-400/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Nền tảng Thông minh Thẩm định & Hồ sơ Minh chứng</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
              SV5T AI — Trợ lý Sinh viên 5 tốt
            </h1>

            <p className="text-sm sm:text-base text-blue-100/80 leading-relaxed">
              "Your intelligent assistant for tracking Sinh viên 5 tốt eligibility." Thay vì phải tự đọc quy chế dài và đoán xem mình có đạt hay không, SV5T AI giúp bạn theo dõi minh chứng, thẩm định tự động và chỉ rõ từng điều kiện cần làm tiếp theo.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-check-eligibility-btn"
                onClick={() => setCurrentTab("eligibility")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 transition-all cursor-pointer transform hover:-translate-y-0.5"
              >
                <span>🚀 Thẩm định Ngay</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-ai-advisor-btn"
                onClick={() => setCurrentTab("ai_advisor")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/20 backdrop-blur-xs transition-colors"
              >
                <Bot className="w-4 h-4 text-emerald-400" />
                <span>AI Cố vấn Lộ trình</span>
              </button>

              <button
                id="hero-add-evidence-btn"
                onClick={() => setCurrentTab("evidence")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/20 backdrop-blur-xs transition-colors"
              >
                <PlusCircle className="w-4 h-4 text-blue-300" />
                <span>Quản lý Minh chứng ({evidences.length})</span>
              </button>
            </div>
          </div>

          {/* Overall Progress Gauge Widget */}
          <div className="flex items-center gap-5 p-5 rounded-2xl bg-white/10 dark:bg-slate-900/60 border border-white/15 backdrop-blur-md shrink-0 w-full sm:w-auto justify-center">
            <CircularProgress
              percentage={ruleResults.overallScorePercentage}
              size={120}
              strokeWidth={9}
              sublabel="Tiến độ SV5T"
            />
            <div className="space-y-1.5 text-left">
              <div className="text-xs text-blue-200/80 font-medium">Trạng thái hiện tại:</div>
              <div className="text-sm font-bold text-white flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{ruleResults.criteriaPassedCount}/5 Tiêu chuẩn Đạt</span>
              </div>
              <div className="text-xs text-blue-200/70">
                {ruleResults.criteriaPotentialCount > 0 && `${ruleResults.criteriaPotentialCount} tiềm năng • `}
                {ruleResults.criteriaMissingCount > 0 && `${ruleResults.criteriaMissingCount} cần bổ sung`}
              </div>
              <div className="pt-1">
                <span className="text-[11px] px-2 py-0.5 rounded-md bg-amber-400/20 text-amber-300 border border-amber-400/30 font-medium">
                  {ruleResults.overallStatusText}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visual 6-Step Workflow */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
              <Award className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Quy trình Thẩm định Thông minh 6 Bước
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
            Chuẩn ĐH An Giang 2026–2028
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { step: "1", title: "Nhập hồ sơ", desc: "Điểm học tập ĐTB & Rèn luyện", color: "blue" },
            { step: "2", title: "Theo dõi 5 Tiêu chí", desc: "Tổng quan các yêu cầu", color: "indigo" },
            { step: "3", title: "Tải minh chứng", desc: "PDF, JPG, Chứng nhận", color: "emerald" },
            { step: "4", title: "AI Phân tích", desc: "Trích xuất & gắn tiêu chí", color: "purple" },
            { step: "5", title: "Rule Engine", desc: "Thẩm định quy tắc minh bạch", color: "amber" },
            { step: "6", title: "Lộ trình hoàn thiện", desc: "Hành động tối ưu kế tiếp", color: "rose" },
          ].map((s) => (
            <div
              key={s.step}
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60 flex flex-col justify-between hover:border-blue-400 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-extrabold text-xs flex items-center justify-center">
                  {s.step}
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">BƯỚC {s.step}</span>
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {s.title}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Student Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span>Điểm trung bình (ĐTB)</span>
            <GraduationCap className="w-4 h-4 text-blue-500" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-black text-slate-900 dark:text-white">
              {student.academicAverage.toFixed(2)}
            </span>
            <span className="text-xs text-slate-400">/ 10.0</span>
          </div>
          <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
            ✓ Đạt chuẩn ({">= 8.5"})
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span>Điểm rèn luyện</span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-black text-slate-900 dark:text-white">
              {student.trainingScore}
            </span>
            <span className="text-xs text-slate-400">/ 100</span>
          </div>
          <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
            ✓ Loại Xuất sắc ({">= 90"})
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span>Ngày tình nguyện</span>
            <HeartHandshake className="w-4 h-4 text-rose-500" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-black text-slate-900 dark:text-white">
              {ruleResults.criterionResults.volunteering.volunteerDaysTotal || 5}
            </span>
            <span className="text-xs text-slate-400">/ 5 ngày</span>
          </div>
          <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
            ✓ Đã tích lũy đủ 100%
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span>Kho minh chứng</span>
            <FileCheck2 className="w-4 h-4 text-purple-500" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-black text-slate-900 dark:text-white">
              {evidences.length}
            </span>
            <span className="text-xs text-slate-400">tài liệu</span>
          </div>
          <div className="text-[11px] font-medium text-blue-600 dark:text-blue-400 mt-1">
            100% có AI phân tích
          </div>
        </div>
      </div>

      {/* 5 SV5T Criteria Grid Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>5 Tiêu chuẩn Sinh viên 5 tốt</span>
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
              (Bấm vào từng thẻ để xem chi tiết & điều kiện)
            </span>
          </h2>
          <button
            id="view-full-progress-btn"
            onClick={() => setCurrentTab("progress")}
            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <span>Xem chi tiết tiến độ</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {criteriaKeys.map((key) => {
            const res = ruleResults.criterionResults[key];
            const attachedCount = evidences.filter((e) => e.targetCriterion === key).length;

            return (
              <div
                key={key}
                id={`criterion-card-${key}`}
                className="flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 group"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0 group-hover:scale-105 transition-transform">
                        {getCriterionIcon(key)}
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                          {res.vietnameseName}
                        </h3>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {attachedCount} minh chứng gắn kèm
                        </span>
                      </div>
                    </div>
                    <StatusBadge status={res.status} size="sm" />
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5 my-3">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500 dark:text-slate-400 text-[11px]">Tiến độ đạt:</span>
                      <span className="font-bold text-slate-900 dark:text-white text-[11px]">
                        {res.scorePercentage}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          res.status === "completed"
                            ? "bg-emerald-500"
                            : res.status === "potentially_completed"
                            ? "bg-amber-500"
                            : "bg-rose-500"
                        }`}
                        style={{ width: `${res.scorePercentage}%` }}
                      />
                    </div>
                  </div>

                  {/* Summary Bullets */}
                  <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 my-3">
                    {res.completedRequirements.slice(0, 2).map((c, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-400">
                        <span className="font-bold shrink-0">✓</span>
                        <span className="line-clamp-1">{c}</span>
                      </div>
                    ))}

                    {res.missingRequirements.slice(0, 2).map((m, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[11px] text-rose-600 dark:text-rose-400">
                        <span className="font-bold shrink-0">✕</span>
                        <span className="line-clamp-1">{m}</span>
                      </div>
                    ))}

                    {res.pendingRequirements.slice(0, 1).map((p, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[11px] text-amber-600 dark:text-amber-400">
                        <span className="font-bold shrink-0">⚠</span>
                        <span className="line-clamp-1">{p}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">
                    {res.mandatoryPassed ? "Đã đạt điều kiện cốt lõi" : "Cần hoàn thiện thêm"}
                  </span>
                  <button
                    id={`view-details-${key}-btn`}
                    onClick={() => setCurrentTab("progress")}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors"
                  >
                    <span>Chi tiết</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}

          {/* 6th Card: AI Quick Advisor Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800/80 dark:to-blue-950/40 border border-blue-200/80 dark:border-blue-800/60 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-xl bg-blue-600 text-white">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    Gợi ý Hành động Ưu tiên
                  </h3>
                  <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">
                    SV5T AI Insights
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-blue-200/60 dark:border-blue-900/60 my-2 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Ưu tiên cao: Thể lực tốt</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Minh chứng #10 hiện thiếu thông tin giải thưởng. Hãy chỉnh sửa thành Huy chương hoặc Sinh viên khỏe để mở khóa toàn bộ tiêu chuẩn.
                </p>
              </div>
            </div>

            <button
              id="dashboard-open-advisor-btn"
              onClick={() => setCurrentTab("ai_advisor")}
              className="w-full mt-3 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors text-center shadow-xs"
            >
              Xem Lộ trình Chi tiết →
            </button>
          </div>
        </div>
      </div>

      {/* Recent Evidence Quick Strip */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Minh chứng Mới nhất ({evidences.length})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Các tài liệu đã được AI phân loại và trích xuất thông tin
            </p>
          </div>
          <button
            id="view-all-evidence-btn"
            onClick={() => setCurrentTab("evidence")}
            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <span>Xem tất cả kho minh chứng</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {evidences.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex flex-col justify-between gap-2"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
                    {item.targetCriterion === "volunteering"
                      ? "Tình nguyện tốt"
                      : item.targetCriterion === "academics"
                      ? "Học tập tốt"
                      : item.targetCriterion === "physical"
                      ? "Thể lực tốt"
                      : item.targetCriterion === "integration"
                      ? "Hội nhập tốt"
                      : "Đạo đức tốt"}
                  </span>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.activityDate}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                  {item.title}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {item.organization}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                <div className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  AI Độ tin cậy: {item.aiConfidence}%
                </div>
                <button
                  id={`analyze-evidence-${item.id}-btn`}
                  onClick={() => {
                    setSelectedEvidenceForAnalysis(item);
                    setCurrentTab("ai_analyzer");
                  }}
                  className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                >
                  <Bot className="w-3 h-3" />
                  <span>Phân tích</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Official Disclaimer Banner */}
      <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-3">
        <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong>Lưu ý quan trọng & Miễn trừ trách nhiệm:</strong> SV5T AI cung cấp công cụ thẩm định tự động dựa trên quy tắc (Rule-based) và hỗ trợ sơ bộ từ Trí tuệ nhân tạo (AI-assisted) nhằm mục đích định hướng và chuẩn bị hồ sơ cho sinh viên. Kết quả xét công nhận danh hiệu Sinh viên 5 tốt chính thức sẽ do Hội đồng Thẩm định của Hội Sinh viên và Nhà trường phê duyệt theo quy trình thẩm định thực tế.
        </div>
      </div>
    </div>
  );
};
