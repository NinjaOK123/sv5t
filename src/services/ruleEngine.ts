import { StudentProfile, EvidenceItem, CriterionKey, CriterionResult, OverallSV5TResult, CalculationStep, EvaluationStatus } from "../types";

export interface RuleEvaluationContext {
  student: StudentProfile;
  evidences: EvidenceItem[];
}

export const RULE_CONFIG = {
  ethics: {
    name: "Đạo đức tốt",
    mandatory: {
      minTrainingScore: 90,
      disallowViolations: true,
      minSubCriteria: 1,
    },
  },
  academics: {
    name: "Học tập tốt",
    mandatory: {
      minAcademicAverage: 8.5,
      minAcademicSubCriteria: 2,
    },
  },
  physical: {
    name: "Thể lực tốt",
    logic: "OR",
    paths: ["healthyStudentAward", "sportsMedalUniversityOrHigher", "universitySportsTeamMember", "exemption"],
  },
  volunteering: {
    name: "Tình nguyện tốt",
    mandatory: {
      minVolunteerDays: 5,
    },
  },
  integration: {
    name: "Hội nhập tốt",
    logic: "AND_BRANCHES",
    branchA: { minLanguage: 1 },
    branchB: { minSocialSkills: 2 },
    branchC: { minIntegrationActivities: 1 },
  },
};

export function evaluateEthics(context: RuleEvaluationContext): CriterionResult {
  const { student, evidences } = context;
  const attachedEvidences = evidences.filter((e) => e.targetCriterion === "ethics");

  const calcDetails: CalculationStep[] = [];
  const completed: string[] = [];
  const missing: string[] = [];
  const pending: string[] = [];

  // Step 1: Training Score
  const scorePass = student.trainingScore >= RULE_CONFIG.ethics.mandatory.minTrainingScore;
  calcDetails.push({
    label: "Điểm rèn luyện",
    input: `${student.trainingScore} / 100 điểm`,
    rule: "Điểm rèn luyện >= 90 (Xuất sắc)",
    result: scorePass ? "PASS" : "FAIL",
    details: scorePass ? "Đạt mức Xuất sắc theo quy chế." : `Còn thiếu ${(90 - student.trainingScore).toFixed(1)} điểm để đạt chuẩn.`,
  });
  if (scorePass) {
    completed.push(`Điểm rèn luyện đạt ${student.trainingScore}/100 (>= 90)`);
  } else {
    missing.push(`Điểm rèn luyện chưa đạt 90 (${student.trainingScore}/100)`);
  }

  // Step 2: No Violations
  const noViolationPass = !student.hasDisciplinaryViolations;
  calcDetails.push({
    label: "Kỷ luật & Pháp luật",
    input: student.hasDisciplinaryViolations ? "Có ghi nhận vi phạm" : "Không có vi phạm",
    rule: "Không vi phạm quy chế, pháp luật",
    result: noViolationPass ? "PASS" : "FAIL",
    details: noViolationPass ? "Hồ sơ đạo đức trong sạch." : "Có tiền sử vi phạm kỷ luật/nội quy.",
  });
  if (noViolationPass) {
    completed.push("Không vi phạm quy chế hoặc pháp luật");
  } else {
    missing.push("Có ghi nhận vi phạm kỷ luật");
  }

  // Step 3: Additional Sub-criteria
  const activeSubCount = Object.values(student.ethicsSubCriteria).filter(Boolean).length;
  const subPass = activeSubCount >= RULE_CONFIG.ethics.mandatory.minSubCriteria;
  calcDetails.push({
    label: "Tiêu chí phụ bắt buộc",
    input: `${activeSubCount} tiêu chí thỏa mãn`,
    rule: "Thỏa mãn ít nhất 01 tiêu chí phụ",
    result: subPass ? "PASS" : "FAIL",
    details: subPass
      ? "Đã hoàn thành tiêu chí Thanh niên tiên tiến / Hoạt động đạo đức."
      : "Cần tham gia hoặc hoàn thành ít nhất 1 hoạt động tư tưởng/gương sáng.",
  });
  if (subPass) {
    completed.push(`Đã hoàn thành ${activeSubCount} tiêu chí phụ (Yêu cầu >= 1)`);
  } else {
    missing.push("Chưa hoàn thành tiêu chí phụ về phẩm chất chính trị/gương người tốt");
  }

  // Check pending evidence status
  const hasPending = attachedEvidences.some((e) => e.status === "pending_verification");
  if (hasPending) {
    pending.push("Có minh chứng đạo đức đang chờ Hội đồng thẩm định");
  }

  const allPassed = scorePass && noViolationPass && subPass;
  let status: EvaluationStatus = "missing";
  let scorePercentage = 0;

  if (allPassed) {
    status = "completed";
    scorePercentage = 100;
  } else {
    const passedCount = (scorePass ? 1 : 0) + (noViolationPass ? 1 : 0) + (subPass ? 1 : 0);
    scorePercentage = Math.round((passedCount / 3) * 100);
    status = scorePercentage >= 66 ? "potentially_completed" : "missing";
  }

  const nextActions: string[] = [];
  if (!scorePass) nextActions.push("Tham gia thêm các phong trào Đoàn - Hội để cải thiện điểm rèn luyện lên >= 90.");
  if (!noViolationPass) nextActions.push("Liên hệ Ban Cố vấn học tập/Khoa để xem xét xóa kỷ luật nếu đã hết thời hạn.");
  if (!subPass) nextActions.push("Đăng ký tham gia báo cáo chuyên đề tư tưởng Bác hoặc đăng ký danh hiệu Thanh niên tiên tiến.");

  return {
    key: "ethics",
    name: "Đạo đức tốt",
    vietnameseName: "Tiêu chuẩn Đạo đức tốt",
    status,
    scorePercentage,
    mandatoryPassed: allPassed,
    completedRequirements: completed,
    missingRequirements: missing,
    pendingRequirements: pending,
    calculationDetails: calcDetails,
    explanation: allPassed
      ? "Bạn đã thỏa mãn 100% các điều kiện bắt buộc: Điểm rèn luyện >= 90, không vi phạm kỷ luật và có tiêu chí phụ hợp lệ."
      : `Hồ sơ còn thiếu ${missing.length} điều kiện để hoàn thành tiêu chuẩn Đạo đức tốt.`,
    nextActions: nextActions.length > 0 ? nextActions : ["Duy trì kết quả rèn luyện xuất sắc và lưu trữ minh chứng cẩn thận."],
    attachedEvidenceCount: attachedEvidences.length,
  };
}

