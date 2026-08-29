import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { StatusBadge } from "./StatusBadge";
import { CriterionKey } from "../types";
import confetti from "canvas-confetti";
import {
  Play,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Clock,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Printer,
  Compass,
  FileCheck2,
  ShieldCheck,
  GraduationCap,
  Activity,
  HeartHandshake,
  Globe,
  HelpCircle,
  RotateCcw,
} from "lucide-react";

export const EligibilityCheckView: React.FC = () => {
  const { student, ruleResults, evidences, setCurrentTab, showToast } = useApp();
  const [isRunning, setIsRunning] = useState(false);
  const [progressStep, setProgressStep] = useState(0);
  const [hasRun, setHasRun] = useState(true); // Default true so user immediately sees evaluation, or can re-run
  const [expandedCriteria, setExpandedCriteria] = useState<Record<CriterionKey, boolean>>({
    ethics: true,
    academics: true,
    physical: true,
    volunteering: true,
    integration: true,
  });

  const toggleExpand = (key: CriterionKey) => {
    setExpandedCriteria((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const runSimulation = () => {
    setIsRunning(true);
    setProgressStep(1);

    setTimeout(() => setProgressStep(2), 350);
    setTimeout(() => setProgressStep(3), 700);
    setTimeout(() => setProgressStep(4), 1050);
    setTimeout(() => setProgressStep(5), 1400);

    setTimeout(() => {
      setIsRunning(false);
      setHasRun(true);

      if (ruleResults.overallStatus === "fully_eligible") {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
        });
        showToast("success", "Đạt chuẩn SV5T!", "Chúc mừng! Bạn đã hoàn thành xuất sắc 5/5 tiêu chuẩn Sinh viên 5 tốt.");
      } else {
        showToast("info", "Hoàn tất thẩm định", "Hệ thống Rule Engine đã phân tích và tạo báo cáo chi tiết cho bạn.");
      }
    }, 1750);
  };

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
    <div id="eligibility-check-view" className="space-y-6 animate-fade-in pb-12">
      {/* Simulator Control Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 text-white shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-widest text-blue-200 uppercase">
              Engine Thẩm định Quy tắc Tự động
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
              Thẩm định Danh hiệu Sinh viên 5 tốt
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/80 mt-1 max-w-xl">
              Hệ thống thực hiện kiểm tra tính toán độc lập, đối soát điểm số, logic điều kiện và minh chứng kèm theo.
            </p>
          </div>

          <button
            id="run-eligibility-check-btn"
            disabled={isRunning}
            onClick={runSimulation}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white text-blue-700 hover:bg-blue-50 font-black text-sm shadow-xl hover:shadow-2xl transition-all cursor-pointer shrink-0 disabled:opacity-70 transform active:scale-95"
          >
            {isRunning ? (
              <>
                <RotateCcw className="w-4 h-4 animate-spin text-blue-600" />
                <span>Đang thẩm định...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-blue-600 text-blue-600" />
                <span>▶ RUN ELIGIBILITY CHECK</span>
              </>
            )}
          </button>
        </div>

        {/* Loading Step Tracker */}
        {isRunning && (
          <div className="pt-3 border-t border-white/20 space-y-2">
            <div className="flex justify-between text-xs font-medium text-blue-100">
              <span>Đang kiểm tra các quy tắc...</span>
              <span>{Math.round((progressStep / 5) * 100)}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full bg-amber-400 rounded-full transition-all duration-300"
                style={{ width: `${(progressStep / 5) * 100}%` }}
              />
            </div>
            <div className="text-[11px] text-blue-100/70 italic">
              {progressStep === 1 && "1/5: Kiểm tra Điểm rèn luyện & Tiêu chí đạo đức..."}
              {progressStep === 2 && "2/5: Kiểm tra Điểm trung bình ĐTB >= 8.5 & NCKH..."}
              {progressStep === 3 && "3/5: Kiểm tra 3 Phương án Thể lực tốt (OR Logic)..."}
              {progressStep === 4 && "4/5: Tính tổng tích lũy Ngày tình nguyện >= 5 ngày..."}
              {progressStep === 5 && "5/5: Kiểm tra 3 Nhánh Hội nhập (B1 + Kỹ năng + Quốc tế)..."}
            </div>
          </div>
        )}
      </div>

      {/* Official Eligibility Report Card */}
      {hasRun && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
          {/* Report Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">
                  BÁO CÁO THẨM ĐỊNH CHÍNH THỨC
                </span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Đại học An Giang (2026–2028)
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                SV5T ELIGIBILITY REPORT
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Sinh viên: <strong>{student.fullName}</strong> • MSSV: <strong>{student.studentId}</strong> • Khoa: <strong>{student.faculty}</strong>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div
                className={`px-4 py-2.5 rounded-2xl border text-xs font-bold text-center ${
                  ruleResults.overallStatus === "fully_eligible"
                    ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300"
                    : ruleResults.overallStatus === "potentially_eligible"
                    ? "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300"
                    : "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300"
                }`}
              >
                <div className="text-[10px] uppercase tracking-wider text-slate-400">KẾT LUẬN CHUNG</div>
                <div className="text-sm font-extrabold">{ruleResults.overallStatusText}</div>
              </div>

              <button
                id="print-report-btn"
                onClick={() => window.print()}
                className="p-3 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 transition-colors"
                title="In / Tải PDF báo cáo"
              >
                <Printer className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Criteria Evaluation List */}
          <div className="space-y-6">
            {criteriaKeys.map((key) => {
              const res = ruleResults.criterionResults[key];
              const isExpanded = expandedCriteria[key];
              const attached = evidences.filter((e) => e.targetCriterion === key);

              return (
                <div
                  key={key}
                  id={`report-criterion-${key}`}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 overflow-hidden transition-all"
                >
                  {/* Criterion Header Bar */}
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
                        {getCriterionIcon(key)}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                          {res.vietnameseName}
                        </h4>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {attached.length} minh chứng lưu trữ
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <StatusBadge status={res.status} size="md" />
                      <button
                        id={`toggle-calc-${key}-btn`}
                        onClick={() => toggleExpand(key)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs font-semibold flex items-center gap-1"
                      >
                        <span>{isExpanded ? "Thu gọn" : "Xem cách tính"}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Summary Bullets */}
                  <div className="p-5 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      {/* Completed list */}
                      <div className="space-y-1.5">
                        <span className="font-bold text-slate-900 dark:text-white text-[11px] uppercase tracking-wider block">
                          Điều kiện đã thỏa mãn:
                        </span>
                        {res.completedRequirements.length === 0 ? (
                          <span className="text-slate-400 italic">Chưa có điều kiện nào đạt</span>
                        ) : (
                          res.completedRequirements.map((c, i) => (
                            <div key={i} className="flex items-start gap-2 text-emerald-700 dark:text-emerald-400">
                              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                              <span>{c}</span>
                            </div>
                          ))
                        )}
                      </div>

                      {/* Missing / Pending list */}
                      <div className="space-y-1.5">
                        <span className="font-bold text-slate-900 dark:text-white text-[11px] uppercase tracking-wider block">
                          Điều kiện còn thiếu hoặc chờ xác minh:
                        </span>
                        {res.missingRequirements.length === 0 && res.pendingRequirements.length === 0 ? (
                          <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                            <span>✓ Không có điều kiện nào bị thiếu.</span>
                          </div>
                        ) : (
                          <>
                            {res.missingRequirements.map((m, i) => (
                              <div key={i} className="flex items-start gap-2 text-rose-600 dark:text-rose-400">
                                <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                <span>{m}</span>
                              </div>
                            ))}
                            {res.pendingRequirements.map((p, i) => (
                              <div key={i} className="flex items-start gap-2 text-amber-600 dark:text-amber-400">
                                <Clock className="w-4 h-4 shrink-0 mt-0.5" />
                                <span>{p}</span>
                              </div>
                            ))}
                          </>
                        )}
                      </div>
                    </div>

                    {/* Missing guidance callout for Physical Fitness or incomplete */}
                    {res.status === "missing" && (
                      <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-900 dark:text-rose-200 space-y-1.5">
                        <strong className="block font-bold">BẠN CẦN BỔ SUNG GÌ ĐỂ ĐẠT TIÊU CHUẨN NÀY?</strong>
                        <ul className="list-disc pl-4 space-y-1 text-[11px]">
                          {res.nextActions.map((act, i) => (
                            <li key={i}>{act}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Expandable Transparency: "🔍 How was this calculated?" */}
                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                          <HelpCircle className="w-4 h-4 text-blue-500" />
                          <span>🔍 Minh bạch thuật toán: How was this calculated?</span>
                        </div>

                        {/* Visual Step-by-Step Formula Workflow */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                          {res.calculationDetails.map((step, idx) => (
                            <div
                              key={idx}
                              className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold text-slate-400 uppercase">
                                  {step.label}
                                </span>
                                <span
                                  className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded ${
                                    step.result === "PASS" || step.result === "EXEMPT"
                                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                                      : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                                  }`}
                                >
                                  {step.result}
                                </span>
                              </div>
                              <div className="text-[11px] font-semibold text-slate-900 dark:text-white">
                                Input: {step.input}
                              </div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                                Rule: {step.rule}
                              </div>
                              {step.details && (
                                <div className="text-[10px] text-blue-600 dark:text-blue-400 italic pt-0.5">
                                  {step.details}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Footer Buttons */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Động cơ Rule Engine thẩm định 100% minh bạch theo quy chuẩn SV5T An Giang.
            </div>

            <div className="flex items-center gap-3">
              <button
                id="report-go-to-advisor-btn"
                onClick={() => setCurrentTab("ai_advisor")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md transition-colors"
              >
                <Compass className="w-4 h-4" />
                <span>Xem Cố vấn AI Lộ trình</span>
              </button>

              <button
                id="report-go-to-evidence-btn"
                onClick={() => setCurrentTab("evidence")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md transition-colors"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>Bổ sung Minh chứng</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
