import React from "react";
import { EvaluationStatus } from "../types";
import { CheckCircle2, AlertCircle, Clock, XCircle, MinusCircle } from "lucide-react";

interface StatusBadgeProps {
  status: EvaluationStatus;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = "md",
  showLabel = true,
  className = "",
}) => {
  const getDetails = () => {
    switch (status) {
      case "completed":
        return {
          icon: CheckCircle2,
          label: "Completed",
          viLabel: "Đã hoàn thành",
          bgColor: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60",
          dotColor: "bg-emerald-500",
        };
      case "potentially_completed":
        return {
          icon: AlertCircle,
          label: "Potentially Completed",
          viLabel: "Có tiềm năng đạt",
          bgColor: "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/60",
          dotColor: "bg-amber-500",
        };
      case "pending_verification":
        return {
          icon: Clock,
          label: "Pending Verification",
          viLabel: "Chờ xác minh",
          bgColor: "bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800/60",
          dotColor: "bg-orange-500",
        };
      case "missing":
        return {
          icon: XCircle,
          label: "Missing",
          viLabel: "Chưa đạt",
          bgColor: "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/60",
          dotColor: "bg-rose-500",
        };
      case "not_applicable":
        return {
          icon: MinusCircle,
          label: "Not Applicable",
          viLabel: "Được miễn trừ",
          bgColor: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700",
          dotColor: "bg-slate-400",
        };
    }
  };

  const details = getDetails();
  const Icon = details.icon;

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs font-medium gap-1",
    md: "px-2.5 py-1 text-xs font-semibold gap-1.5",
    lg: "px-3.5 py-1.5 text-sm font-semibold gap-2",
  }[size];

  const iconSizes = {
    sm: 13,
    md: 14,
    lg: 16,
  }[size];

  return (
    <span
      id={`status-badge-${status}`}
      className={`inline-flex items-center rounded-full border transition-all duration-200 ${details.bgColor} ${sizeClasses} ${className}`}
      title={`${details.label} (${details.viLabel})`}
    >
      <Icon size={iconSizes} className="shrink-0" />
      {showLabel && (
        <span className="whitespace-nowrap">
          {details.viLabel}
        </span>
      )}
    </span>
  );
};
