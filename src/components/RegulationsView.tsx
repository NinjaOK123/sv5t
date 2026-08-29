import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { REGULATIONS_CRITERIA_DATA } from "../data/defaultData";
import { StatusBadge } from "./StatusBadge";
import { CriterionKey } from "../types";
import {
  FileText,
  ShieldCheck,
  GraduationCap,
  Activity,
  HeartHandshake,
  Globe,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  BookOpen,
  Info,
  CheckCircle2,
} from "lucide-react";

export const RegulationsView: React.FC = () => {
  const { ruleResults } = useApp();
  const [expandedSection, setExpandedSection] = useState<string>("ethics");

  const getIcon = (key: string) => {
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
      default:
        return <FileText className="w-5 h-5 text-slate-500" />;
    }
  };

  const faqs = [
    {
      q: "Điểm trung bình học tập tính theo thang điểm 10 hay thang điểm 4?",
      a: "Theo quy chế xét Sinh viên 5 tốt của Trường Đại học An Giang giai đoạn 2026–2028, điểm trung bình chung học tập được tính theo thang điểm 10 (Yêu cầu ĐTB cả năm từ 8.5/10.0 trở lên) và không quy đổi từ thang điểm 4.",
    },
    {
      q: "Tiêu chuẩn Thể lực tốt có bắt buộc phải đạt cả 3 phương án không?",
      a: "KHÔNG. Tiêu chuẩn Thể lực tốt áp dụng logic HOẶC (OR Logic). Sinh viên chỉ cần thỏa mãn ÍT NHẤT 1 trong 3 phương án: (1) Đạt danh hiệu Sinh viên khỏe, (2) Đạt Huy chương/Giải thể thao từ cấp Trường trở lên, hoặc (3) Là Vận động viên đội tuyển thể thao cấp Trường.",
    },
    {
      q: "Sinh viên diện khuyết tật hoặc có hồ sơ bệnh án miễn giảm GDTC được tính thế nào?",
      a: "Sinh viên có chứng nhận y tế được miễn giảm học phần Giáo dục thể chất sẽ được tự động miễn tiêu chuẩn Thể lực tốt (NOT APPLICABLE – EXEMPTION GRANTED) và vẫn được xét công nhận danh hiệu Sinh viên 5 tốt.",
    },
    {
      q: "Tiêu chuẩn Hội nhập tốt cần mấy chứng chỉ?",
      a: "Tiêu chuẩn Hội nhập tốt yêu cầu đủ cả 3 nhánh: (A) Chứng chỉ Tiếng Anh B1 VSTEP hoặc tương đương, (B) Ít nhất 02 chứng nhận kỹ năng xã hội, và (C) Ít nhất 01 hoạt động hội nhập/giao lưu quốc tế.",
    },
    {
      q: "5 ngày tình nguyện được tính như thế nào?",
      a: "Tích lũy cộng dồn các hoạt động tình nguyện hợp lệ trong năm học: Mùa hè xanh (2 ngày), Hiến máu nhân đạo (1 ngày/lần), Ngày Chủ nhật xanh (2 ngày), Tiếp sức mùa thi (2 ngày)... Đạt tổng từ 5 ngày trở lên là hoàn thành tiêu chuẩn.",
    },
  ];

  return (
    <div id="regulations-view" className="space-y-6 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              Quy chế & Bộ Tiêu chuẩn Sinh viên 5 tốt AGU
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Khung tiêu chuẩn đánh giá chính thức giai đoạn 2026–2028 (Trường Đại học An Giang)
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          Danh hiệu <strong>"Sinh viên 5 tốt"</strong> là danh hiệu cao quý của Hội Sinh viên Việt Nam, ghi nhận quá trình rèn luyện toàn diện của sinh viên trên 5 phương diện: <em>Đạo đức tốt, Học tập tốt, Thể lực tốt, Tình nguyện tốt, Hội nhập tốt</em>.
        </div>
      </div>

      {/* 5 Criteria Regulation Accordions */}
      <div className="space-y-4">
        {REGULATIONS_CRITERIA_DATA.map((criterion) => {
          const isExpanded = expandedSection === criterion.key;
          const userResult = ruleResults.criterionResults[criterion.key as CriterionKey];

          return (
            <div
              key={criterion.key}
              id={`regulation-card-${criterion.key}`}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden transition-all"
            >
              {/* Accordion Header */}
              <button
                onClick={() => setExpandedSection(isExpanded ? "" : criterion.key)}
                className="w-full p-5 flex items-center justify-between gap-3 text-left hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
                    {getIcon(criterion.key)}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                      {criterion.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {criterion.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {userResult && <StatusBadge status={userResult.status} size="sm" />}
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
              </button>

              {/* Accordion Body */}
              {isExpanded && (
                <div className="p-6 pt-0 border-t border-slate-100 dark:border-slate-800 space-y-4 text-xs">
                  {/* Mandatory Conditions Breakdown */}
                  <div className="space-y-2 mt-4">
                    <span className="font-bold text-slate-900 dark:text-white block uppercase tracking-wider text-[11px]">
                      Điều kiện bắt buộc cốt lõi:
                    </span>
                    <div className="space-y-1.5">
                      {criterion.mandatoryConditions.map((cond, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            <span>{cond.text}</span>
                            <span className="ml-2 font-mono text-[10px] text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-1.5 py-0.5 rounded">
                              Rule: {cond.rule}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Optional Sub-criteria */}
                  <div className="space-y-2">
                    <span className="font-bold text-slate-900 dark:text-white block uppercase tracking-wider text-[11px]">
                      Các tiêu chí phụ / phương án lựa chọn:
                    </span>
                    <div className="space-y-1.5">
                      {criterion.optionalSubCriteria.map((sub, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60"
                        >
                          <span className="font-bold text-blue-600 dark:text-blue-400 shrink-0">{i + 1}.</span>
                          <span className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {sub}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Accepted Evidence Types */}
                  <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/80 dark:border-blue-900/40 space-y-1.5">
                    <span className="font-bold text-blue-900 dark:text-blue-300 block text-[11px] uppercase tracking-wider">
                      Minh chứng yêu cầu:
                    </span>
                    <p className="text-slate-700 dark:text-slate-300 text-[11px] leading-relaxed">
                      {criterion.evidenceRequired}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* FAQs Section */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm uppercase tracking-wider">
          <HelpCircle className="w-5 h-5 text-blue-600" />
          <span>Giải đáp Thắc mắc Thường gặp (FAQ)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((f, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-2"
            >
              <h4 className="font-bold text-xs text-slate-900 dark:text-white leading-snug">
                {f.q}
              </h4>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