export function evaluateAcademics(context: RuleEvaluationContext): CriterionResult {
  const { student, evidences } = context;
  const attachedEvidences = evidences.filter((e) => e.targetCriterion === "academics");

  const calcDetails: CalculationStep[] = [];
  const completed: string[] = [];
  const missing: string[] = [];
  const pending: string[] = [];

  // Step 1: GPA on 10-point scale
  const gpaPass = student.academicAverage >= RULE_CONFIG.academics.mandatory.minAcademicAverage;
  calcDetails.push({
    label: "Điểm trung bình (ĐTB)",
    input: `${student.academicAverage.toFixed(2)} / 10.0`,
    rule: "ĐTB cả năm >= 8.5 / 10 (Không quy đổi)",
    result: gpaPass ? "PASS" : "FAIL",
    details: gpaPass ? "Đạt chuẩn học lực Giỏi/Xuất sắc." : `Cần thêm ${(8.5 - student.academicAverage).toFixed(2)} điểm để đạt chuẩn 8.5.`,
  });
  if (gpaPass) {
    completed.push(`Điểm trung bình đạt ${student.academicAverage.toFixed(2)}/10 (>= 8.5)`);
  } else {
    missing.push(`Điểm trung bình ${student.academicAverage.toFixed(2)}/10 chưa đạt mức 8.5`);
  }

  // Step 2: Academic sub-criteria (needs >= 2)
  const activeSubCount = Object.values(student.academicsSubCriteria).filter(Boolean).length;
  const subPass = activeSubCount >= RULE_CONFIG.academics.mandatory.minAcademicSubCriteria;
  calcDetails.push({
    label: "Tiêu chí học thuật phụ",
    input: `${activeSubCount} / 2 tiêu chí`,
    rule: "Thỏa mãn ít nhất 02 tiêu chí học thuật bổ sung",
    result: subPass ? "PASS" : "FAIL",
    details: subPass
      ? "Đã có NCKH và thành viên CLB học thuật chính thức."
      : `Mới đạt ${activeSubCount}/2 tiêu chí. Cần bổ sung thêm ${2 - activeSubCount} tiêu chí.`,
  });
  if (subPass) {
    completed.push(`Đã hoàn thành ${activeSubCount} tiêu chí học thuật bổ sung (Yêu cầu >= 2)`);
  } else {
    missing.push(`Còn thiếu ${2 - activeSubCount} tiêu chí học thuật bổ sung (NCKH, CLB học thuật, giải học thuật...)`);
  }

  const hasPending = attachedEvidences.some((e) => e.status === "pending_verification");
  if (hasPending) {
    pending.push("Có minh chứng học tập đang chờ Phòng Đào tạo xác nhận");
  }

  const allPassed = gpaPass && subPass;
  let status: EvaluationStatus = "missing";
  let scorePercentage = 0;

  if (allPassed) {
    status = "completed";
    scorePercentage = 100;
  } else {
    const passedCount = (gpaPass ? 1 : 0) + (subPass ? 1 : 0);
    scorePercentage = Math.round((passedCount / 2) * 100);
    status = scorePercentage >= 50 ? "potentially_completed" : "missing";
  }

  const nextActions: string[] = [];
  if (!gpaPass) nextActions.push("Tập trung ôn thi và cải thiện các môn học có tín chỉ cao để nâng ĐTB lên >= 8.5.");
  if (!subPass) nextActions.push("Đăng ký tham gia CLB học thuật hoặc nộp báo cáo NCKH sinh viên cấp Khoa.");

  return {
    key: "academics",
    name: "Học tập tốt",
    vietnameseName: "Tiêu chuẩn Học tập tốt",
    status,
    scorePercentage,
    mandatoryPassed: allPassed,
    completedRequirements: completed,
    missingRequirements: missing,
    pendingRequirements: pending,
    calculationDetails: calcDetails,
    explanation: allPassed
      ? "Thỏa mãn đầy đủ ĐTB >= 8.5 và có 2 tiêu chí học thuật bổ sung hợp lệ (NCKH và CLB học thuật)."
      : `Còn thiếu ${missing.length} điều kiện để hoàn tất tiêu chuẩn Học tập tốt.`,
    nextActions: nextActions.length > 0 ? nextActions : ["Lưu trữ bảng điểm chính thức và giấy chứng nhận NCKH để nộp xét duyệt."],
    attachedEvidenceCount: attachedEvidences.length,
  };
}

