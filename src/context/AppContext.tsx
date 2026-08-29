import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";
import {
  StudentProfile,
  EvidenceItem,
  VolunteerLocation,
  NotificationItem,
  OverallSV5TResult,
} from "../types";
import {
  DEFAULT_STUDENT_PROFILE,
  DEMO_EVIDENCES,
  VOLUNTEER_LOCATIONS,
  INITIAL_NOTIFICATIONS,
} from "../data/defaultData";
import { evaluateAllCriteria } from "../services/ruleEngine";

export interface ToastMessage {
  id: string;
  type: "success" | "info" | "warning" | "error";
  title: string;
  message: string;
}

interface AppContextType {
  student: StudentProfile;
  evidences: EvidenceItem[];
  volunteerLocations: VolunteerLocation[];
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  useRealGemini: boolean;
  setUseRealGemini: (val: boolean) => void;
  ruleResults: OverallSV5TResult;
  toasts: ToastMessage[];
  showToast: (type: ToastMessage["type"], title: string, message: string) => void;
  removeToast: (id: string) => void;
  updateStudent: (updates: Partial<StudentProfile>) => void;
  addEvidence: (evidence: Omit<EvidenceItem, "id" | "createdAt" | "updatedAt">) => EvidenceItem;
  updateEvidence: (id: string, updates: Partial<EvidenceItem>) => void;
  deleteEvidence: (id: string) => void;
  toggleVolunteerLocation: (locationId: string) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  clearNotifications: () => void;
  resetToDemoData: () => void;
  selectedEvidenceForAnalysis: EvidenceItem | null;
  setSelectedEvidenceForAnalysis: (item: EvidenceItem | null) => void;
}

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEYS = {
  STUDENT: "sv5t_student_profile_v2",
  EVIDENCES: "sv5t_evidences_v2",
  LOCATIONS: "sv5t_locations_v2",
  NOTIFICATIONS: "sv5t_notifications_v2",
  THEME: "sv5t_dark_mode",
  AI_MODE: "sv5t_use_real_gemini",
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Theme
  const [darkMode, setDarkModeState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  const setDarkMode = (val: boolean | ((prev: boolean) => boolean)) => {
    setDarkModeState((prev) => {
      const next = typeof val === "function" ? val(prev) : val;
      try {
        localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(next));
      } catch (e) {
        console.warn(e);
      }
      return next;
    });
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // 2. Navigation Tab
  const [currentTab, setCurrentTab] = useState<string>("dashboard");

  // 3. AI Mode Setting
  const [useRealGemini, setUseRealGeminiState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.AI_MODE);
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  const setUseRealGemini = (val: boolean) => {
    setUseRealGeminiState(val);
    try {
      localStorage.setItem(STORAGE_KEYS.AI_MODE, JSON.stringify(val));
    } catch (e) {
      console.warn(e);
    }
  };

  // 4. Student Profile State
  const [student, setStudent] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STUDENT);
      return saved ? JSON.parse(saved) : DEFAULT_STUDENT_PROFILE;
    } catch {
      return DEFAULT_STUDENT_PROFILE;
    }
  });

  // 5. Evidences State
  const [evidences, setEvidences] = useState<EvidenceItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.EVIDENCES);
      return saved ? JSON.parse(saved) : DEMO_EVIDENCES;
    } catch {
      return DEMO_EVIDENCES;
    }
  });

  // 6. Volunteer Locations State
  const [volunteerLocations, setVolunteerLocations] = useState<VolunteerLocation[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LOCATIONS);
      return saved ? JSON.parse(saved) : VOLUNTEER_LOCATIONS;
    } catch {
      return VOLUNTEER_LOCATIONS;
    }
  });

  // 7. Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
      return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });

  // 8. Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const showToast = useCallback((type: ToastMessage["type"], title: string, message: string) => {
    const id = "toast_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // 9. Selected Evidence for AI Analyzer
  const [selectedEvidenceForAnalysis, setSelectedEvidenceForAnalysis] = useState<EvidenceItem | null>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(student));
    } catch (e) {
      console.warn(e);
    }
  }, [student]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.EVIDENCES, JSON.stringify(evidences));
    } catch (e) {
      console.warn(e);
    }
  }, [evidences]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LOCATIONS, JSON.stringify(volunteerLocations));
    } catch (e) {
      console.warn(e);
    }
  }, [volunteerLocations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
    } catch (e) {
      console.warn(e);
    }
  }, [notifications]);

  // Compute Live Rule Results
  const ruleResults: OverallSV5TResult = useMemo(() => {
    return evaluateAllCriteria({ student, evidences });
  }, [student, evidences]);

  // Actions
  const updateStudent = useCallback((updates: Partial<StudentProfile>) => {
    setStudent((prev) => {
      const next = { ...prev, ...updates };
      return next;
    });
    showToast("success", "Cập nhật hồ sơ", "Thông tin sinh viên đã được lưu và cập nhật vào hệ thống thẩm định.");
  }, [showToast]);

  const addEvidence = useCallback(
    (evidenceData: Omit<EvidenceItem, "id" | "createdAt" | "updatedAt">) => {
      const now = new Date().toISOString();
      const newEvi: EvidenceItem = {
        ...evidenceData,
        id: "evi-" + Date.now().toString(36),
        createdAt: now,
        updatedAt: now,
      };

      setEvidences((prev) => [newEvi, ...prev]);

      // Add notification
      const newNotif: NotificationItem = {
        id: "notif-" + Date.now(),
        type: "evidence_added",
        title: "Đã thêm minh chứng mới",
        message: `Minh chứng '${newEvi.title}' đã được đưa vào kho hồ sơ của bạn.`,
        timestamp: "Vừa xong",
        isRead: false,
        linkTab: "evidence",
      };
      setNotifications((prev) => [newNotif, ...prev]);

      showToast("success", "Đã thêm minh chứng", `Minh chứng '${newEvi.title}' đã được lưu thành công.`);
      return newEvi;
    },
    [showToast]
  );

  const updateEvidence = useCallback(
    (id: string, updates: Partial<EvidenceItem>) => {
      setEvidences((prev) =>
        prev.map((item) => {
          if (item.id === id) {
            const updated = { ...item, ...updates, updatedAt: new Date().toISOString() };
            // Special check: If user fixed Evidence 10 or sports evidence to 'completed'
            if (item.targetCriterion === "physical" && updates.status === "completed") {
              setStudent((s) => ({
                ...s,
                physicalPaths: { ...s.physicalPaths, sportsMedalUniversityOrHigher: true },
              }));
            }
            return updated;
          }
          return item;
        })
      );
      showToast("info", "Cập nhật minh chứng", "Dữ liệu minh chứng đã được cập nhật.");
    },
    [showToast]
  );

  const deleteEvidence = useCallback(
    (id: string) => {
      const found = evidences.find((e) => e.id === id);
      setEvidences((prev) => prev.filter((e) => e.id !== id));
      showToast("warning", "Đã xóa minh chứng", `Đã xóa '${found?.title || "minh chứng"}' khỏi hồ sơ.`);
    },
    [evidences, showToast]
  );

  const toggleVolunteerLocation = useCallback((locationId: string) => {
    setVolunteerLocations((prev) =>
      prev.map((loc) => {
        if (loc.id === locationId) {
          return { ...loc, isCompleted: !loc.isCompleted };
        }
        return loc;
      })
    );
  }, []);

  const markNotificationAsRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  }, []);

  const markAllNotificationsAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const resetToDemoData = useCallback(() => {
    setStudent(DEFAULT_STUDENT_PROFILE);
    setEvidences(DEMO_EVIDENCES);
    setVolunteerLocations(VOLUNTEER_LOCATIONS);
    setNotifications(INITIAL_NOTIFICATIONS);
    showToast("info", "Khôi phục dữ liệu mẫu", "Đã khôi phục toàn bộ hồ sơ sinh viên và 10 minh chứng mẫu ban đầu.");
  }, [showToast]);

  const unreadNotificationCount = useMemo(() => {
    return notifications.filter((n) => !n.isRead).length;
  }, [notifications]);

  return (
    <AppContext.Provider
      value={{
        student,
        evidences,
        volunteerLocations,
        notifications,
        unreadNotificationCount,
        currentTab,
        setCurrentTab,
        darkMode,
        setDarkMode,
        useRealGemini,
        setUseRealGemini,
        ruleResults,
        toasts,
        showToast,
        removeToast,
        updateStudent,
        addEvidence,
        updateEvidence,
        deleteEvidence,
        toggleVolunteerLocation,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        clearNotifications,
        resetToDemoData,
        selectedEvidenceForAnalysis,
        setSelectedEvidenceForAnalysis,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
