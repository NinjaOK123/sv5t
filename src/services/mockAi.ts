import { AIAnalysisResult, CriterionKey } from "../types";

export interface MockAnalysisInput {
  title?: string;
  description?: string;
  activityDate?: string;
  organization?: string;
  fileName?: string;
  volunteerDays?: number;
  extractedText?: string;
  documentType?: string;
  studentName?: string;
}

export function generateMockAiAnalysis(input: MockAnalysisInput): AIAnalysisResult {
  const text = `${input.title} ${input.description || ""} ${input.organization || ""} ${input.fileName || ""}`.toLowerCase();

  // 1. Tình nguyện tốt
  if (
    text.includes("mùa hè xanh") ||
    text.includes("hiến máu") ||
    text.includes("chủ nhật xanh") ||
    text.includes("tiếp sức mùa thi") ||
    text.includes("tình nguyện") ||
    text.includes("volunteer")
  ) {
    let days = input.volunteerDays || 1;
    let conf = 92;
    let docType = "Giấy chứng nhận tham gia Hoạt động Tình nguyện";
    let requirement = "Tích lũy ngày tình nguyện vì cộng đồng";

    if (text.includes("mùa hè xanh")) {
      days = 2;
      conf = 94;
      docType = "Giấy chứng nhận Chiến dịch Tình nguyện Mùa hè xanh";
      requirement = "Chiến dịch Mùa hè xanh (Tích lũy 2 ngày tình nguyện)";
    } else if (text.includes("hiến máu")) {
      days = 1;
      conf = 96;
      docType = "Giấy chứng nhận Hiến máu tình nguyện";
      requirement = "Hiến máu tình nguyện (Quy đổi 1 ngày tình nguyện)";
    } else if (text.includes("chủ nhật xanh")) {
      days = 2;
      conf = 88;
      docType = "Giấy xác nhận Ngày Chủ nhật xanh cấp Khoa";
      requirement = "Hoạt động bảo vệ môi trường Chủ nhật xanh (2 ngày)";
    } else if (text.includes("tiếp sức")) {
      days = 1;
      conf = 93;
      docType = "Giấy chứng nhận Tiếp sức mùa thi";
      requirement = "Tiếp sức mùa thi (1 ngày tình nguyện)";
    }

    return {
      documentType: docType,
      suggestedCriterion: "volunteering",
      suggestedCriterionName: "Tình nguyện tốt",
      suggestedRequirement: requirement,
      confidence: conf,
      volunteerDays: days,
      extractedInformation: {
        studentName: "Nguyễn Minh Anh",
        activityName: input.title,
        date: input.activityDate || "Năm học 2026–2027",
        organization: input.organization || "Đoàn - Hội Trường ĐH An Giang",
        achievement: "Hoàn thành tốt nhiệm vụ tình nguyện viên",
      },
      detectedItems: [
        "Đã nhận diện họ tên và mã số sinh viên",
        "Xác định cơ quan ban hành hợp lệ",
        `Đã tự động quy đổi tương đương: ${days} ngày tình nguyện`,
      ],
      missingInformation: conf < 90 ? ["Cần lưu trữ đối chiếu danh sách tổng kết hoạt động chính thức."] : [],
      explanation: `Văn bản ghi nhận hoạt động tình nguyện thực tế, đủ điều kiện tích lũy ${days} ngày vào tiêu chuẩn Tình nguyện tốt.`,
      recommendation: `Đã tự động cộng dồn ${days} ngày vào chỉ tiêu 5 ngày tình nguyện của năm học.`,
      analyzedAt: new Date().toISOString(),
    };
  }

  // 2. Hội nhập tốt
  if (
    text.includes("tiếng anh") ||
    text.includes("english") ||
    text.includes("ielts") ||
    text.includes("toeic") ||
    text.includes("vstep") ||
    text.includes("b1") ||
    text.includes("kỹ năng") ||
    text.includes("giao tiếp") ||
    text.includes("làm việc nhóm") ||
    text.includes("quốc tế") ||
    text.includes("giao lưu") ||
    text.includes("asean") ||
    text.includes("mekong")
  ) {
    if (text.includes("b1") || text.includes("vstep") || text.includes("ielts") || text.includes("toeic") || text.includes("tiếng anh")) {
      return {
        documentType: "Chứng chỉ Năng lực Ngoại ngữ Quốc gia/Quốc tế",
        suggestedCriterion: "integration",
        suggestedCriterionName: "Hội nhập tốt",
        suggestedRequirement: "Nhánh A: Ngoại ngữ đạt chuẩn B1 VSTEP hoặc tương đương trở lên",
        confidence: 98,
        extractedInformation: {
          studentName: "Nguyễn Minh Anh",
          activityName: "Kỳ thi đánh giá năng lực ngoại ngữ",
          date: input.activityDate || "2026",
          organization: input.organization || "Trung tâm Ngoại ngữ - AGU",
          achievement: "Đạt chuẩn Bậc 3/6 (B1 VSTEP)",
        },
        detectedItems: [
          "Xác thực mã chứng chỉ và thời hạn hiệu lực",
          "Đạt mức B1 quy định của Tiêu chuẩn Hội nhập tốt",
        ],
        missingInformation: [],
        explanation: "Chứng chỉ đáp ứng hoàn hảo điều kiện tiên quyết về Ngoại ngữ (Nhánh A).",
        recommendation: "Hồ sơ Nhánh A đã hợp lệ 100%. Tiếp tục duy trì các tiêu chí Kỹ năng và Giao lưu.",
        analyzedAt: new Date().toISOString(),
      };
    }

    if (text.includes("giao tiếp") || text.includes("làm việc nhóm") || text.includes("kỹ năng")) {
      return {
        documentType: "Giấy chứng nhận Tập huấn Kỹ năng thực hành xã hội",
        suggestedCriterion: "integration",
        suggestedCriterionName: "Hội nhập tốt",
        suggestedRequirement: "Nhánh B: Kỹ năng thực hành xã hội (Tập huấn/Huấn luyện)",
        confidence: 93,
        extractedInformation: {
          studentName: "Nguyễn Minh Anh",
          activityName: input.title,
          date: input.activityDate || "2026",
          organization: input.organization || "Hội Sinh viên ĐH An Giang",
          achievement: "Hoàn thành khóa học kỹ năng mềm",
        },
        detectedItems: [
          "Xác nhận thời lượng khóa học đạt chuẩn",
          "Đơn vị đào tạo trực thuộc Trường ĐH An Giang",
        ],
        missingInformation: [],
        explanation: "Đáp ứng 1 trong 2 tiêu chí kỹ năng xã hội bắt buộc ở Nhánh B.",
        recommendation: "Đã ghi nhận tiêu chí kỹ năng. Kiểm tra thêm tiêu chí kỹ năng thứ 2 để pass Nhánh B.",
        analyzedAt: new Date().toISOString(),
      };
    }

    return {
      documentType: "Xác nhận tham gia Hoạt động Hội nhập / Giao lưu Quốc tế",
      suggestedCriterion: "integration",
      suggestedCriterionName: "Hội nhập tốt",
      suggestedRequirement: "Nhánh C: Hoạt động giao lưu văn hóa, hội nhập quốc tế",
      confidence: 79,
      extractedInformation: {
        studentName: "Nguyễn Minh Anh",
        activityName: input.title,
        date: input.activityDate || "2026",
        organization: input.organization || "Phòng Quan hệ Đối ngoại AGU",
        achievement: "Tình nguyện viên điều phối",
      },
      detectedItems: [
        "Hoạt động có yếu tố quốc tế / đa văn hóa",
      ],
      missingInformation: [
        "Cần kiểm tra quyết định thành lập Ban điều phối hoặc giấy chứng nhận chính thức",
      ],
      explanation: "Văn bản phù hợp với hoạt động hội nhập Nhánh C nhưng cần bước xác thực danh sách.",
      recommendation: "Được ghi nhận ở mức Chờ xác minh (Pending Verification).",
      analyzedAt: new Date().toISOString(),
    };
  }

  // 3. Học tập tốt
  if (
    text.includes("nghiên cứu") ||
    text.includes("nckh") ||
    text.includes("học thuật") ||
    text.includes("clb") ||
    text.includes("olympic") ||
    text.includes("bài báo") ||
    text.includes("hội thảo") ||
    text.includes("sáng tạo") ||
    text.includes("học tập")
  ) {
    return {
      documentType: "Giấy chứng nhận Hoạt động Nghiên cứu / Học thuật Sinh viên",
      suggestedCriterion: "academics",
      suggestedCriterionName: "Học tập tốt",
      suggestedRequirement: "Tiêu chí học thuật bổ sung (NCKH / CLB học thuật / Giải thưởng)",
      confidence: 94,
      extractedInformation: {
        studentName: "Nguyễn Minh Anh",
        activityName: input.title,
        date: input.activityDate || "2026",
        organization: input.organization || "Khoa CNTT - ĐH An Giang",
        achievement: "Nghiệm thu đạt loại Tốt / Thành viên tích cực",
      },
      detectedItems: [
        "Xác nhận có chữ ký Lãnh đạo Khoa / Ban Chủ nhiệm CLB",
        "Có kết quả nghiệm thu hoặc quá trình tham gia",
      ],
      missingInformation: [],
      explanation: "Thỏa mãn 1 tiêu chí học thuật bổ sung theo quy định tiêu chuẩn Học tập tốt.",
      recommendation: "Kết hợp với điểm trung bình ĐTB >= 8.5 để hoàn thiện tiêu chuẩn Học tập tốt.",
      analyzedAt: new Date().toISOString(),
    };
  }

  // 4. Thể lực tốt
  if (
    text.includes("thể thao") ||
    text.includes("hội thao") ||
    text.includes("sinh viên khỏe") ||
    text.includes("thanh niên khỏe") ||
    text.includes("chạy bộ") ||
    text.includes("cầu lông") ||
    text.includes("bóng đá") ||
    text.includes("điền kinh") ||
    text.includes("huy chương")
  ) {
    const hasMedal = text.includes("nhất") || text.includes("nhì") || text.includes("ba") || text.includes("huy chương") || text.includes("giải");
    const isHealthyStudent = text.includes("sinh viên khỏe") || text.includes("thanh niên khỏe");

    if (hasMedal || isHealthyStudent) {
      return {
        documentType: "Chứng nhận Danh hiệu Thể thao / Sinh viên khỏe",
        suggestedCriterion: "physical",
        suggestedCriterionName: "Thể lực tốt",
        suggestedRequirement: isHealthyStudent ? "Đạt danh hiệu Sinh viên khỏe cấp Trường" : "Đạt giải thưởng thể thao cấp Trường trở lên",
        confidence: 92,
        extractedInformation: {
          studentName: "Nguyễn Minh Anh",
          activityName: input.title,
          date: input.activityDate || "2026",
          organization: input.organization || "Bộ môn GDTC - ĐH An Giang",
          achievement: hasMedal ? "Đạt giải thưởng / Huy chương chính thức" : "Đạt danh hiệu Sinh viên khỏe",
        },
        detectedItems: [
          "Xác định rõ thành tích / danh hiệu thể thao",
          "Đơn vị tổ chức cấp Trường hợp lệ",
        ],
        missingInformation: [],
        explanation: "Minh chứng đầy đủ căn cứ thỏa mãn 1 trong các phương án của tiêu chuẩn Thể lực tốt.",
        recommendation: "Đủ điều kiện hoàn thành tiêu chuẩn Thể lực tốt.",
        analyzedAt: new Date().toISOString(),
      };
    }

    // Incomplete case like Evidence 10
    return {
      documentType: "Giấy chứng nhận tham gia Hội thao",
      suggestedCriterion: "physical",
      suggestedCriterionName: "Thể lực tốt",
      suggestedRequirement: "Tham gia giải thể thao (Chưa xác định huy chương/danh hiệu)",
      confidence: 64,
      extractedInformation: {
        studentName: "Nguyễn Minh Anh",
        activityName: input.title,
        date: input.activityDate || "2026",
        organization: input.organization || "Trường ĐH An Giang",
        achievement: "Chứng nhận tham dự thi đấu",
      },
      detectedItems: [
        "Phát hiện tên sinh viên có tham gia giải đấu",
      ],
      missingInformation: [
        "Chưa ghi rõ đạt Huy chương Nhất/Nhì/Ba hoặc Danh hiệu Sinh viên khỏe cấp Trường",
      ],
      explanation: "Quy chế yêu cầu phải đạt giải hoặc danh hiệu Sinh viên khỏe. Giấy chứng nhận tham gia thông thường chưa đủ điều kiện pass.",
      recommendation: "Cần cập nhật giấy xác nhận đạt giải hoặc bổ sung chứng nhận Sinh viên khỏe.",
      analyzedAt: new Date().toISOString(),
    };
  }

  // 5. Đạo đức tốt
  if (
    text.includes("đảng viên") ||
    text.includes("bác") ||
    text.includes("đoàn") ||
    text.includes("thanh niên tiên tiến") ||
    text.includes("rèn luyện") ||
    text.includes("đạo đức") ||
    text.includes("pháp luật")
  ) {
    return {
      documentType: "Giấy khen / Chứng nhận Hoạt động Tư tưởng - Đạo đức",
      suggestedCriterion: "ethics",
      suggestedCriterionName: "Đạo đức tốt",
      suggestedRequirement: "Tiêu chí phụ: Thanh niên tiên tiến / Hoạt động chính trị tư tưởng",
      confidence: 95,
      extractedInformation: {
        studentName: "Nguyễn Minh Anh",
        activityName: input.title,
        date: input.activityDate || "2026",
        organization: input.organization || "Đoàn Trường ĐH An Giang",
        achievement: "Khen thưởng Thanh niên tiên tiến làm theo lời Bác",
      },
      detectedItems: [
        "Xác nhận danh hiệu từ cấp Trường trở lên",
        "Có dấu mộc quyết định khen thưởng",
      ],
      missingInformation: [],
      explanation: "Thỏa mãn tiêu chí phụ bắt buộc của tiêu chuẩn Đạo đức tốt.",
      recommendation: "Kết hợp với điểm rèn luyện >= 90 để hoàn tất tiêu chuẩn.",
      analyzedAt: new Date().toISOString(),
    };
  }

  // Default fallback
  return {
    documentType: "Văn bản / Giấy xác nhận thành tích sinh viên",
    suggestedCriterion: "ethics",
    suggestedCriterionName: "Đạo đức tốt",
    suggestedRequirement: "Hoạt động phong trào sinh viên",
    confidence: 70,
    extractedInformation: {
      studentName: "Nguyễn Minh Anh",
      activityName: input.title,
      date: input.activityDate || "2026",
      organization: input.organization || "Đại học An Giang",
    },
    detectedItems: ["Đã nhận diện thông tin cơ bản"],
    missingInformation: ["Cần sinh viên chỉ định rõ tiêu chuẩn SV5T muốn đăng ký"],
    explanation: "Minh chứng hỗ trợ hồ sơ rèn luyện và hoạt động phong trào của sinh viên.",
    recommendation: "Chọn tiêu chuẩn phù hợp và lưu minh chứng vào hệ thống.",
    analyzedAt: new Date().toISOString(),
  };
}