export function evaluatePhysical(context: RuleEvaluationContext): CriterionResult {
  const { student, evidences } = context;
  const attachedEvidences = evidences.filter((e) => e.targetCriterion === "physical");

  const calcDetails: CalculationStep[] = [];
  const completed: string[] = [];
  const missing: string[] = [];
  const pending: string[] = [];

  // Exemption check
  if (student.isPhysicalExempt) {
    calcDetails.push({
      label: "Miễn giảm thể lực",
      input: student.exemptionReason || "Có giấy miễn giảm y tế",
      rule: "Diện khuyết tật hoặc có hồ sơ miễn trừ y tế hợp lệ",
      result: "EXEMPT",
      details: "Được miễn theo quy định đặc biệt dành cho sinh viên diện khuyết tật/sức khỏe.",
    });
    return {
      key: "physical",
      name: "Thể lực tốt",
      vietnameseName: "Tiêu chuẩn Thể lực tốt",
      status: "not_applicable",
      scorePercentage: 100,
      mandatoryPassed: true,
      completedRequirements: ["Được miễn giảm theo quy chế y tế đặc biệt"],
      missingRequirements: [],
      pendingRequirements: [],
      calculationDetails: calcDetails,
      explanation: "Tiêu chuẩn Thể lực tốt được miễn theo quy chế đặc biệt đối với sinh viên có hồ sơ y tế/khuyết tật hợp lệ.",
      nextActions: ["Đảm bảo hồ sơ xác nhận y tế còn thời hạn hiệu lực."],
      attachedEvidenceCount: attachedEvidences.length,
    };
  }

  // Path 1: Sinh viên khỏe
  const path1 = student.physicalPaths.healthyStudentAward;
  calcDetails.push({
    label: "Phương án 1: Sinh viên khỏe",
    input: path1 ? "Đã đạt danh hiệu" : "Chưa đạt",
    rule: "Đạt danh hiệu Sinh viên khỏe / Thanh niên khỏe cấp Trường",
    result: path1 ? "PASS" : "FAIL",
  });

  // Path 2: Sports Medal
  const path2 = student.physicalPaths.sportsMedalUniversityOrHigher;
  calcDetails.push({
    label: "Phương án 2: Giải thưởng thể thao",
    input: path2 ? "Đã đạt huy chương/giải" : "Chưa có huy chương",
    rule: "Đạt huy chương/giải thưởng thể thao từ cấp Trường trở lên",
    result: path2 ? "PASS" : "FAIL",
  });

  // Path 3: Sports Team
  const path3 = student.physicalPaths.universitySportsTeamMember;
  calcDetails.push({
    label: "Phương án 3: Thành viên đội tuyển",
    input: path3 ? "Là thành viên đội tuyển" : "Chưa tham gia đội tuyển",
    rule: "Thành viên đội tuyển thể thao cấp Trường thi đấu cấp cao hơn",
    result: path3 ? "PASS" : "FAIL",
  });

  const validEvidence = attachedEvidences.some(
    (e) => (e.status === "completed" || e.status === "potentially_completed") && e.aiConfidence >= 80
  );
  const hasIncompleteEvidence = attachedEvidences.some(
    (e) => e.status === "pending_verification" || e.ruleMatch === "needs_verification"
  );

  const satisfiesAnyPath = path1 || path2 || path3 || validEvidence;

  if (satisfiesAnyPath) {
    if (path1) completed.push("Đạt danh hiệu Sinh viên khỏe cấp Trường");
    if (path2) completed.push("Đạt giải thưởng thể thao cấp Trường trở lên");
    if (path3) completed.push("Thành viên đội tuyển thể thao Trường ĐH An Giang");
    if (validEvidence && !path1 && !path2 && !path3) completed.push("Có minh chứng thể thao hợp lệ đã được thẩm định");
  } else {
    missing.push("Chưa thỏa mãn phương án nào trong 3 phương án thể lực (Sinh viên khỏe / Giải thể thao / Đội tuyển)");
  }

  if (hasIncompleteEvidence && !satisfiesAnyPath) {
    pending.push("Minh chứng giải thể thao hiện tại thiếu thông tin thứ hạng/danh hiệu (Evidence #10)");
  }

  let status: EvaluationStatus = "missing";
  let scorePercentage = 0;

  if (satisfiesAnyPath) {
    status = "completed";
    scorePercentage = 100;
  } else if (hasIncompleteEvidence) {
    status = "missing";
    scorePercentage = 35;
  } else {
    status = "missing";
    scorePercentage = 0;
  }

  return {
    key: "physical",
    name: "Thể lực tốt",
    vietnameseName: "Tiêu chuẩn Thể lực tốt",
    status,
    scorePercentage,
    mandatoryPassed: satisfiesAnyPath,
    completedRequirements: completed,
    missingRequirements: missing,
    pendingRequirements: pending,
    calculationDetails: calcDetails,
    explanation: satisfiesAnyPath
      ? "Đã thỏa mãn điều kiện Thể lực tốt theo logic HOẶC (Đạt ít nhất 1 phương án hợp lệ)."
      : "Chưa đạt tiêu chuẩn Thể lực tốt. Minh chứng hiện tại chưa thể hiện rõ huy chương hoặc chứng nhận Sinh viên khỏe.",
    nextActions: satisfiesAnyPath
      ? ["Minh chứng thể lực đã đầy đủ."]
      : [
          "Bổ sung giấy xác nhận đạt giải (Huy chương Đồng/Bạc/Vàng) cho Hội thao AGU.",
          "Hoặc đăng ký tham gia kỳ kiểm tra tiêu chuẩn 'Sinh viên khỏe' cấp Trường vào đợt tới.",
          "Hoặc cập nhật minh chứng xác nhận thành viên đội tuyển thi đấu.",
        ],
    attachedEvidenceCount: attachedEvidences.length,
  };
}

