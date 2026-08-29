export type CriterionKey = "ethics" | "academics" | "physical" | "volunteering" | "integration";

export type EvaluationStatus = 
  | "completed"              // 🟢 Completed
  | "potentially_completed"  // 🟡 Potentially Completed
  | "pending_verification"   // 🟠 Pending Verification
  | "missing"                // 🔴 Missing
  | "not_applicable";        // ⚪ Not Applicable

export interface StudentProfile {
  id: string;
  fullName: string;
  studentId: string;
  faculty: string;
  major: string;
  academicYear: string;
  email: string;
  phone: string;
  academicAverage: number;       // e.g. 8.72 (10-point scale)
  trainingScore: number;         // e.g. 94 (100-point scale)
  hasDisciplinaryViolations: boolean;
  isPhysicalExempt: boolean;     // Exemption under disability/medical rule
  exemptionReason?: string;
  avatarUrl?: string;
  // Sub-criteria selections for Đạo đức tốt
  ethicsSubCriteria: {
    partyMemberExcellent: boolean;
    advancedYouthUncleHo: boolean;
    courageousAction: boolean;
    marxistIdeologyPresentation: boolean;
    civicEthicsParticipation: boolean;
    otherEthicsAchievement: boolean;
  };
  // Sub-criteria selections for Học tập tốt
  academicsSubCriteria: {
    academicClubActive: boolean;
    facultyResearchProject: boolean;
    isResearchLeadOrMember: boolean;
    journalArticlePublished: boolean;
    conferencePresentation: boolean;
    innovationPatentCreative: boolean;
    academicContestAward: boolean;
    olympicContestAward: boolean;
    otherAcademicAchievement: boolean;
  };
  // Sub-criteria selections for Thể lực tốt
  physicalPaths: {
    healthyStudentAward: boolean;
    sportsMedalUniversityOrHigher: boolean;
    universitySportsTeamMember: boolean;
  };
  // Sub-criteria selections for Hội nhập tốt
  integrationCriteria: {
    foreignLanguageB1OrHigher: boolean;
    secondForeignLanguage: boolean;
    // Social skills sub-items (need >= 2)
    socialSkillsCourseCompleted: boolean;
    socialSkillsContestWon: boolean;
    skillsTrainerOrPresenter: boolean;
    skillsClubActive: boolean;
    otherSocialSkills: boolean;
    // Integration activity (need >= 1)
    universityIntegrationActivity: boolean;
    internationalExchange: boolean;
    integrationContestWon: boolean;
    foreignLanguageAcademicContest: boolean;
    otherIntegrationActivity: boolean;
  };
}

export interface EvidenceItem {
  id: string;
  title: string;
  description: string;
  targetCriterion: CriterionKey;
  subRequirementKey?: string;
  activityDate: string;
  organization: string;
  fileType: "pdf" | "png" | "jpg" | "jpeg";
  fileName: string;
  fileSize?: string;
  fileDataUrl?: string; // base64 or mock preview
  volunteerDays?: number;
  aiConfidence: number;
  status: EvaluationStatus;
  ruleMatch: "full_match" | "potential_match" | "needs_verification" | "unmatched";
  aiAnalysis?: AIAnalysisResult;
  createdAt: string;
  updatedAt: string;
  isDemo?: boolean;
}

export interface AIAnalysisResult {
  documentType: string;
  suggestedCriterion: CriterionKey;
  suggestedCriterionName: string;
  suggestedRequirement: string;
  confidence: number;
  volunteerDays?: number;
  extractedInformation: {
    studentName?: string;
    activityName?: string;
    date?: string;
    organization?: string;
    achievement?: string;
    certificateNumber?: string;
  };
  detectedItems: string[];
  missingInformation: string[];
  explanation: string;
  recommendation: string;
  analyzedAt: string;
  isRealAI?: boolean;
}

export interface CalculationStep {
  label: string;
  input: string;
  rule: string;
  result: "PASS" | "FAIL" | "PENDING" | "EXEMPT";
  details?: string;
}

export interface CriterionResult {
  key: CriterionKey;
  name: string;
  vietnameseName: string;
  status: EvaluationStatus;
  scorePercentage: number; // 0 to 100
  mandatoryPassed: boolean;
  completedRequirements: string[];
  missingRequirements: string[];
  pendingRequirements: string[];
  calculationDetails: CalculationStep[];
  explanation: string;
  nextActions: string[];
  attachedEvidenceCount: number;
  volunteerDaysTotal?: number;
}

export interface OverallSV5TResult {
  overallStatus: "fully_eligible" | "potentially_eligible" | "not_yet_eligible";
  overallStatusText: string;
  overallScorePercentage: number; // 0 to 100
  criteriaPassedCount: number;
  criteriaPotentialCount: number;
  criteriaPendingCount: number;
  criteriaMissingCount: number;
  criteriaNotApplicableCount: number;
  criterionResults: Record<CriterionKey, CriterionResult>;
  summaryText: string;
  actionPriorities: {
    level: "HIGH" | "MEDIUM" | "LOW";
    criterion: CriterionKey;
    title: string;
    reason: string;
    steps: string[];
  }[];
}

export interface NotificationItem {
  id: string;
  type: "ai_analysis" | "evidence_added" | "warning" | "progress" | "success";
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  linkTab?: string;
}

export interface VolunteerLocation {
  id: string;
  name: string;
  category: "campaign" | "blood_donation" | "green_sunday" | "support_exam" | "community";
  activityName: string;
  date: string;
  volunteerDays: number;
  organization: string;
  address: string;
  lat: number;
  lng: number;
  isCompleted: boolean;
  evidenceId?: string;
}
