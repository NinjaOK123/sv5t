import { AIAnalysisResult, StudentProfile, OverallSV5TResult } from "../types";
import { generateMockAiAnalysis, MockAnalysisInput } from "./mockAi";

export async function analyzeEvidenceWithAI(
  input: MockAnalysisInput & { imageBase64?: string; mimeType?: string },
  useRealGemini: boolean = false
): Promise<{ result: AIAnalysisResult; isRealAI: boolean; message?: string }> {
  // If user selected Demo AI or we're running purely client-side
  if (!useRealGemini) {
    // Simulate slight natural AI delay (800 - 1400ms)
    await new Promise((resolve) => setTimeout(resolve, 950));
    const mockResult = generateMockAiAnalysis(input);
    mockResult.isRealAI = false;
    return {
      result: mockResult,
      isRealAI: false,
    };
  }

  // Try real Gemini API via server proxy
  try {
    const res = await fetch("/api/gemini/analyze-evidence", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    if (!res.ok) {
      throw new Error(`HTTP error ${res.status}`);
    }

    const data = await res.json();
    if (data.isFallback || !data.result) {
      const mockResult = generateMockAiAnalysis(input);
      mockResult.isRealAI = false;
      return {
        result: mockResult,
        isRealAI: false,
        message: data.message || "Gemini API không khả dụng, đã tự động chuyển sang Demo AI.",
      };
    }

    const aiRes: AIAnalysisResult = {
      documentType: data.result.documentType || "Giấy chứng nhận / Văn bản minh chứng",
      suggestedCriterion: data.result.suggestedCriterion || "volunteering",
      suggestedCriterionName: data.result.suggestedCriterionName || "Tiêu chuẩn SV5T",
      suggestedRequirement: data.result.suggestedRequirement || "Tiêu chí SV5T tương ứng",
      confidence: typeof data.result.confidence === "number" ? data.result.confidence : 90,
      volunteerDays: data.result.volunteerDays,
      extractedInformation: data.result.extractedInformation || {},
      detectedItems: data.result.detectedItems || [],
      missingInformation: data.result.missingInformation || [],
      explanation: data.result.explanation || "Đã phân tích cấu trúc văn bản bằng mô hình Gemini 3.7 Flash.",
      recommendation: data.result.recommendation || "Vui lòng kiểm tra và lưu minh chứng vào hệ thống.",
      analyzedAt: new Date().toISOString(),
      isRealAI: true,
    };

    return {
      result: aiRes,
      isRealAI: true,
    };
  } catch (err) {
    console.warn("Real Gemini fetch failed, falling back to mock AI:", err);
    await new Promise((resolve) => setTimeout(resolve, 800));
    const mockResult = generateMockAiAnalysis(input);
    mockResult.isRealAI = false;
    return {
      result: mockResult,
      isRealAI: false,
      message: "Gemini API chưa được cấu hình. Hệ thống tự động sử dụng Demo AI.",
    };
  }
}

export async function fetchAIAdvisorAnalysis(
  student: StudentProfile,
  ruleResults: OverallSV5TResult,
  useRealGemini: boolean = false
): Promise<{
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
}> {
  if (useRealGemini) {
    try {
      const res = await fetch("/api/gemini/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentProfile: student, ruleResults }),
      });
      if (res.ok) {
        const data = await res.json();
        if (!data.isFallback && data.result) {
          return {
            ...data.result,
            isRealAI: true,
          };
        }
      }
    } catch (e) {
      console.warn("AI Advisor request error:", e);
    }
  }

  // Deterministic Mock AI Advisor logic
  await new Promise((resolve) => setTimeout(resolve, 600));

  const strengths: string[] = [];
  const gaps: string[] = [];

  if (ruleResults.criterionResults.ethics.status === "completed") {
    strengths.push("Đạo đức tốt: Điểm rèn luyện 94/100 (Xuất sắc) và đạt danh hiệu Thanh niên tiên tiến.");
  }
  if (ruleResults.criterionResults.academics.status === "completed") {
    strengths.push("Học tập tốt: ĐTB 8.72/10, hoàn thành đề tài NCKH sinh viên và thành viên tích cực CLB Tin học ITC.");
  }
  if (ruleResults.criterionResults.volunteering.status === "completed" || ruleResults.criterionResults.volunteering.volunteerDaysTotal! >= 5) {
    strengths.push("Tình nguyện tốt: Đã tích lũy đủ 5/5 ngày tình nguyện (Mùa hè xanh, Hiến máu, Chủ nhật xanh).");
  }

  if (ruleResults.criterionResults.physical.status === "missing") {
    gaps.push("Thể lực tốt: Minh chứng Hội thao AGU (Evidence #10) chưa có thứ hạng huy chương hoặc danh hiệu Sinh viên khỏe.");
  }
  if (ruleResults.criterionResults.integration.status === "potentially_completed") {
    gaps.push("Hội nhập tốt: Hoạt động giao lưu quốc tế Mekong - ASEAN đang ở mức chờ đối chiếu danh sách chính thức.");
  }

  const priorities = ruleResults.actionPriorities.map((item) => ({
    level: item.level,
    title: item.title,
    criterion: item.criterion,
    reason: item.reason,
    actionSteps: item.steps,
    estimatedDays: item.level === "HIGH" ? "2-3 ngày" : item.level === "MEDIUM" ? "4-5 ngày" : "1 tuần",
  }));

  return {
    summary: `Hồ sơ SV5T của bạn đang có nền tảng rất vững chắc với ${ruleResults.criteriaPassedCount}/5 tiêu chuẩn đã hoàn thành. Điểm cốt lõi cần giải quyết ngay là hoàn thiện minh chứng tiêu chuẩn Thể lực tốt.`,
    strengths,
    gaps,
    priorities,
    motivationalQuote: "“Mỗi ngày nỗ lực một chút, danh hiệu Sinh viên 5 tốt là dấu mốc xứng đáng cho hành trình thanh xuân của bạn!”",
    isRealAI: false,
  };
}
