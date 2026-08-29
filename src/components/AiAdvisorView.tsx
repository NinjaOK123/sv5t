import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { fetchAIAdvisorAnalysis } from "../services/geminiService";
import {
  Compass,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
  Zap,
  Target,
  Clock,
  Award,
  BookOpen,
} from "lucide-react";

export const AiAdvisorView: React.FC = () => {
  const { student, ruleResults, useRealGemini, setCurrentTab } = useApp();

  const [loading, setLoading] = useState(false);
  const [advisorData, setAdvisorData] = useState<{
    summary: string;
    strengths: string[];
    gaps: string[];
    priorities: {
      level: "HIGH" | "MEDIUM" | "LOW";
      title: string;
      criterion: string;
      reason: string;
      actionSteps: string[];
      estimatedDays?: string;
    }[];
    motivationalQuote: string;
    isRealAI: boolean;
  } | null>(null);

  // Local state for interactive action step checkmarks
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const loadAdvisor = async () => {
    setLoading(true);
    try {
      const data = await fetchAIAdvisorAnalysis(student, ruleResults, useRealGemini);
      setAdvisorData(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdvisor();
  }, [student, ruleResults, useRealGemini]);

  const toggleCheck = (id: string) => {
    setCheckedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div id="ai-advisor-view" className="space-y-6 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 text-white shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-purple-200 backdrop-blur-xs mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>AI Cố vấn Chiến lược Sinh viên 5 tốt AGU</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Cố vấn Lộ trình & Phân tích Khoảng cách (AI Advisor)
            </h2>
            <p className="text-xs sm:text-sm text-purple-100/80 mt-1 max-w-xl">
              Hệ thống tự động phân tích điểm mạnh, nhận diện khoảng cách còn thiếu và đề xuất lộ trình hành động ưu tiên cao nhất.
            </p>
          </div>

          <button
            id="refresh-ai-advisor-btn"
            disabled={loading}
            onClick={loadAdvisor}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-purple-700 hover:bg-purple-50 text-xs font-extrabold shadow-md transition-all cursor-pointer disabled:opacity-60 shrink-0"
          >
            <RotateCcw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            <span>{loading ? "Đang phân tích..." : "Cập nhật Lời khuyên"}</span>
          </button>
        </div>

        {/* Strategy Summary Box */}
        {advisorData && (
          <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs text-xs text-white/95 leading-relaxed">
            <strong>Nhận định tổng quan từ AI:</strong> {advisorData.summary}
          </div>
        )}
      </div>

      {advisorData && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Strengths & Gaps (5 Cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Strengths Card */}
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-5 h-5" />
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                  Điểm mạnh Hồ sơ ({advisorData.strengths.length})
                </h3>
              </div>

              <div className="space-y-2">
                {advisorData.strengths.map((str, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed flex items-start gap-2"
                  >
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 shrink-0">✓</span>
                    <span>{str}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gaps Card */}
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                  Khoảng cách Cần Hoàn thiện ({advisorData.gaps.length})
                </h3>
              </div>

              <div className="space-y-2">
                {advisorData.gaps.length === 0 ? (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-500 text-center">
                    Tuyệt vời! Không còn khoảng cách nào bị thiếu.
                  </div>
                ) : (
                  advisorData.gaps.map((gap, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-900 dark:text-rose-200 leading-relaxed flex items-start gap-2"
                    >
                      <span className="font-bold text-rose-600 dark:text-rose-400 shrink-0">✕</span>
                      <span>{gap}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Inspirational Quote Card */}
            <div className="p-5 rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-800 dark:to-amber-950/30 border border-amber-200 dark:border-amber-900/60 shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>Lời động viên</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed">
                {advisorData.motivationalQuote}
              </p>
            </div>
          </div>

          {/* Right Column: Action Priorities (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center justify-between">
              <span>Lộ trình Hành động Ưu tiên</span>
              <span className="text-xs font-normal text-slate-400">
                (Nhấn tick các bước để theo dõi tiến độ thực hiện)
              </span>
            </h3>

            <div className="space-y-4">
              {advisorData.priorities.map((item, pIdx) => {
                const getLevelBadge = () => {
                  switch (item.level) {
                    case "HIGH":
                      return "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 border-rose-300";
                    case "MEDIUM":
                      return "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border-amber-300";
                    case "LOW":
                      return "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border-blue-300";
                  }
                };

                return (
                  <div
                    key={pIdx}
                    id={`priority-card-${pIdx}`}
                    className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3.5"
                  >
                    {/* Priority Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${getLevelBadge()}`}
                          >
                            Ưu tiên: {item.level}
                          </span>
                          <span className="text-xs font-semibold text-slate-400">
                            {item.criterion}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h4>
                      </div>

                      {item.estimatedDays && (
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1 shrink-0 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {item.estimatedDays}
                        </span>
                      )}
                    </div>

                    {/* Reason */}
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.reason}
                    </p>

                    {/* Interactive Checklist */}
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 space-y-2">
                      <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 block uppercase tracking-wider">
                        Các bước hành động:
                      </span>
                      <div className="space-y-1.5 text-xs">
                        {item.actionSteps.map((step, sIdx) => {
                          const stepKey = `step_${pIdx}_${sIdx}`;
                          const isDone = checkedSteps[stepKey];

                          return (
                            <label
                              key={sIdx}
                              className={`flex items-start gap-2.5 p-2 rounded-xl border cursor-pointer transition-colors ${
                                isDone
                                  ? "bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 line-through opacity-80"
                                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 hover:bg-slate-100"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={!!isDone}
                                onChange={() => toggleCheck(stepKey)}
                                className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                              />
                              <span className="leading-snug">{step}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
