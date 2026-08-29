import express from "express";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "20mb" }));

  // Shared Gemini client utility
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI | null {
    if (!process.env.GEMINI_API_KEY) {
      return null;
    }
    if (!aiClient) {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
      timestamp: new Date().toISOString(),
    });
  });

  // AI Evidence Analysis endpoint
  app.post("/api/gemini/analyze-evidence", async (req, res) => {
    try {
      const { title, description, activityDate, organization, imageBase64, mimeType } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.status(200).json({
          isFallback: true,
          message: "Gemini API key is not configured. Falling back to built-in Mock AI analyzer.",
        });
      }

      const prompt = `Bạn là chuyên gia thẩm định hồ sơ danh hiệu "Sinh viên 5 tốt" (tiêu chuẩn Trường Đại học An Giang giai đoạn 2026–2028).
Hãy phân tích chứng nhận/minh chứng sau đây và trích xuất thông tin có cấu trúc dưới định dạng JSON:

Thông tin văn bản/minh chứng:
- Tiêu đề minh chứng: "${title || "Không có tiêu đề"}"
- Mô tả: "${description || "Không có mô tả"}"
- Đơn vị tổ chức/cấp: "${organization || "Chưa rõ"}"
- Thời gian: "${activityDate || "Chưa rõ"}"

Quy chế 5 tiêu chuẩn SV5T:
1. "ethics" (Đạo đức tốt): rèn luyện >=90, không vi phạm, hoạt động tư tưởng/đoàn thể/gương người tốt
2. "academics" (Học tập tốt): ĐTB >=8.5/10, NCKH, CLB học thuật, giải học thuật, bài báo, Olympic
3. "physical" (Thể lực tốt): Sinh viên khỏe/Thanh niên khỏe, huy chương/giải thể thao, đội tuyển trường, hoặc diện miễn giảm
4. "volunteering" (Tình nguyện tốt): Tổng tích lũy >= 5 ngày tình nguyện/năm học (Mùa hè xanh, Tiếp sức mùa thi, Hiến máu = 1 ngày, Chủ nhật xanh, v.v.)
5. "integration" (Hội nhập tốt): Tiếng Anh B1/ngoại ngữ 2 + Kỹ năng thực hành xã hội (>=2 tiêu chí) + Hoạt động hội nhập/giao lưu quốc tế (>=1 tiêu chí)

Yêu cầu trả về định dạng JSON thuần túy (không kèm markdown \`\`\`json) với schema sau:
{
  "documentType": "Tên loại văn bản (ví dụ: Giấy chứng nhận tham gia chiến dịch tình nguyện)",
  "suggestedCriterion": "ethics" | "academics" | "physical" | "volunteering" | "integration",
  "suggestedCriterionName": "Tên tiêu chuẩn tiếng Việt (ví dụ: Tình nguyện tốt)",
  "suggestedRequirement": "Mô tả tiêu chí cụ thể được đáp ứng",
  "confidence": 85,
  "volunteerDays": 0,
  "extractedInformation": {
    "studentName": "Tên sinh viên nếu phát hiện",
    "activityName": "Tên hoạt động",
    "date": "Ngày diễn ra",
    "organization": "Đơn vị cấp/chứng nhận",
    "achievement": "Thành tích/vai trò",
    "certificateNumber": "Số hiệu/mã chứng nhận nếu có"
  },
  "detectedItems": [
    "Đã xác định tên hoạt động",
    "Đã xác định đơn vị tổ chức"
  ],
  "missingInformation": [
    "Những thông tin còn thiếu hoặc cần bổ sung xác minh"
  ],
  "explanation": "Giải thích ngắn gọn tại sao minh chứng này phù hợp với tiêu chuẩn",
  "recommendation": "Lời khuyên hành động cụ thể cho sinh viên"
}`;

      const contents: any[] = [];
      if (imageBase64 && mimeType) {
        contents.push({
          parts: [
            {
              inlineData: {
                data: imageBase64,
                mimeType: mimeType,
              },
            },
            {
              text: prompt,
            },
          ],
        });
      } else {
        contents.push({
          parts: [{ text: prompt }],
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: contents,
        config: {
          responseMimeType: "application/json",
          systemInstruction: "Bạn là AI Thẩm định Minh chứng Sinh viên 5 tốt thông minh, chính xác, khách quan.",
        },
      });

      const responseText = response.text || "{}";
      let parsed;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        const clean = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
        parsed = JSON.parse(clean);
      }

      res.json({
        isFallback: false,
        result: parsed,
      });
    } catch (err: any) {
      console.error("Gemini Analyze Error:", err);
      res.status(200).json({
        isFallback: true,
        error: err.message,
        message: "Gemini analysis encountered an error. Falling back to Mock AI analyzer.",
      });
    }
  });

  // AI Advisor Endpoint
  app.post("/api/gemini/advisor", async (req, res) => {
    try {
      const { studentProfile, ruleResults } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.status(200).json({
          isFallback: true,
          message: "Gemini API key is not configured. Falling back to built-in Mock Advisor.",
        });
      }

      const prompt = `Dưới đây là dữ liệu sinh viên và kết quả kiểm tra tiêu chuẩn Sinh viên 5 tốt (ĐH An Giang 2026–2028):
Sinh viên: ${JSON.stringify(studentProfile)}
Kết quả Rule Engine: ${JSON.stringify(ruleResults)}

Hãy phân tích toàn diện, chỉ rõ điểm mạnh, các điều kiện còn thiếu, và đề xuất lộ trình hành động ưu tiên cao/trung bình/thấp giúp sinh viên hoàn thiện hồ sơ SV5T nhanh nhất.

Trả về JSON thuần túy (không markdown wrapper):
{
  "summary": "Tóm tắt tổng quan 2-3 câu về tình trạng hồ sơ",
  "strengths": ["Điểm mạnh 1", "Điểm mạnh 2"],
  "gaps": ["Khoảng cách/tiêu chí chưa đạt 1", "Khoảng cách 2"],
  "priorities": [
    {
      "level": "HIGH" | "MEDIUM" | "LOW",
      "title": "Tiêu đề hành động",
      "criterion": "ethics" | "academics" | "physical" | "volunteering" | "integration",
      "reason": "Lý do ưu tiên",
      "actionSteps": ["Bước 1", "Bước 2", "Bước 3"],
      "estimatedDays": "3-5 ngày"
    }
  ],
  "motivationalQuote": "Lời động viên sinh viên tiếp tục phấn đấu"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          systemInstruction: "Bạn là Cố vấn Thông minh Sinh viên 5 tốt SV5T AI tận tâm, chi tiết và chính xác.",
        },
      });

      const responseText = response.text || "{}";
      let parsed;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        const clean = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
        parsed = JSON.parse(clean);
      }

      res.json({
        isFallback: false,
        result: parsed,
      });
    } catch (err: any) {
      console.error("Gemini Advisor Error:", err);
      res.status(200).json({
        isFallback: true,
        error: err.message,
      });
    }
  });

  // Vite middleware in dev or static in prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SV5T AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
