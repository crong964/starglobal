import { NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { projectName, spaceType, shortDescription, targetAudience } = body;

    if (
      !projectName?.trim() ||
      !shortDescription?.trim() ||
      !targetAudience?.trim()
    ) {
      return NextResponse.json(
        { error: "Thiếu thông tin bắt buộc. Vui lòng điền đầy đủ các trường!" },
        { status: 400 },
      );
    }

    const jsonSchema = {
      type: Type.OBJECT,
      properties: {
        title: {
          type: Type.STRING,
          description:
            "Tiêu đề mô tả dự án chuẩn, thu hút cho trang giới thiệu.",
        },
        description: {
          type: Type.STRING,
          description:
            "Đoạn mô tả ngắn hấp dẫn phù hợp với ngành BĐS, bán lẻ hoặc triển lãm.",
        },
        highlights: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description:
            "Danh sách từ 3 đến 5 điểm nổi bật nhất của loại không gian này.",
        },
        notes: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description:
            "Các gợi ý/lưu ý chuyên môn quan trọng khi thực hiện quét hoặc số hóa 3D không gian này.",
        },
      },
      required: ["title", "description", "highlights", "notes"],
    };

    const prompt = `
      Bạn là một chuyên gia Content Marketing cấp cao kiêm Kỹ sư giải pháp Không gian số hóa 3D (Smart Digital Twin).
      Hãy phân tích các thông tin đầu vào sau đây để tạo nội dung tối ưu:

      - Tên dự án/không gian: ${projectName}
      - Loại không gian: ${spaceType}
      - Mô tả ngắn từ người dùng: ${shortDescription}
      - Nhóm khách hàng mục tiêu: ${targetAudience}

      Yêu cầu: Hãy đóng vai chuyên gia ngành để viết tiêu đề, đoạn mô tả có tone giọng phù hợp (cuốn hút, chuyên nghiệp). Đồng thời tự đề xuất các điểm nổi bật và các lưu ý kỹ thuật khi thực hiện quét 3D (Matterport, Laser Scanning, LiDAR...) dựa trên loại không gian được cung cấp.
    `;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.3,
        responseMimeType: "application/json",
        responseSchema: jsonSchema,
      },
    });

    const textResult = response.text;

    if (!textResult) {
      throw new Error("Mô hình AI không trả về dữ liệu.");
    }

    const jsonResult = JSON.parse(textResult);

    return NextResponse.json(jsonResult);
  } catch (error: any) {
    console.error("Lỗi hệ thống API Backend:", error);

    return NextResponse.json(
      {
        error:
          "Xử lý AI thất bại: " +
          (error.message || "Lỗi không xác định từ Server."),
      },
      { status: 500 },
    );
  }
}