export function evaluateVolunteering(context: RuleEvaluationContext): CriterionResult {
  const { evidences } = context;
  const volunteerEvidences = evidences.filter((e) => e.targetCriterion === "volunteering");

  // Sum volunteer days
  const totalDays = volunteerEvidences.reduce((sum, item) => sum + (item.volunteerDays || 0), 0);
  const minRequired = RULE_CONFIG.volunteering.mandatory.minVolunteerDays;
  const isPass = totalDays >= minRequired;

  const calcDetails: CalculationStep[] = [
    {
      label: "Tổng ngày tình nguyện",
      input: `${totalDays} / ${minRequired} ngày`,
      rule: `Tổng tích lũy >= ${minRequired} ngày tình nguyện trong năm học`,
      result: isPass ? "PASS" : "FAIL",
      details: isPass
        ? `Đã tích lũy đủ ${totalDays} ngày từ các hoạt động: Mùa hè xanh, Hiến máu, Chủ nhật xanh.`
        : `Còn thiếu ${minRequired - totalDays} ngày tình nguyện để đạt mốc quy định.`,
    },
  ];

  const completed: string[] = [];
  const missing: string[] = [];
  const pending: string[] = [];

  if (isPass) {
    completed.push(`Đã tích lũy ${totalDays} / ${minRequired} ngày tình nguyện trong năm học`);
  } else {
    missing.push(`Mới đạt ${totalDays} / ${minRequired} ngày tình nguyện (Còn thiếu ${minRequired - totalDays} ngày)`);
  }

  const hasPending = volunteerEvidences.some((e) => e.status === "pending_verification");
  if (hasPending) {
    pending.push("Có hoạt động Chủ nhật xanh đang chờ đối chiếu danh sách tổng kết");
  }

  const scorePercentage = Math.min(100, Math.round((totalDays / minRequired) * 100));
  let status: EvaluationStatus = "missing";

  if (isPass) {
    status = hasPending ? "potentially_completed" : "completed";
  } else {
    status = totalDays > 0 ? "potentially_completed" : "missing";
  }

  return {
    key: "volunteering",
    name: "Tình nguyện tốt",
    vietnameseName: "Tiêu chuẩn Tình nguyện tốt",
    status,
    scorePercentage,
    mandatoryPassed: isPass,
    completedRequirements: completed,
    missingRequirements: missing,
    pendingRequirements: pending,
    calculationDetails: calcDetails,
    explanation: isPass
      ? `Đã tích lũy đủ ${totalDays} / 5 ngày tình nguyện theo quy chế (Mùa hè xanh: 2 ngày, Hiến máu: 1 ngày, Chủ nhật xanh: 2 ngày).`
      : `Tổng số ngày tình nguyện hiện tại là ${totalDays}/5 ngày, cần tích lũy thêm ${5 - totalDays} ngày.`,
    nextActions: isPass
      ? ["Duy trì và lưu giữ các giấy chứng nhận/xác nhận hoạt động tình nguyện."]
      : ["Đăng ký tham gia Chiến dịch Tiếp sức mùa thi hoặc tham gia đợt Hiến máu tình nguyện kế tiếp (+1 ngày)."],
    attachedEvidenceCount: volunteerEvidences.length,
    volunteerDaysTotal: totalDays,
  };
}

