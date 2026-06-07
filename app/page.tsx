"use client";

import React, { useState } from "react";

interface AIOutput {
  title: string;
  description: string;
  highlights: string[];
  notes: string[];
}

export default function AI3DSceneDescriber() {
  const [formData, setFormData] = useState({
    projectName: {
      value: "",
      error: "",
    },
    spaceType: {
      value: "",
      error: "",
    },
    shortDescription: {
      value: "",
      error: "",
    },
    targetAudience: {
      value: "",
      error: "",
    },
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<AIOutput | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: {
        value: value,
        error: "",
      },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setResult(null);

    let hasError = false;
    const updatedFormData = { ...formData };

    const fieldLabels: Record<string, string> = {
      projectName: "Tên dự án / Không gian 3D",
      spaceType: "Loại không gian",
      shortDescription: "Mô tả ngắn mục đích sử dụng",
      targetAudience: "Nhóm khách hàng mục tiêu",
    };

    for (const key in updatedFormData) {
      const fieldKey = key as keyof typeof formData;
      const value = updatedFormData[fieldKey].value;

      if (!value || value.trim() === "") {
        updatedFormData[fieldKey] = {
          ...updatedFormData[fieldKey],
          error: `${fieldLabels[fieldKey]} không được để trống!`,
        };
        hasError = true;
      } else {
        updatedFormData[fieldKey] = {
          ...updatedFormData[fieldKey],
          error: "",
        };
      }
    }

    setFormData(updatedFormData);

    if (hasError) return;

    setIsLoading(true);

    const payload = {
      projectName: formData.projectName.value,
      spaceType: formData.spaceType.value,
      shortDescription: formData.shortDescription.value,
      targetAudience: formData.targetAudience.value,
    };

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Mất kết nối với AI Server hoặc API Key gặp sự cố.");
      }

      const data = await response.json();
      setResult(data);
    } catch (error: any) {
      setErrorMessage(
        error.message || "Đã xảy ra lỗi không xác định. Vui lòng thử lại sau!",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 border-b border-slate-200 pb-6">
          <span className="text-base font-semibold text-blue-600 tracking-wider uppercase">
            Star Global Digital Twin
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            AI 3D Scene Describer
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Trợ lý AI tự động hóa việc tổ chức và xây dựng nội dung mô tả không
            gian số hóa 3D.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-sm shadow-sm sticky top-0 left-0 border border-slate-100 h-fit">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-base text-blue-600 font-bold">
                1
              </span>
              Thông tin không gian 3D
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-base font-semibold text-slate-700 mb-1">
                  Tên dự án / Không gian 3D
                  <span className="text-red-600"> *</span>
                </label>
                <input
                  type="text"
                  name="projectName"
                  autoComplete="off"
                  value={formData.projectName.value}
                  onChange={handleInputChange}
                  placeholder="Ví dụ: Căn hộ mẫu Alpha - Vinhomes"
                  className={`w-full px-4 py-2.5 rounded-sm border focus:outline-none focus:ring-2 text-base transition-all ${
                    formData.projectName.error
                      ? "border-red-400 focus:ring-red-200"
                      : "border-slate-200 focus:ring-blue-500"
                  }`}
                />
                {formData.projectName.error && (
                  <p className="mt-1 text-base text-red-500 font-medium">
                    {formData.projectName.error}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-base font-semibold text-slate-700 mb-1">
                  Loại không gian <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="spaceType"
                  autoComplete="off"
                  value={formData.spaceType.value}
                  onChange={handleInputChange}
                  placeholder="Ví dụ: Căn hộ, phòng ngủ"
                  className={`w-full px-4 py-2.5 rounded-sm border focus:outline-none focus:ring-2 text-base transition-all ${
                    formData.spaceType.error
                      ? "border-red-400 focus:ring-red-200"
                      : "border-slate-200 focus:ring-blue-500"
                  }`}
                />
                {formData.spaceType.error && (
                  <p className="mt-1 text-base text-red-500 font-medium">
                    {formData.spaceType.error}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-base font-semibold text-slate-700 mb-1">
                  Mô tả ngắn mục đích sử dụng
                  <span className="text-red-600"> *</span>
                </label>
                <textarea
                  name="shortDescription"
                  value={formData.shortDescription.value}
                  onChange={handleInputChange}
                  autoComplete="off"
                  rows={4}
                  placeholder="Nêu phong cách thiết kế, công dụng chính của không gian số hóa này..."
                  className={`w-full px-4 py-2.5 rounded-sm border focus:outline-none focus:ring-2 text-base transition-all resize-none ${
                    formData.shortDescription.error
                      ? "border-red-400 focus:ring-red-200"
                      : "border-slate-200 focus:ring-blue-500"
                  }`}
                />
                {formData.shortDescription.error && (
                  <p className="mt-1 text-base text-red-500 font-medium">
                    {formData.shortDescription.error}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-base font-semibold text-slate-700 mb-1">
                  Nhóm khách hàng mục tiêu
                  <span className="text-red-600"> *</span>
                </label>
                <input
                  type="text"
                  name="targetAudience"
                  value={formData.targetAudience.value}
                  onChange={handleInputChange}
                  placeholder="Ví dụ: Nhà đầu tư nước ngoài, gia đình trẻ..."
                  className={`w-full px-4 py-2.5 rounded-sm border focus:outline-none focus:ring-2 text-base transition-all ${
                    formData.targetAudience.error
                      ? "border-red-400 focus:ring-red-200"
                      : "border-slate-200 focus:ring-blue-500"
                  }`}
                />
                {formData.targetAudience.error && (
                  <p className="mt-1 text-base text-red-500 font-medium">
                    {formData.targetAudience.error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 px-4 rounded-sm font-medium text-base text-white shadow-sm transition-all flex items-center justify-center gap-2 ${
                  isLoading
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 active:scale-[0.98]"
                }`}
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Đang xử lý dữ liệu AI...
                  </>
                ) : (
                  "Bắt đầu phân tích & Tạo mô tả"
                )}
              </button>
            </form>
          </div>

          <div className="bg-white p-6 rounded-sm shadow-sm border border-slate-100 flex flex-col min-h-[400px]">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-base text-emerald-600 font-bold">
                2
              </span>
              Kết quả phân tích từ AI
            </h2>

            {!isLoading && !result && !errorMessage && (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-slate-100 rounded-sm bg-slate-50/50">
                <p className="text-base text-slate-400 max-w-sm">
                  Điền form bên trái và bấm nút khởi chạy để nhận kết quả phân
                  tích tự động từ mô hình LLM.
                </p>
              </div>
            )}

            {isLoading && (
              <div className="flex-1 space-y-5 animate-pulse">
                <div className="h-6 bg-slate-200 rounded w-2/3"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-slate-200 rounded"></div>
                  <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                </div>
                <div className="pt-4 space-y-2">
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                  <div className="h-3 bg-slate-200 rounded w-full"></div>
                  <div className="h-3 bg-slate-200 rounded w-full"></div>
                </div>
              </div>
            )}

            {errorMessage && (
              <div className="flex-1 flex items-center">
                <div className="w-full p-4 bg-rose-50 border border-rose-200 rounded-sm text-rose-700 text-base">
                  <p className="font-semibold mb-1"> Lỗi xử lý hệ thống:</p>
                  <p className="text-base opacity-90">{errorMessage}</p>
                </div>
              </div>
            )}

            {result && (
              <div className="flex-1 space-y-6 text-base overflow-y-auto">
                <div>
                  <h3 className="text-base font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Tiêu đề Marketing chuẩn
                  </h3>
                  <p className="text-base font-bold text-slate-900 border-l-4 border-blue-500 pl-3 py-0.5">
                    {result.title}
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Đoạn mô tả giới thiệu cuốn hút
                  </h3>
                  <p className="text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-sm italic">
                    "{result.description}"
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-400 uppercase tracking-wider mb-2">
                    3-5 Điểm nổi bật (AI đề xuất)
                  </h3>
                  <ul className="space-y-2">
                    {result.highlights.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-slate-700"
                      >
                        <span className="text-blue-500 font-bold mt-0.5">
                          •
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <h3 className="text-base font-bold text-amber-600 uppercase tracking-wider mb-2">
                    Lưu ý chuyên môn khi quét/số hóa 3D
                  </h3>
                  <ul className="space-y-2 bg-amber-50/50 p-3 rounded-sm border border-amber-100">
                    {result.notes.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-slate-700 text-base"
                      >
                        <span className="text-amber-500 mt-0.5">💡</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
