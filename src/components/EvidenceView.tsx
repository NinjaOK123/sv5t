import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { EvidenceItem, CriterionKey, EvaluationStatus } from "../types";
import { StatusBadge } from "./StatusBadge";
import {
  Search,
  Filter,
  Plus,
  Bot,
  Edit2,
  Trash2,
  Calendar,
  Building2,
  FileText,
  FileCheck2,
  UploadCloud,
  X,
  Sparkles,
  LayoutGrid,
  List,
  AlertTriangle,
} from "lucide-react";

export const EvidenceView: React.FC = () => {
  const {
    evidences,
    addEvidence,
    updateEvidence,
    deleteEvidence,
    setCurrentTab,
    setSelectedEvidenceForAnalysis,
    showToast,
  } = useApp();

  // Filters state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCriterion, setSelectedCriterion] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEvidence, setEditingEvidence] = useState<EvidenceItem | null>(null);

  // Form state for Adding
  const [newForm, setNewForm] = useState({
    title: "",
    documentNumber: "",
    targetCriterion: "volunteering" as CriterionKey,
    targetRequirement: "Tham gia hoạt động tình nguyện vì cộng đồng",
    activityDate: "2026-05-15",
    organization: "Đoàn trường - Hội Sinh viên ĐH An Giang",
    volunteerDays: 1,
    status: "completed" as EvaluationStatus,
    notes: "",
    fileName: "minh_chung_hoat_dong.pdf",
    fileSize: "1.4 MB",
  });

  // Filtered evidence list
  const filteredEvidences = evidences.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.documentNumber && item.documentNumber.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCriterion = selectedCriterion === "all" || item.targetCriterion === selectedCriterion;
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus;

    return matchesSearch && matchesCriterion && matchesStatus;
  });

  const handleCreateEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.title.trim()) {
      showToast("error", "Lỗi nhập liệu", "Vui lòng nhập tên minh chứng.");
      return;
    }

    addEvidence({
      title: newForm.title,
      documentNumber: newForm.documentNumber || "QĐ/AGU-" + Math.floor(100 + Math.random() * 900),
      targetCriterion: newForm.targetCriterion,
      targetRequirement: newForm.targetRequirement,
      activityDate: newForm.activityDate,
      organization: newForm.organization,
      volunteerDays: newForm.targetCriterion === "volunteering" ? Number(newForm.volunteerDays) : undefined,
      status: newForm.status,
      aiConfidence: 95,
      aiFeedback: "Đã xác thực và ghi nhận thông tin minh chứng vào hệ thống.",
      notes: newForm.notes,
      fileName: newForm.fileName,
      fileSize: newForm.fileSize,
      fileType: "application/pdf",
    });

    setShowAddModal(false);
    setNewForm({
      title: "",
      documentNumber: "",
      targetCriterion: "volunteering",
      targetRequirement: "Tham gia hoạt động tình nguyện vì cộng đồng",
      activityDate: "2026-05-15",
      organization: "Đoàn trường - Hội Sinh viên ĐH An Giang",
      volunteerDays: 1,
      status: "completed",
      notes: "",
      fileName: "minh_chung_hoat_dong.pdf",
      fileSize: "1.4 MB",
    });
  };

  const handleUpdateEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvidence) return;

    updateEvidence(editingEvidence.id, {
      title: editingEvidence.title,
      documentNumber: editingEvidence.documentNumber,
      targetCriterion: editingEvidence.targetCriterion,
      targetRequirement: editingEvidence.targetRequirement,
      activityDate: editingEvidence.activityDate,
      organization: editingEvidence.organization,
      volunteerDays: editingEvidence.volunteerDays,
      status: editingEvidence.status,
      notes: editingEvidence.notes,
      aiFeedback: editingEvidence.aiFeedback,
      aiConfidence: editingEvidence.aiConfidence,
    });

    setEditingEvidence(null);
  };

  return (
    <div id="evidence-view" className="space-y-6 animate-fade-in pb-12">
      {/* Header & Quick Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Kho Minh chứng SV5T
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Quản lý, phân loại và theo dõi độ tin cậy AI của {evidences.length} văn bản minh chứng
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="open-add-evidence-modal-btn"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/20 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm Minh chứng mới</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="evidence-search-input"
              type="text"
              placeholder="Tìm theo tên hoạt động, cơ quan ban hành, số quyết định..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Criterion Filter */}
          <select
            id="filter-criterion-select"
            value={selectedCriterion}
            onChange={(e) => setSelectedCriterion(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium"
          >
            <option value="all">Tất cả 5 Tiêu chuẩn</option>
            <option value="ethics">Đạo đức tốt</option>
            <option value="academics">Học tập tốt</option>
            <option value="physical">Thể lực tốt</option>
            <option value="volunteering">Tình nguyện tốt</option>
            <option value="integration">Hội nhập tốt</option>
          </select>

          {/* Status Filter */}
          <select
            id="filter-status-select"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="completed">Đã hoàn thành</option>
            <option value="potentially_completed">Có tiềm năng đạt</option>
            <option value="pending_verification">Chờ xác minh</option>
            <option value="missing">Chưa đạt</option>
          </select>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 border border-slate-200 dark:border-slate-700 rounded-xl p-1 bg-slate-50 dark:bg-slate-800 self-end md:self-auto">
            <button
              id="view-mode-grid"
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === "grid"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs"
                  : "text-slate-400 hover:text-slate-600"
              }`}
              title="Xem dạng thẻ"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              id="view-mode-list"
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === "list"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs"
                  : "text-slate-400 hover:text-slate-600"
              }`}
              title="Xem dạng danh sách"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Result Counter */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-1">
          <span>
            Hiển thị <strong>{filteredEvidences.length}</strong> / {evidences.length} minh chứng
          </span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              Xóa tìm kiếm
            </button>
          )}
        </div>
      </div>

      {/* Evidence Cards Display */}
      {filteredEvidences.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <FileText className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Không tìm thấy minh chứng phù hợp
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Hãy thử thay đổi từ khóa tìm kiếm hoặc bộ lọc trạng thái.
          </p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEvidences.map((item) => (
            <div
              key={item.id}
              id={`evidence-card-${item.id}`}
              className="flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 group"
            >
              <div className="space-y-3">
                {/* Header Tag and Status */}
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60">
                    {item.targetCriterion === "ethics"
                      ? "Đạo đức tốt"
                      : item.targetCriterion === "academics"
                      ? "Học tập tốt"
                      : item.targetCriterion === "physical"
                      ? "Thể lực tốt"
                      : item.targetCriterion === "volunteering"
                      ? "Tình nguyện tốt"
                      : "Hội nhập tốt"}
                  </span>
                  <StatusBadge status={item.status} size="sm" />
                </div>

                {/* Title & Document details */}
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                    {item.targetRequirement}
                  </p>
                </div>

                {/* Metadata List */}
                <div className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-1.5 truncate">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{item.organization}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{item.activityDate}</span>
                    </div>
                    {item.volunteerDays && (
                      <span className="font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-1.5 py-0.5 rounded text-[10px]">
                        +{item.volunteerDays} ngày tình nguyện
                      </span>
                    )}
                  </div>
                </div>

                {/* AI Analysis Feedback Pill */}
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-[11px] space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>AI Confidence: {item.aiConfidence}%</span>
                    </span>
                    <span className="text-[10px] text-slate-400">Trích xuất tự động</span>
                  </div>
                  {item.aiFeedback && (
                    <p className="text-slate-600 dark:text-slate-300 line-clamp-2 italic">
                      "{item.aiFeedback}"
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  id={`ai-analyze-trigger-${item.id}`}
                  onClick={() => {
                    setSelectedEvidenceForAnalysis(item);
                    setCurrentTab("ai_analyzer");
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-purple-600 dark:text-purple-400 hover:text-purple-700 transition-colors"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>AI Soi chi tiết</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    id={`edit-evidence-${item.id}-btn`}
                    onClick={() => setEditingEvidence(item)}
                    className="p-1.5 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    title="Chỉnh sửa thông tin minh chứng"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    id={`delete-evidence-${item.id}-btn`}
                    onClick={() => deleteEvidence(item.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    title="Xóa minh chứng này"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 uppercase text-[10px] font-bold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="p-3.5">Tên minh chứng</th>
                <th className="p-3.5">Tiêu chuẩn SV5T</th>
                <th className="p-3.5">Cơ quan ban hành</th>
                <th className="p-3.5">Ngày hoạt động</th>
                <th className="p-3.5">Trạng thái</th>
                <th className="p-3.5">Độ tin cậy AI</th>
                <th className="p-3.5 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredEvidences.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="p-3.5 font-bold text-slate-900 dark:text-white max-w-xs truncate">
                    {item.title}
                  </td>
                  <td className="p-3.5">
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      {item.targetCriterion}
                    </span>
                  </td>
                  <td className="p-3.5 truncate max-w-xs">{item.organization}</td>
                  <td className="p-3.5 whitespace-nowrap">{item.activityDate}</td>
                  <td className="p-3.5">
                    <StatusBadge status={item.status} size="sm" />
                  </td>
                  <td className="p-3.5 font-bold text-emerald-600">{item.aiConfidence}%</td>
                  <td className="p-3.5 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => {
                          setSelectedEvidenceForAnalysis(item);
                          setCurrentTab("ai_analyzer");
                        }}
                        className="text-purple-600 dark:text-purple-400 font-bold hover:underline"
                      >
                        Soi AI
                      </button>
                      <button
                        onClick={() => setEditingEvidence(item)}
                        className="p-1 text-slate-400 hover:text-blue-600"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteEvidence(item.id)}
                        className="p-1 text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Evidence Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-lg p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 my-8 animate-scale-up">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-blue-600" />
                <span>Thêm Minh chứng SV5T Mới</span>
              </h3>
              <button
                id="close-add-evidence-modal"
                onClick={() => setShowAddModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEvidence} className="space-y-4 text-xs">
              {/* File Upload Simulation Dropzone */}
              <div className="p-4 rounded-2xl border-2 border-dashed border-blue-300 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20 text-center space-y-1.5 cursor-pointer">
                <UploadCloud className="w-8 h-8 text-blue-500 mx-auto" />
                <div className="font-semibold text-slate-700 dark:text-slate-300">
                  Kéo thả tài liệu minh chứng hoặc nhấn để chọn file
                </div>
                <div className="text-[10px] text-slate-400">
                  Hỗ trợ định dạng PDF, JPG, PNG, DOCX (Tối đa 15MB)
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Tên văn bản / Giấy chứng nhận *
                </label>
                <input
                  id="new-evidence-title"
                  type="text"
                  required
                  placeholder="Ví dụ: Giấy chứng nhận tham gia Tiếp sức mùa thi 2026"
                  value={newForm.title}
                  onChange={(e) => setNewForm({ ...newForm, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              {/* Criterion and Requirement */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Tiêu chuẩn SV5T hướng tới
                  </label>
                  <select
                    id="new-evidence-criterion"
                    value={newForm.targetCriterion}
                    onChange={(e) => setNewForm({ ...newForm, targetCriterion: e.target.value as CriterionKey })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  >
                    <option value="ethics">Đạo đức tốt</option>
                    <option value="academics">Học tập tốt</option>
                    <option value="physical">Thể lực tốt</option>
                    <option value="volunteering">Tình nguyện tốt</option>
                    <option value="integration">Hội nhập tốt</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Trạng thái thẩm định
                  </label>
                  <select
                    id="new-evidence-status"
                    value={newForm.status}
                    onChange={(e) => setNewForm({ ...newForm, status: e.target.value as EvaluationStatus })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  >
                    <option value="completed">Đã hoàn thành (Completed)</option>
                    <option value="potentially_completed">Có tiềm năng đạt (Potentially Completed)</option>
                    <option value="pending_verification">Chờ xác minh (Pending Verification)</option>
                    <option value="missing">Chưa đạt (Missing)</option>
                  </select>
                </div>
              </div>

              {/* Organization & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Cơ quan ban hành
                  </label>
                  <input
                    type="text"
                    value={newForm.organization}
                    onChange={(e) => setNewForm({ ...newForm, organization: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Ngày diễn ra hoạt động
                  </label>
                  <input
                    type="date"
                    value={newForm.activityDate}
                    onChange={(e) => setNewForm({ ...newForm, activityDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  />
                </div>
              </div>

              {/* If Volunteering: Volunteer Days Field */}
              {newForm.targetCriterion === "volunteering" && (
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Số ngày tình nguyện được ghi nhận (Cộng dồn)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={newForm.volunteerDays}
                    onChange={(e) => setNewForm({ ...newForm, volunteerDays: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  />
                </div>
              )}

              {/* Buttons */}
              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                >
                  Hủy bỏ
                </button>
                <button
                  id="submit-new-evidence-btn"
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md transition-colors"
                >
                  Lưu Minh chứng
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Evidence Modal */}
      {editingEvidence && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-lg p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 my-8 animate-scale-up">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Edit2 className="w-5 h-5 text-blue-600" />
                <span>Chỉnh sửa Minh chứng</span>
              </h3>
              <button
                id="close-edit-evidence-modal"
                onClick={() => setEditingEvidence(null)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Special Hint if editing Evidence #10 */}
            {editingEvidence.targetCriterion === "physical" && (
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200">
                💡 <strong>Mẹo kiểm thử SV5T:</strong> Bạn có thể đổi trạng thái của minh chứng này sang <strong>Đã hoàn thành (Completed)</strong> để kiểm tra Rule Engine tự động hoàn thành tiêu chuẩn <strong>Thể lực tốt</strong>!
              </div>
            )}

            <form onSubmit={handleUpdateEvidence} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Tên văn bản / Giấy chứng nhận
                </label>
                <input
                  id="edit-evidence-title"
                  type="text"
                  required
                  value={editingEvidence.title}
                  onChange={(e) => setEditingEvidence({ ...editingEvidence, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Trạng thái thẩm định
                  </label>
                  <select
                    id="edit-evidence-status"
                    value={editingEvidence.status}
                    onChange={(e) =>
                      setEditingEvidence({
                        ...editingEvidence,
                        status: e.target.value as EvaluationStatus,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                  >
                    <option value="completed">Đã hoàn thành (Completed)</option>
                    <option value="potentially_completed">Có tiềm năng đạt (Potentially Completed)</option>
                    <option value="pending_verification">Chờ xác minh (Pending Verification)</option>
                    <option value="missing">Chưa đạt (Missing)</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Độ tin cậy AI (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={editingEvidence.aiConfidence}
                    onChange={(e) =>
                      setEditingEvidence({ ...editingEvidence, aiConfidence: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Ghi chú hoặc Phản hồi từ AI
                </label>
                <textarea
                  rows={3}
                  value={editingEvidence.aiFeedback || ""}
                  onChange={(e) =>
                    setEditingEvidence({ ...editingEvidence, aiFeedback: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingEvidence(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                >
                  Hủy bỏ
                </button>
                <button
                  id="submit-edit-evidence-btn"
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md transition-colors"
                >
                  Cập nhật Thay đổi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