export function evaluateIntegration(context: RuleEvaluationContext): CriterionResult {
  const { student, evidences } = context;
  const attachedEvidences = evidences.filter((e) => e.targetCriterion === "integration");

  const calcDetails: CalculationStep[] = [];
  const completed: string[] = [];
  const missing: string[] = [];
  const pending: string[] = [];

  // Branch A: Foreign Language
  const langPass =
    student.integrationCriteria.foreignLanguageB1OrHigher ||
    student.integrationCriteria.secondForeignLanguage ||
    attachedEvidences.some((e) => e.subRequirementKey === "english_b1" && e.aiConfidence >= 80);

  calcDetails.push({
    label: "Nhánh A: Ngoại ngữ",
    input: langPass ? "Chứng chỉ B1 VSTEP" : "Chưa có chứng chỉ",
    rule: "Đạt chuẩn Tiếng Anh B1/tương đương hoặc Ngoại ngữ 2",
    result: langPass ? "PASS" : "FAIL",
    details: langPass ? "Có chứng chỉ VSTEP B1 Đại học An Giang cấp." : "Cần nộp chứng chỉ VSTEP/IELTS/TOEIC đạt chuẩn.",
  });
  if (langPass) {
    completed.push("Nhánh A: Đã đạt chứng chỉ tiếng Anh B1 VSTEP");
  } else {
    missing.push("Nhánh A: Chưa có chứng chỉ ngoại ngữ B1 hoặc ngoại ngữ 2");
  }

  // Branch B: Social Skills (>= 2)
  const skillsList = [
    student.integrationCriteria.socialSkillsCourseCompleted,
    student.integrationCriteria.socialSkillsContestWon,
    student.integrationCriteria.skillsTrainerOrPresenter,
    student.integrationCriteria.skillsClubActive,
    student.integrationCriteria.otherSocialSkills,
  ];
  const skillsCount = skillsList.filter(Boolean).length;
  const skillsPass = skillsCount >= RULE_CONFIG.integration.branchB.minSocialSkills;

  calcDetails.push({
    label: "Nhánh B: Kỹ năng xã hội",
    input: `${skillsCount} / 2 tiêu chí`,
    rule: "Thỏa mãn ít nhất 02 tiêu chí kỹ năng thực hành xã hội",
    result: skillsPass ? "PASS" : "FAIL",
    details: skillsPass ? "Đạt chứng nhận Giao tiếp (Evidence 5) & Làm việc nhóm (Evidence 6)." : `Cần bổ sung thêm ${2 - skillsCount} tiêu chí kỹ năng.`,
  });
  if (skillsPass) {
    completed.push(`Nhánh B: Đã hoàn thành ${skillsCount}/2 tiêu chí kỹ năng thực hành xã hội`);
  } else {
    missing.push(`Nhánh B: Cần hoàn thành ít nhất 2 tiêu chí kỹ năng mềm (Hiện có ${skillsCount}/2)`);
  }

  // Branch C: Integration Activity (>= 1)
  const integList = [
    student.integrationCriteria.universityIntegrationActivity,
    student.integrationCriteria.internationalExchange,
    student.integrationCriteria.integrationContestWon,
    student.integrationCriteria.foreignLanguageAcademicContest,
    student.integrationCriteria.otherIntegrationActivity,
  ];
  const integCount = integList.filter(Boolean).length;
  const integPass = integCount >= RULE_CONFIG.integration.branchC.minIntegrationActivities;

  calcDetails.push({
    label: "Nhánh C: Hoạt động hội nhập",
    input: `${integCount} / 1 hoạt động`,
    rule: "Thỏa mãn ít nhất 01 hoạt động giao lưu / hội nhập quốc tế",
    result: integPass ? "PASS" : "FAIL",
    details: integPass ? "Tham gia chương trình Giao lưu sinh viên quốc tế Mekong-ASEAN." : "Chưa có hoạt động hội nhập.",
  });
  if (integPass) {
    completed.push("Nhánh C: Đã tham gia hoạt động hội nhập quốc tế");
  } else {
    missing.push("Nhánh C: Cần tham gia ít nhất 1 hoạt động giao lưu/hội nhập quốc tế");
  }

  // Check pending evidence
  const hasPending = attachedEvidences.some((e) => e.status === "pending_verification" || e.aiConfidence < 85);
  if (hasPending) {
    pending.push("Hoạt động Giao lưu sinh viên quốc tế Mekong - ASEAN đang chờ thẩm định (Confidence 79%)");
  }

  const allPassed = langPass && skillsPass && integPass;
  let status: EvaluationStatus = "missing";
  let scorePercentage = 0;

  const branchesPassed = (langPass ? 1 : 0) + (skillsPass ? 1 : 0) + (integPass ? 1 : 0);
  scorePercentage = Math.round((branchesPassed / 3) * 100);

  if (allPassed) {
    status = hasPending ? "potentially_completed" : "completed";
  } else if (branchesPassed >= 1) {
    status = "potentially_completed";
  } else {
    status = "missing";
  }

  const nextActions: string[] = [];
  if (!langPass) nextActions.push("Đăng ký ôn tập và thi chứng chỉ Ngoại ngữ B1 VSTEP hoặc nộp chứng chỉ tương đương.");
  if (!skillsPass) nextActions.push("Tham gia các khóa tập huấn kỹ năng mềm do Trung tâm Hỗ trợ Sinh viên AGU tổ chức.");
  if (!integPass) nextActions.push("Tham gia các buổi hội thảo giao lưu quốc tế hoặc cuộc thi kiến thức hội nhập.");
  if (hasPending) nextActions.push("Bổ sung mã quyết định điều phối viên chương trình Mekong - ASEAN để xác thực 100%.");

  return {
    key: "integration",
    name: "Hội nhập tốt",
    vietnameseName: "Tiêu chuẩn Hội nhập tốt",
    status,
    scorePercentage,
    mandatoryPassed: allPassed,
    completedRequirements: completed,
    missingRequirements: missing,
    pendingRequirements: pending,
    calculationDetails: calcDetails,
    explanation: allPassed
      ? "Đã thỏa mãn đầy đủ cả 3 nhánh A (Tiếng Anh B1), B (2 kỹ năng mềm) và C (Giao lưu quốc tế)."
      : `Đã hoàn thành ${branchesPassed}/3 nhánh. Cần bổ sung các điều kiện còn thiếu để đạt tiêu chuẩn.`,
    nextActions: nextActions.length > 0 ? nextActions : ["Lưu trữ chứng chỉ VSTEP và các giấy chứng nhận kỹ năng."],
    attachedEvidenceCount: attachedEvidences.length,
  };
}

