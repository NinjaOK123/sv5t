import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  User,
  GraduationCap,
  ShieldCheck,
  Mail,
  Phone,
  Building,
  Save,
  CheckCircle2,
  AlertCircle,
  FileCheck2,
  Calendar,
} from "lucide-react";

export const ProfileView: React.FC = () => {
  const { student, updateStudent, showToast } = useApp();

  const [form, setForm] = useState({
    fullName: student.fullName,
    studentId: student.studentId,
    faculty: student.faculty,
    academicYear: student.academicYear,
    classId: student.classId,
    email: student.email,
    phone: student.phone,
    academicAverage: student.academicAverage,
    trainingScore: student.trainingScore,
    isPhysicalExempt: student.isPhysicalExempt,
    exemptionReason: student.exemptionReason || "",
    hasDisciplinaryViolations: student.hasDisciplinaryViolations,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudent({
      fullName: form.fullName,
      studentId: form.studentId,
      faculty: form.faculty,
      academicYear: form.academicYear,
      classId: form.classId,
      email: form.email,
      phone: form.phone,
      academicAverage: Number(form.academicAverage),
      trainingScore: Number(form.trainingScore),
      isPhysicalExempt: form.isPhysicalExempt,
      exemptionReason: form.exemptionReason,
      hasDisciplinaryViolations: form.hasDisciplinaryViolations,
    });
  };

  return (
    <div id="profile-view" className="space-y-6 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center text-2xl font-black shadow-lg shadow-blue-500/20 shrink-0">
            {form.fullName.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {form.fullName}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              MSSV: <strong>{form.studentId}</strong> • Khoa: <strong>{form.faculty}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-4 py-2 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900/60 text-xs font-bold text-blue-700 dark:text-blue-300">
            Năm học xét duyệt: 2026–2028
          </div>
        </div>
      </div>

      {/* Main Profile Form */}
      <form onSubmit={handleSubmit} className="space-y-6 text-xs">
        {/* Personal & Academic Details */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <User className="w-4 h-4 text-blue-600" />
            <span>Thông tin cá nhân & Đơn vị</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Họ và tên sinh viên *
              </label>
              <input
                id="profile-fullname"
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Mã số sinh viên (MSSV) *
              </label>
              <input
                id="profile-studentid"
                type="text"
                required
                value={form.studentId}
                onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Khoa / Bộ môn trực thuộc *
              </label>
              <input
                id="profile-faculty"
                type="text"
                required
                value={form.faculty}
                onChange={(e) => setForm({ ...form, faculty: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Lớp sinh hoạt
              </label>
              <input
                type="text"
                value={form.classId}
                onChange={(e) => setForm({ ...form, classId: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Email sinh viên
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Số điện thoại liên hệ
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
          </div>
        </div>

        {/* Academic and Training Scores */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-blue-600" />
            <span>Kết quả Học tập & Rèn luyện (Thẩm định SV5T)</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-2">
              <label className="font-bold text-slate-900 dark:text-white block">
                Điểm trung bình chung học tập (Thang điểm 10) *
              </label>
              <input
                id="profile-gpa"
                type="number"
                step="0.01"
                min={0}
                max={10}
                required
                value={form.academicAverage}
                onChange={(e) => setForm({ ...form, academicAverage: Number(e.target.value) })}
                className="w-32 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-bold"
              />
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                Tiêu chuẩn SV5T yêu cầu ĐTB {">= 8.5/10.0"}. Hiện tại:{" "}
                <strong className={form.academicAverage >= 8.5 ? "text-emerald-600" : "text-rose-600"}>
                  {form.academicAverage >= 8.5 ? "ĐẠT CHUẨN" : "CHƯA ĐẠT"}
                </strong>
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-2">
              <label className="font-bold text-slate-900 dark:text-white block">
                Điểm rèn luyện cả năm (Thang điểm 100) *
              </label>
              <input
                id="profile-training-score"
                type="number"
                min={0}
                max={100}
                required
                value={form.trainingScore}
                onChange={(e) => setForm({ ...form, trainingScore: Number(e.target.value) })}
                className="w-32 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-bold"
              />
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                Tiêu chuẩn SV5T yêu cầu Điểm rèn luyện {">= 90 (Xuất sắc)"}. Hiện tại:{" "}
                <strong className={form.trainingScore >= 90 ? "text-emerald-600" : "text-rose-600"}>
                  {form.trainingScore >= 90 ? "ĐẠT XUẤT SẮC" : "CHƯA ĐẠT"}
                </strong>
              </span>
            </div>
          </div>
        </div>

        {/* Special Statuses & Discipline */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Kỷ luật & Diện miễn trừ đặc biệt</span>
          </h3>

          <div className="space-y-3">
            <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.hasDisciplinaryViolations}
                onChange={(e) => setForm({ ...form, hasDisciplinaryViolations: e.target.checked })}
                className="mt-1 rounded text-rose-600 focus:ring-rose-500"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">
                  Có vi phạm quy chế hoặc kỷ luật từ mức khiển trách trở lên
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Nếu có vi phạm kỷ luật, sinh viên sẽ không đủ điều kiện xét danh hiệu Sinh viên 5 tốt.
                </span>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isPhysicalExempt}
                onChange={(e) => setForm({ ...form, isPhysicalExempt: e.target.checked })}
                className="mt-1 rounded text-purple-600 focus:ring-purple-500"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">
                  Sinh viên diện miễn giảm Giáo dục thể chất (Bệnh án y tế / Khuyết tật)
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Được tự động miễn tiêu chuẩn Thể lực tốt theo quy chế của Hội Sinh viên.
                </span>
              </div>
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-2">
          <button
            id="save-profile-btn"
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Lưu Thông tin Hồ sơ</span>
          </button>
        </div>
      </form>
    </div>
  );
};
