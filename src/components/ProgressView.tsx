import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { StatusBadge } from "./StatusBadge";
import { CriterionKey } from "../types";
import {
  ShieldCheck,
  GraduationCap,
  Activity,
  HeartHandshake,
  Globe,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  FileCheck2,
  Plus,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

export const ProgressView: React.FC = () => {
  const { student, updateStudent, ruleResults, evidences, setCurrentTab, setSelectedEvidenceForAnalysis } = useApp();
  const [selectedKey, setSelectedKey] = useState<CriterionKey>("ethics");

  const criteriaKeys: CriterionKey[] = ["ethics", "academics", "physical", "volunteering", "integration"];

  const getCriterionInfo = (key: CriterionKey) => {
    switch (key) {
      case "ethics":
        return {
          name: "Đạo đức tốt",
          icon: ShieldCheck,
          color: "emerald",
          desc: "Đánh giá điểm rèn luyện, ý thức kỷ luật và phẩm chất chính trị, đạo đức.",
        };
      case "academics":
        return {
          name: "Học tập tốt",
          icon: GraduationCap,
          color: "blue",
          desc: "Đánh giá điểm trung bình học tập ĐTB và hoạt động nghiên cứu khoa học, học thuật.",
        };
      case "physical":
        return {
          name: "Thể lực tốt",
          icon: Activity,
          color: "amber",
          desc: "Đạt chuẩn Sinh viên khỏe hoặc giải thể thao từ cấp Trường trở lên (Logic HOẶC).",
        };
      case "volunteering":
        return {
          name: "Tình nguyện tốt",
          icon: HeartHandshake,
          color: "rose",
          desc: "Tích lũy tối thiểu 5 ngày hoạt động tình nguyện vì cộng đồng trong năm học.",
        };
      case "integration":
        return {
          name: "Hội nhập tốt",
          icon: Globe,
          color: "purple",
          desc: "Bắt buộc đạt cả 3 nhánh: Tiếng Anh B1 + 2 Kỹ năng xã hội + 1 Hoạt động hội nhập.",
        };
    }
  };

  const activeRes = ruleResults.criterionResults[selectedKey];
  const activeInfo = getCriterionInfo(selectedKey);
  const activeEvidences = evidences.filter((e) => e.targetCriterion === selectedKey);

  return (
    <div id="progress-view" className="space-y-6 animate-fade-in pb-12">
      {/* Top Criteria Selection Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
        {criteriaKeys.map((key) => {
          const res = ruleResults.criterionResults[key];
          const info = getCriterionInfo(key);
          const Icon = info.icon;
          const isSelected = selectedKey === key;

          return (
            <button
              key={key}
              id={`progress-tab-${key}`}
              onClick={() => setSelectedKey(key)}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl border text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-blue-600 dark:border-blue-500 shadow-md ring-2 ring-blue-500/20"
                  : "bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700/60 hover:bg-white dark:hover:bg-slate-800"
              }`}
            >
              <div
                className={`p-1.5 rounded-lg ${
                  isSelected
                    ? "bg-blue-600 text-white"
                    : "bg-slate-200/80 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="leading-tight">{res.name}</div>
                <div className="text-[10px] font-normal text-slate-500 dark:text-slate-400">
                  {res.scorePercentage}% • {res.status === "completed" ? "Đã đạt" : "Chưa hoàn tất"}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Criterion Detail Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Rules & Interactive Toggles (2 Cols on lg) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Criterion Overview Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                  <activeInfo.icon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {activeRes.vietnameseName}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{activeInfo.desc}</p>
                </div>
              </div>
              <StatusBadge status={activeRes.status} size="lg" />
            </div>

            {/* Progress Gauge */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-600 dark:text-slate-300">Tiến độ tiêu chuẩn:</span>
                <span className="text-blue-600 dark:text-blue-400 font-bold">
                  {activeRes.scorePercentage}% Hoàn thành
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    activeRes.status === "completed"
                      ? "bg-emerald-500"
                      : activeRes.status === "potentially_completed"
                      ? "bg-amber-500"
                      : "bg-rose-500"
                  }`}
                  style={{ width: `${activeRes.scorePercentage}%` }}
                />
              </div>
            </div>

            {/* Live Explanation Banner */}
            <div
              className={`p-3.5 rounded-2xl text-xs leading-relaxed border ${
                activeRes.status === "completed"
                  ? "bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60"
                  : "bg-amber-50/70 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/60"
              }`}
            >
              <strong>Giải thích từ Rule Engine:</strong> {activeRes.explanation}
            </div>
          </div>

          {/* Interactive Checklist & Criteria Switches */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center justify-between">
              <span>Điều kiện & Tiêu chí chi tiết</span>
              <span className="text-[11px] font-normal text-slate-400">
                (Thay đổi sẽ tự động tính lại ngay lập tức)
              </span>
            </h3>

            {/* ETHICS SUB-CRITERIA */}
            {selectedKey === "ethics" && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-3">
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">
                    1. Điều kiện bắt buộc cốt lõi
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                      <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1">
                        Điểm rèn luyện cả năm (/100)
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          id="ethics-training-score-input"
                          type="number"
                          min={0}
                          max={100}
                          value={student.trainingScore}
                          onChange={(e) => updateStudent({ trainingScore: Number(e.target.value) })}
                          className="w-20 px-2 py-1 text-sm font-bold border rounded-lg dark:bg-slate-800 dark:border-slate-700"
                        />
                        <span className="text-xs font-semibold text-slate-500">
                          {student.trainingScore >= 90 ? "🟢 Đạt Xuất sắc" : "🔴 Cần >= 90"}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                      <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1">
                        Vi phạm kỷ luật & pháp luật
                      </label>
                      <button
                        id="ethics-violation-toggle"
                        onClick={() =>
                          updateStudent({
                            hasDisciplinaryViolations: !student.hasDisciplinaryViolations,
                          })
                        }
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors ${
                          !student.hasDisciplinaryViolations
                            ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border-emerald-300"
                            : "bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border-rose-300"
                        }`}
                      >
                        {student.hasDisciplinaryViolations ? "✕ Có vi phạm" : "✓ Không vi phạm"}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      2. Tiêu chí phụ bắt buộc (Cần thỏa mãn ít nhất 01 tiêu chí)
                    </span>
                    <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
                      Đã chọn: {Object.values(student.ethicsSubCriteria).filter(Boolean).length}/1
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    {[
                      { key: "advancedYouthUncleHo", label: "Đạt danh hiệu 'Thanh niên tiên tiến làm theo lời Bác' từ cấp Trường trở lên" },
                      { key: "partyMemberExcellent", label: "Là Đảng viên hoàn thành xuất sắc nhiệm vụ trong năm học" },
                      { key: "courageousAction", label: "Hành động dũng cảm cứu người, giúp đỡ cộng đồng, gương người tốt việc tốt" },
                      { key: "marxistIdeologyPresentation", label: "Báo cáo chuyên đề/bài viết về tư tưởng Hồ Chí Minh hoặc Mác - Lênin" },
                      { key: "civicEthicsParticipation", label: "Tham gia tích cực và có giấy khen phong trào giáo dục đạo đức, lối sống" },
                    ].map((item) => {
                      const isChecked = (student.ethicsSubCriteria as any)[item.key];
                      return (
                        <label
                          key={item.key}
                          className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/60"
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) =>
                              updateStudent({
                                ethicsSubCriteria: {
                                  ...student.ethicsSubCriteria,
                                  [item.key]: e.target.checked,
                                },
                              })
                            }
                            className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-slate-700 dark:text-slate-300">{item.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ACADEMICS SUB-CRITERIA */}
            {selectedKey === "academics" && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-3">
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">
                    1. Điểm trung bình chung học tập (ĐTB)
                  </span>

                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1">
                        Điểm trung bình (Thang điểm 10)
                      </label>
                      <input
                        id="academics-gpa-input"
                        type="number"
                        step="0.01"
                        min={0}
                        max={10}
                        value={student.academicAverage}
                        onChange={(e) => updateStudent({ academicAverage: Number(e.target.value) })}
                        className="w-28 px-2 py-1 text-sm font-bold border rounded-lg dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold block">
                        {student.academicAverage >= 8.5 ? "🟢 Đạt chuẩn (>= 8.5)" : "🔴 Cần >= 8.5"}
                      </span>
                      <span className="text-[11px] text-slate-400">Không quy đổi từ thang điểm 4</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      2. Tiêu chí học thuật phụ (Bắt buộc thỏa mãn ít nhất 02 tiêu chí)
                    </span>
                    <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
                      Đã chọn: {Object.values(student.academicsSubCriteria).filter(Boolean).length}/2
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    {[
                      { key: "academicClubActive", label: "Sinh hoạt thường xuyên tại ít nhất 01 câu lạc bộ học thuật (CLB Tin học ITC)" },
                      { key: "facultyResearchProject", label: "Tham gia đề tài Nghiên cứu khoa học sinh viên từ cấp Khoa trở lên (Loại Tốt)" },
                      { key: "isResearchLeadOrMember", label: "Là chủ nhiệm hoặc thành viên chính thức đề tài NCKH sinh viên" },
                      { key: "journalArticlePublished", label: "Có bài báo khoa học đăng kỷ yếu hội thảo hoặc tạp chí chuyên ngành" },
                      { key: "conferencePresentation", label: "Báo cáo tại Hội nghị khoa học sinh viên cấp Trường trở lên" },
                      { key: "innovationPatentCreative", label: "Sản phẩm sáng tạo khởi nghiệp, phát minh hoặc giải pháp đổi mới sáng tạo" },
                      { key: "academicContestAward", label: "Đạt giải thưởng trong các cuộc thi học thuật chuyên ngành cấp Trường trở lên" },
                      { key: "olympicContestAward", label: "Đạt giải trong các kỳ thi Olympic môn học sinh viên" },
                    ].map((item) => {
                      const isChecked = (student.academicsSubCriteria as any)[item.key];
                      return (
                        <label
                          key={item.key}
                          className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/60"
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) =>
                              updateStudent({
                                academicsSubCriteria: {
                                  ...student.academicsSubCriteria,
                                  [item.key]: e.target.checked,
                                },
                              })
                            }
                            className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-slate-700 dark:text-slate-300">{item.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* PHYSICAL FITNESS (OR LOGIC) */}
            {selectedKey === "physical" && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                  💡 <strong>Quy tắc Logic HOẶC:</strong> Bạn chỉ cần thỏa mãn <strong>ÍT NHẤT 1 TRONG 3 PHƯƠNG ÁN</strong> dưới đây để hoàn thành tiêu chuẩn Thể lực tốt.
                </div>

                <div className="space-y-2.5 text-xs">
                  <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={student.physicalPaths.healthyStudentAward}
                      onChange={(e) =>
                        updateStudent({
                          physicalPaths: {
                            ...student.physicalPaths,
                            healthyStudentAward: e.target.checked,
                          },
                        })
                      }
                      className="mt-1 rounded text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">
                        Phương án 1: Danh hiệu "Sinh viên khỏe" / "Thanh niên khỏe"
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        Đạt chuẩn kiểm tra thể lực theo tiêu chuẩn do Trường Đại học An Giang tổ chức.
                      </span>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={student.physicalPaths.sportsMedalUniversityOrHigher}
                      onChange={(e) =>
                        updateStudent({
                          physicalPaths: {
                            ...student.physicalPaths,
                            sportsMedalUniversityOrHigher: e.target.checked,
                          },
                        })
                      }
                      className="mt-1 rounded text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">
                        Phương án 2: Đạt Giải thưởng / Huy chương thể thao cấp Trường trở lên
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        Đạt giải Nhất/Nhì/Ba hoặc Huy chương tại Hội thao Sinh viên AGU hoặc các giải đấu tương đương.
                      </span>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={student.physicalPaths.universitySportsTeamMember}
                      onChange={(e) =>
                        updateStudent({
                          physicalPaths: {
                            ...student.physicalPaths,
                            universitySportsTeamMember: e.target.checked,
                          },
                        })
                      }
                      className="mt-1 rounded text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">
                        Phương án 3: Thành viên đội tuyển thể thao cấp Trường
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        Là vận động viên chính thức trong đội tuyển thi đấu giải cấp Tỉnh/Toàn quốc.
                      </span>
                    </div>
                  </label>
                </div>

                {/* Exemption Case */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      Trường hợp đặc biệt: Diện miễn giảm y tế / khuyết tật
                    </span>
                    <button
                      id="physical-exemption-toggle"
                      onClick={() =>
                        updateStudent({
                          isPhysicalExempt: !student.isPhysicalExempt,
                          exemptionReason: !student.isPhysicalExempt ? "Hồ sơ y tế miễn giảm GDTC" : "",
                        })
                      }
                      className={`text-xs font-semibold px-2.5 py-1 rounded-lg border transition-colors ${
                        student.isPhysicalExempt
                          ? "bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border-purple-300"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 border-slate-300"
                      }`}
                    >
                      {student.isPhysicalExempt ? "Đã bật miễn giảm" : "Không áp dụng"}
                    </button>
                  </div>
                  {student.isPhysicalExempt && (
                    <p className="text-[11px] text-purple-700 dark:text-purple-300">
                      Tiêu chuẩn này sẽ được đánh dấu <strong>NOT APPLICABLE – EXEMPTION GRANTED</strong> theo đúng quy chế.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* VOLUNTEERING (ACCUMULATED DAYS) */}
            {selectedKey === "volunteering" && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      Tổng số ngày tình nguyện tích lũy:
                    </span>
                    <span className="text-sm font-black text-rose-600 dark:text-rose-400">
                      {activeRes.volunteerDaysTotal || 5} / 5 ngày
                    </span>
                  </div>

                  <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-rose-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, ((activeRes.volunteerDaysTotal || 5) / 5) * 100)}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Quy tắc: Tích lũy cộng dồn các đợt hoạt động tình nguyện hợp lệ trong năm học (Mùa hè xanh: 2 ngày, Hiến máu: 1 ngày, Chủ nhật xanh: 2 ngày).
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    Các hoạt động đã ghi nhận:
                  </span>
                  <button
                    id="open-volunteer-map-btn"
                    onClick={() => setCurrentTab("volunteer_map")}
                    className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                  >
                    <span>Xem bản đồ tình nguyện</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="space-y-2">
                  {activeEvidences.map((evi) => (
                    <div
                      key={evi.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    >
                      <div className="min-w-0 pr-2">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {evi.title}
                        </h4>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {evi.organization} • {evi.activityDate}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 shrink-0">
                        +{evi.volunteerDays || 1} ngày
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* INTEGRATION (3 BRANCHES) */}
            {selectedKey === "integration" && (
              <div className="space-y-4">
                {/* Branch A */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      Nhánh A: Ngoại ngữ (Bắt buộc)
                    </span>
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      {student.integrationCriteria.foreignLanguageB1OrHigher ? "✓ Đã đạt B1" : "Chưa đạt"}
                    </span>
                  </div>
                  <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={student.integrationCriteria.foreignLanguageB1OrHigher}
                      onChange={(e) =>
                        updateStudent({
                          integrationCriteria: {
                            ...student.integrationCriteria,
                            foreignLanguageB1OrHigher: e.target.checked,
                          },
                        })
                      }
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span>Đạt chứng chỉ Tiếng Anh trình độ B1 VSTEP hoặc tương đương trở lên</span>
                  </label>
                </div>

                {/* Branch B */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      Nhánh B: Kỹ năng xã hội (Cần {">= "} 2 tiêu chí)
                    </span>
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                      {[
                        student.integrationCriteria.socialSkillsCourseCompleted,
                        student.integrationCriteria.socialSkillsContestWon,
                        student.integrationCriteria.skillsTrainerOrPresenter,
                        student.integrationCriteria.skillsClubActive,
                      ].filter(Boolean).length} / 2
                    </span>
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={student.integrationCriteria.socialSkillsCourseCompleted}
                        onChange={(e) =>
                          updateStudent({
                            integrationCriteria: {
                              ...student.integrationCriteria,
                              socialSkillsCourseCompleted: e.target.checked,
                            },
                          })
                        }
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                      <span>Hoàn thành khóa tập huấn kỹ năng giao tiếp & thuyết trình (24 tiết)</span>
                    </label>

                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={student.integrationCriteria.skillsClubActive}
                        onChange={(e) =>
                          updateStudent({
                            integrationCriteria: {
                              ...student.integrationCriteria,
                              skillsClubActive: e.target.checked,
                            },
                          })
                        }
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                      <span>Tham gia chương trình huấn luyện Kỹ năng làm việc nhóm & Teamwork</span>
                    </label>
                  </div>
                </div>

                {/* Branch C */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      Nhánh C: Hoạt động hội nhập / Quốc tế (Cần {">= "} 1 tiêu chí)
                    </span>
                    <span className="text-xs font-bold text-purple-600 dark:text-purple-400">
                      {[
                        student.integrationCriteria.universityIntegrationActivity,
                        student.integrationCriteria.internationalExchange,
                        student.integrationCriteria.integrationContestWon,
                      ].filter(Boolean).length} / 1
                    </span>
                  </div>
                  <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={student.integrationCriteria.internationalExchange}
                      onChange={(e) =>
                        updateStudent({
                          integrationCriteria: {
                            ...student.integrationCriteria,
                            internationalExchange: e.target.checked,
                          },
                        })
                      }
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span>Tham gia chương trình Giao lưu Văn hóa Sinh viên Quốc tế Mekong - ASEAN</span>
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Attached Evidence & Next Action Guide */}
        <div className="space-y-6">
          {/* Attached Evidence Box */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-blue-500" />
                <span>Minh chứng gắn kèm ({activeEvidences.length})</span>
              </h3>
              <button
                id="add-evidence-shortcut-btn"
                onClick={() => setCurrentTab("evidence")}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-0.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Thêm</span>
              </button>
            </div>

            {activeEvidences.length === 0 ? (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-700 text-center text-xs text-slate-500 space-y-2">
                <p>Chưa có minh chứng nào cho tiêu chuẩn này.</p>
                <button
                  onClick={() => setCurrentTab("evidence")}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold text-xs"
                >
                  Tải lên minh chứng
                </button>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
                {activeEvidences.map((evi) => (
                  <div
                    key={evi.id}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-1.5 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                        {evi.title}
                      </h4>
                      <StatusBadge status={evi.status} size="sm" showLabel={false} />
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {evi.organization}
                    </p>
                    <div className="flex items-center justify-between text-[10px] pt-1.5 border-t border-slate-200/60 dark:border-slate-700/60">
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        AI Tin cậy: {evi.aiConfidence}%
                      </span>
                      <button
                        onClick={() => {
                          setSelectedEvidenceForAnalysis(evi);
                          setCurrentTab("ai_analyzer");
                        }}
                        className="text-blue-600 dark:text-blue-400 font-bold hover:underline"
                      >
                        Soi AI →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Recommendations Box */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800/80 dark:to-blue-950/40 border border-blue-200/80 dark:border-blue-900/60 shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Khuyến nghị hành động tiếp theo
            </h3>
            <div className="space-y-2">
              {activeRes.nextActions.map((act, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 p-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-blue-200/60 dark:border-blue-900/60 text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  <span className="font-bold text-blue-600 dark:text-blue-400 shrink-0">
                    {i + 1}.
                  </span>
                  <span>{act}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