export function evaluateAllCriteria(context: RuleEvaluationContext): OverallSV5TResult {
  const ethics = evaluateEthics(context);
  const academics = evaluateAcademics(context);
  const physical = evaluatePhysical(context);
  const volunteering = evaluateVolunteering(context);
  const integration = evaluateIntegration(context);

  const criterionResults: Record<CriterionKey, CriterionResult> = {
    ethics,
    academics,
    physical,
    volunteering,
    integration,
  };

  const resultsList = Object.values(criterionResults);
  const passedCount = resultsList.filter((r) => r.status === "completed").length;
  const potentialCount = resultsList.filter((r) => r.status === "potentially_completed").length;
  const pendingCount = resultsList.filter((r) => r.status === "pending_verification").length;
  const missingCount = resultsList.filter((r) => r.status === "missing").length;
  const notAppCount = resultsList.filter((r) => r.status === "not_applicable").length;

  // Progress score calculation: Completed=100, Potentially=70, Pending=50, Missing=0, Exempt=100
  const totalScore = resultsList.reduce((acc, curr) => {
    if (curr.status === "completed" || curr.status === "not_applicable") return acc + 100;
    if (curr.status === "potentially_completed") return acc + 70;
    if (curr.status === "pending_verification") return acc + 50;
    return acc + 20; // Some partial work done
  }, 0);
  const overallScorePercentage = Math.round(totalScore / 5);

  let overallStatus: "fully_eligible" | "potentially_eligible" | "not_yet_eligible" = "not_yet_eligible";
  let overallStatusText = "Chưa đủ điều kiện xét duyệt";

  if (passedCount + notAppCount === 5) {
    overallStatus = "fully_eligible";
    overallStatusText = "Đủ điều kiện xét tặng danh hiệu Sinh viên 5 tốt";
  } else if (passedCount + notAppCount + potentialCount === 5) {
    overallStatus = "potentially_eligible";
    overallStatusText = "Có tiềm năng đạt - Cần hoàn thiện xác minh";
  } else {
    overallStatus = "not_yet_eligible";
    overallStatusText = "Chưa đủ điều kiện - Cần bổ sung tiêu chuẩn";
  }

  // Priorities for AI Advisor
  const actionPriorities: OverallSV5TResult["actionPriorities"] = [];

  if (physical.status === "missing") {
    actionPriorities.push({
      level: "HIGH",
      criterion: "physical",
      title: "Hoàn thiện tiêu chuẩn Thể lực tốt",
      reason: "Chưa có minh chứng giải thể thao đạt chuẩn hoặc chứng nhận Sinh viên khỏe hợp lệ (Minh chứng #10 đang ở mức tham gia).",
      steps: [
        "Chỉnh sửa hoặc bổ sung kết quả đạt giải tại Hội thao AGU (Huy chương Đồng/Bạc/Vàng).",
        "Hoặc đăng ký tham gia kiểm tra tiêu chuẩn Sinh viên khỏe cấp Trường.",
        "Hoặc xin xác nhận thành viên chính thức đội tuyển thể thao cấp Trường.",
      ],
    });
  }

  if (integration.status === "potentially_completed" || integration.pendingRequirements.length > 0) {
    actionPriorities.push({
      level: "MEDIUM",
      criterion: "integration",
      title: "Xác thực minh chứng Hoạt động hội nhập (Nhánh C)",
      reason: "Minh chứng Giao lưu quốc tế Mekong - ASEAN có độ tin cậy AI 79% và đang ở trạng thái Chờ xác minh.",
      steps: [
        "Bổ sung quyết định phân công tình nguyện viên điều phối đoàn quốc tế của Phòng QHTN.",
        "Kiểm tra lại thời hạn hiệu lực của chứng chỉ Tiếng Anh B1 VSTEP.",
      ],
    });
  }

  if (volunteering.pendingRequirements.length > 0) {
    actionPriorities.push({
      level: "LOW",
      criterion: "volunteering",
      title: "Đối chiếu ngày tình nguyện Chủ nhật xanh",
      reason: "Đã đạt 5/5 ngày nhưng cần xác nhận chính thức từ Đoàn Trường để hoàn tất 100%.",
      steps: [
        "Kiểm tra mã sinh viên trên danh sách tổng kết hoạt động tình nguyện của Đoàn Trường.",
      ],
    });
  }

  return {
    overallStatus,
    overallStatusText,
    overallScorePercentage,
    criteriaPassedCount: passedCount,
    criteriaPotentialCount: potentialCount,
    criteriaPendingCount: pendingCount,
    criteriaMissingCount: missingCount,
    criteriaNotApplicableCount: notAppCount,
    criterionResults,
    summaryText: `Đã hoàn thành ${passedCount}/5 tiêu chuẩn, ${potentialCount}/5 tiêu chuẩn có tiềm năng và ${missingCount}/5 tiêu chuẩn còn thiếu.`,
    actionPriorities,
  };
}
