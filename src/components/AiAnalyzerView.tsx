import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { EvidenceItem, AIAnalysisResult, CriterionKey } from "../types";
import { analyzeEvidenceWithAI } from "../services/geminiService";
import {
  Bot,
  Sparkles,
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Code2,
  Copy,
  Check,
  RotateCcw,
  Zap,
  Building2,
  Calendar,
  Layers,
  Award,
} from "lucide-react";

export const AiAnalyzerView: React.FC = () => {
  const {
    evidences,
    selectedEvidenceForAnalysis,
    setSelectedEvidenceForAnalysis,
    useRealGemini,
    updateEvidence,
    setCurrentTab,
    showToast,
  } = useApp();

  // Selected item or custom text
  const [selectedItemId, setSelectedItemId] = useState<string>(
    selectedEvidenceForAnalysis?.id || evidences[0]?.id || ""
  );
  const [customText, setCustomText] = useState<string>("");
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);

  // Analysis status
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisProgress, setAnalysisProgress] = useState<number>(0);
  const [currentStepText, setCurrentStepText] = useState<string>("");
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);
  const [copiedJson, setCopiedJson] = useState<boolean>(false);
  const [showJsonRaw, setShowJsonRaw] = useState<boolean>(false);

  // If selectedEvidenceForAnalysis changes from other tabs
  useEffect(() => {
    if (selectedEvidenceForAnalysis) {
      setSelectedItemId(selectedEvidenceForAnalysis.id);
      setIsCustomMode(false);
    }
  }, [selectedEvidenceForAnalysis]);

  const currentItem = evidences.find((e) => e.id === selectedItemId);

  const startAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
    setAnalysisProgress(15);
    setCurrentStepText("Đang đọc và phân tích cấu trúc văn bản...");

    setTimeout(() => {
      setAnalysisProgress(45);
      setCurrentStepText("Đang trích xuất: Cơ quan ban hành, Ngày ký, Số hiệu & Nội dung khen thưởng...");
    }, 400);

    setTimeout(() => {
      setAnalysisProgress(75);
      setCurrentStepText("Đang đối sánh quy chế SV5T Trường Đại học An Giang 2026–2028...");
    }, 800);

    const textToAnalyze = isCustomMode
      ? customText || "Giấy chứng nhận tham gia hoạt động phong trào sinh viên tại ĐH An Giang"
      : `${currentItem?.title || ""} - ${currentItem?.organization || ""} (${currentItem?.activityDate || ""}). ${currentItem?.notes || ""}`;

    try {
      const response = await analyzeEvidenceWithAI(
        {
          fileName: isCustomMode ? "custom_document.pdf" : currentItem?.fileName || "evidence.pdf",
          extractedText: textToAnalyze,
          documentType: isCustomMode ? "Văn bản minh chứng tự do" : currentItem?.title,
          studentName: "Nguyễn Minh Anh",
        },
        useRealGemini
      );

      setAnalysisProgress(100);
      setCurrentStepText("Hoàn tất phân tích!");

      setTimeout(() => {
        setIsAnalyzing(false);
        setAnalysisResult(response.result);
        showToast(
          "success",
          "Phân tích AI hoàn tất",
          `Đã xác định tiêu chuẩn: ${response.result.suggestedCriterionName} (Độ tin cậy ${response.result.confidence}%)`
        );
      }, 350);
    } catch (e) {
      console.error(e);
      setIsAnalyzing(false);
      showToast("error", "Lỗi phân tích", "Không thể hoàn tất phân tích minh chứng.");
    }
  };

  const handleApplyToEvidence = () => {
    if (!analysisResult || !currentItem) return;

    updateEvidence(currentItem.id, {
      aiConfidence: analysisResult.confidence,
      aiFeedback: analysisResult.explanation,
      targetCriterion: analysisResult.suggestedCriterion as CriterionKey,
      volunteerDays: analysisResult.volunteerDays ?? currentItem.volunteerDays,
      status: analysisResult.confidence >= 85 ? "completed" : "pending_verification",
    });

    showToast(
      "success",
      "Đã cập nhật vào Hồ sơ",
      `Đã áp dụng kết quả phân tích AI vào minh chứng '${currentItem.title}'.`
    );
  };

  const handleCopyJson = () => {
    if (!analysisResult) return;
    navigator.clipboard.writeText(JSON.stringify(analysisResult, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  return (
    <div id="ai-analyzer-view" className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Gemini Multimodal Document Intelligence</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            AI Phân tích Minh chứng (Evidence Analyzer)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Trích xuất thông tin thực thể, tính điểm tin cậy và tự động gắn vào 5 tiêu chuẩn SV5T
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="toggle-custom-input-mode"
            onClick={() => setIsCustomMode(!isCustomMode)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {isCustomMode ? "← Chọn từ Kho Minh chứng mẫu" : "Nhập nội dung văn bản mới"}
          </button>
        </div>
      </div>

      {/* Main Terminal Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 5 Cols: Document Selection & Laser Scanner Box */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center justify-between">
              <span>Tài liệu đầu vào</span>
              <span className="text-blue-600 dark:text-blue-400 font-normal">
                {isCustomMode ? "Tự nhập" : "Minh chứng sẵn có"}
              </span>
            </h3>

            {!isCustomMode ? (
              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">
                  Chọn một minh chứng mẫu để AI soi chiếu:
                </label>
                <select
                  id="select-evidence-to-analyze"
                  value={selectedItemId}
                  onChange={(e) => {
                    setSelectedItemId(e.target.value);
                    const found = evidences.find((x) => x.id === e.target.value);
                    if (found) setSelectedEvidenceForAnalysis(found);
                  }}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
                >
                  {evidences.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.title} ({e.targetCriterion})
                    </option>
                  ))}
                </select>

                {/* Selected Document Card Preview with simulated laser */}
                {currentItem && (
                  <div className="relative overflow-hidden p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/40 dark:from-slate-800/60 dark:to-slate-800/30 border border-slate-200 dark:border-slate-700 space-y-2.5">
                    {/* Laser scanning bar animation during analysis */}
                    {isAnalyzing && (
                      <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#38bdf8] animate-scanner pointer-events-none z-20" />
                    )}

                    <div className="flex items-start justify-between gap-2">
                      <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400">
                        <FileText className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                        {currentItem.fileName}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        {currentItem.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {currentItem.organization}
                      </p>
                    </div>

                    <div className="text-[11px] text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                      <span>Ngày hoạt động: {currentItem.activityDate}</span>
                      {currentItem.volunteerDays && (
                        <span className="font-bold text-rose-600">
                          +{currentItem.volunteerDays} ngày TL
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">
                  Dán nội dung trích lục từ Giấy khen / Quyết định / Chứng chỉ:
                </label>
                <textarea
                  id="custom-text-input"
                  rows={6}
                  placeholder="Ví dụ: Hiệu trưởng Trường Đại học An Giang tặng Giấy khen cho Sinh viên Nguyễn Minh Anh vì đã đạt giải Nhất Hội thi Tin học..."
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>
            )}

            {/* Start Button */}
            <button
              id="trigger-ai-analysis-btn"
              disabled={isAnalyzing}
              onClick={startAnalysis}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold text-xs shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isAnalyzing ? (
                <>
                  <RotateCcw className="w-4 h-4 animate-spin" />
                  <span>Đang soi chiếu văn bản...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 fill-amber-300 text-amber-300" />
                  <span>Bắt đầu Phân tích AI</span>
                </>
              )}
            </button>

            {/* Analysis Progress Steps */}
            {isAnalyzing && (
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex justify-between text-xs font-semibold text-blue-600 dark:text-blue-400">
                  <span className="truncate pr-2">{currentStepText}</span>
                  <span>{analysisProgress}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300"
                    style={{ width: `${analysisProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right 7 Cols: Structured Results Display */}
        <div className="lg:col-span-7 space-y-4">
          {!analysisResult && !isAnalyzing ? (
            <div className="h-full min-h-[360px] p-8 rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <Bot className="w-7 h-7" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Sẵn sàng tiếp nhận tài liệu minh chứng
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm">
                Chọn một minh chứng ở cột bên trái và nhấn <strong>"Bắt đầu Phân tích AI"</strong> để xem kết quả trích xuất tự động và đối soát quy chuẩn.
              </p>
            </div>
          ) : analysisResult ? (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
              {/* Header Result Card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-600 dark:text-purple-400">
                      KẾT QUẢ ĐỐI SOÁT QUY CHẾ
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs text-slate-400">
                      {analysisResult.isRealAI ? "Gemini 3.7 Flash" : "Deterministic Mock AI"}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                    {analysisResult.suggestedCriterionName}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {analysisResult.suggestedRequirement}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-right">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">ĐỘ TIN CẬY AI</div>
                    <div className="text-sm font-black text-emerald-600 dark:text-emerald-400">
                      {analysisResult.confidence}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Extracted Information Grid */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-500" />
                  <span>Thông tin thực thể đã trích xuất</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60">
                    <span className="text-[10px] text-slate-400 block font-semibold">CƠ QUAN BAN HÀNH</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {analysisResult.extractedInformation.issuingAuthority || "Trường Đại học An Giang"}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60">
                    <span className="text-[10px] text-slate-400 block font-semibold">NGÀY KÝ / BAN HÀNH</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {analysisResult.extractedInformation.issueDate || "2026-05-15"}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60">
                    <span className="text-[10px] text-slate-400 block font-semibold">SỐ HIỆU / QUYẾT ĐỊNH</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {analysisResult.extractedInformation.decisionNumber || "Số 124/QĐ-ĐHAG-ĐTN"}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60">
                    <span className="text-[10px] text-slate-400 block font-semibold">HỌ TÊN NGƯỜI NHẬN</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {analysisResult.extractedInformation.recipientName || "Nguyễn Minh Anh"}
                    </span>
                  </div>
                </div>
              </div>

              {/* AI Explanation & Missing Info Alert */}
              <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 text-xs space-y-2">
                <div className="font-bold text-blue-900 dark:text-blue-200 flex items-center gap-1.5">
                  <Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Nhận định & Khuyến nghị từ AI:</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {analysisResult.explanation}
                </p>
                <div className="pt-1 font-semibold text-blue-700 dark:text-blue-300">
                  💡 Hướng dẫn tiếp theo: {analysisResult.recommendation}
                </div>
              </div>

              {/* Missing Details Warning (e.g. for Evidence #10) */}
              {analysisResult.missingInformation && analysisResult.missingInformation.length > 0 && (
                <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 space-y-1.5">
                  <div className="font-bold flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>Lưu ý thông tin còn thiếu trong minh chứng:</span>
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-[11px]">
                    {analysisResult.missingInformation.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Raw JSON Accordion */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <button
                    id="toggle-raw-json-btn"
                    onClick={() => setShowJsonRaw(!showJsonRaw)}
                    className="text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 flex items-center gap-1"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>{showJsonRaw ? "Ẩn cấu trúc JSON thô" : "Xem cấu trúc JSON thô (Schema Output)"}</span>
                  </button>

                  <button
                    id="copy-json-btn"
                    onClick={handleCopyJson}
                    className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:underline"
                  >
                    {copiedJson ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedJson ? "Đã chép JSON" : "Sao chép JSON"}</span>
                  </button>
                </div>

                {showJsonRaw && (
                  <pre className="p-4 rounded-2xl bg-slate-900 text-emerald-400 text-[11px] font-mono overflow-x-auto max-h-56 custom-scrollbar">
                    {JSON.stringify(analysisResult, null, 2)}
                  </pre>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  id="apply-ai-result-btn"
                  onClick={handleApplyToEvidence}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-colors flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Áp dụng vào Hồ sơ Minh chứng</span>
                </button>

                <button
                  id="go-to-advisor-from-analyzer"
                  onClick={() => setCurrentTab("ai_advisor")}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md transition-colors flex items-center gap-1.5"
                >
                  <span>Cố vấn AI Lộ trình</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
