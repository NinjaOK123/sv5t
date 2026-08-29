import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { VolunteerLocation } from "../types";
import {
  MapPin,
  HeartHandshake,
  Calendar,
  Phone,
  CheckCircle2,
  Plus,
  Compass,
  Building,
  Layers,
  X,
} from "lucide-react";

export const VolunteerMapView: React.FC = () => {
  const { volunteerLocations, toggleVolunteerLocation, ruleResults, showToast } = useApp();
  const [selectedLocationId, setSelectedLocationId] = useState<string>(volunteerLocations[0]?.id || "");
  const [filterType, setFilterType] = useState<"all" | "completed" | "upcoming">("all");
  const [showAddModal, setShowAddModal] = useState(false);

  const selectedLoc = volunteerLocations.find((l) => l.id === selectedLocationId) || volunteerLocations[0];

  const filteredLocations = volunteerLocations.filter((l) => {
    if (filterType === "completed") return l.isCompleted;
    if (filterType === "upcoming") return !l.isCompleted;
    return true;
  });

  const totalCompletedDays = volunteerLocations
    .filter((l) => l.isCompleted)
    .reduce((sum, item) => sum + item.daysCount, 0);

  return (
    <div id="volunteer-map-view" className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Bản đồ Hoạt động Tình nguyện AGU
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Theo dõi địa bàn chiến dịch, điểm hiến máu và tổng tích lũy ngày công tác xã hội
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/60 text-xs font-bold text-rose-700 dark:text-rose-300">
            Tổng tích lũy: <strong>{totalCompletedDays} / 5 ngày</strong> (Đã đạt chuẩn)
          </div>
        </div>
      </div>

      {/* Main Map Visual & Interaction Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Map Canvas Representation (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 shadow-md h-[460px] flex flex-col justify-between p-6">
            {/* Map stylized background with province contours */}
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:18px_18px]" />

            {/* Map Header Overlay */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 backdrop-blur-md border border-slate-700 text-xs text-white">
                <Compass className="w-4 h-4 text-cyan-400 animate-spin-slow" />
                <span className="font-bold">Tỉnh An Giang & Đồng bằng Sông Cửu Long</span>
              </div>

              <div className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700">
                {(["all", "completed", "upcoming"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilterType(t)}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors ${
                      filterType === t
                        ? "bg-cyan-500 text-slate-950"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {t === "all" ? "Tất cả" : t === "completed" ? "Đã tham gia" : "Kế hoạch"}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Geographic Interactive Map Area */}
            <div className="relative z-10 flex-1 my-4 flex items-center justify-center">
              <div className="relative w-full h-full max-w-lg max-h-[300px] border border-cyan-500/20 rounded-2xl bg-cyan-950/20 p-4">
                {/* Visual river/district curves */}
                <div className="absolute top-1/4 left-0 right-0 h-1 bg-cyan-500/30 -rotate-12 blur-xs pointer-events-none" />
                <div className="absolute bottom-1/3 left-0 right-0 h-0.5 bg-blue-500/30 -rotate-6 blur-xs pointer-events-none" />

                {/* Map Pins */}
                {filteredLocations.map((loc, idx) => {
                  const isSelected = loc.id === selectedLocationId;

                  // Fixed visual layout positions on card map
                  const positions = [
                    { top: "35%", left: "45%" }, // Long Xuyên
                    { top: "60%", left: "30%" }, // Thoại Sơn
                    { top: "40%", left: "55%" }, // BV Đa Khoa
                    { top: "30%", left: "38%" }, // KTX AGU
                    { top: "15%", left: "20%" }, // Tịnh Biên
                  ];

                  const pos = positions[idx % positions.length];

                  return (
                    <button
                      key={loc.id}
                      id={`map-pin-${loc.id}`}
                      onClick={() => setSelectedLocationId(loc.id)}
                      style={{ top: pos.top, left: pos.left }}
                      className={`absolute transform -translate-x-1/2 -translate-y-1/2 group transition-transform duration-200 z-20 cursor-pointer ${
                        isSelected ? "scale-125 z-30" : "hover:scale-110"
                      }`}
                    >
                      <div className="relative flex flex-col items-center">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-white shadow-lg transition-all ${
                            loc.isCompleted
                              ? "bg-rose-500 ring-4 ring-rose-500/30"
                              : "bg-amber-500 ring-4 ring-amber-500/30"
                          } ${isSelected ? "ring-cyan-400 ring-4" : ""}`}
                        >
                          <MapPin className="w-4 h-4 fill-white" />
                        </div>
                        <span className="mt-1 text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-slate-900/90 text-white border border-slate-700 whitespace-nowrap shadow-md">
                          {loc.name.split("-")[0]} (+{loc.daysCount}d)
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Map Legend */}
            <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span>Đã hoàn thành ({totalCompletedDays} ngày)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span>Đợt đăng ký mới</span>
                </span>
              </div>
              <span>Hệ tọa độ AGU GIS 2026</span>
            </div>
          </div>
        </div>

        {/* Right Column: Selected Location Detail Card (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          {selectedLoc && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                      {selectedLoc.name}
                    </h3>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      Chiến dịch tình nguyện SV5T
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${
                    selectedLoc.isCompleted
                      ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300"
                      : "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300"
                  }`}
                >
                  {selectedLoc.isCompleted ? "ĐÃ HOÀN THÀNH" : "DỰ KIẾN"}
                </span>
              </div>

              {/* Detail fields */}
              <div className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-slate-400 shrink-0" />
                  <span><strong>Địa chỉ:</strong> {selectedLoc.address}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                  <span><strong>Thời gian:</strong> {selectedLoc.date}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <span><strong>Phụ trách:</strong> {selectedLoc.coordinator} ({selectedLoc.contactPhone})</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedLoc.description}
                </div>
              </div>

              {/* Toggle Participation Status */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400">
                  +{selectedLoc.daysCount} ngày công tác xã hội
                </span>

                <button
                  id={`toggle-loc-${selectedLoc.id}-btn`}
                  onClick={() => {
                    toggleVolunteerLocation(selectedLoc.id);
                    showToast(
                      "info",
                      "Cập nhật ngày tình nguyện",
                      `Đã thay đổi trạng thái tham gia của địa điểm ${selectedLoc.name}.`
                    );
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    selectedLoc.isCompleted
                      ? "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
                      : "bg-rose-600 hover:bg-rose-700 text-white shadow-md"
                  }`}
                >
                  {selectedLoc.isCompleted ? "Đánh dấu Chưa tham gia" : "Xác nhận Đã tham gia (+ " + selectedLoc.daysCount + " ngày)"}
                </button>
              </div>
            </div>
          )}

          {/* Quick List Strip */}
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
              Danh sách địa bàn ({volunteerLocations.length})
            </span>
            <div className="space-y-1.5 max-h-40 overflow-y-auto custom-scrollbar">
              {volunteerLocations.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setSelectedLocationId(l.id)}
                  className={`w-full text-left p-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                    l.id === selectedLocationId
                      ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <span className="truncate">{l.name}</span>
                  <span className="text-[10px] text-slate-400 shrink-0">
                    +{l.daysCount} ngày
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
