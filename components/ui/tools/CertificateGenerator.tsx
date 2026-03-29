"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { jsPDF } from "jspdf";

import {
  FileImage,
  FileText,
  Sparkles,
  AlertCircle,
  CheckCircle,
  Loader,
} from "lucide-react";

const TEMPLATE_PATHS = {
  male: "/male-certificate.pdf",
  female: "/female-certificate.pdf",
} as const;

type TemplateType = keyof typeof TEMPLATE_PATHS;

type CertificateData = {
  name: string;
  gender: "male" | "female";
  courseLevel: string;
  courseDuration: string;
  completionDate: string;
  instructor: string;
};

type PdfJsModule = {
  GlobalWorkerOptions: { workerSrc: string };
  getDocument: (params: { data: ArrayBuffer; disableWorker?: boolean }) => {
    promise: Promise<{
      getPage: (pageNumber: number) => Promise<{
        getViewport: (params: { scale: number }) => {
          width: number;
          height: number;
        };
        render: (params: {
          canvasContext: CanvasRenderingContext2D;
          viewport: { width: number; height: number };
        }) => { promise: Promise<void> };
      }>;
    }>;
  };
};

const initialFormData: CertificateData = {
  name: "",
  gender: "male",
  courseLevel: "A1",
  courseDuration: "3 Months",
  completionDate: "",
  instructor: "",
};

const TEMPLATE_PLACEMENTS = {
  male: {
    name: { x: 0.515, y: 0.408, maxWidth: 0.75, align: "center" as const },
    courseLevelInSentence: {
      x: 0.513,
      y: 0.485,
      maxWidth: 0.12,
      align: "center" as const,
    },
    courseLevelInTable: {
      x: 0.28,
      y: 0.669,
      maxWidth: 0.15,
      align: "left" as const,
    },
    courseDuration: {
      x: 0.314,
      y: 0.694,
      maxWidth: 0.3,
      align: "left" as const,
    },
    completionDate: {
      x: 0.315,
      y: 0.718,
      maxWidth: 0.3,
      align: "left" as const,
    },
  },
  female: {
    name: { x: 0.518, y: 0.415, maxWidth: 0.75, align: "center" as const },
    courseLevelInSentence: {
      x: 0.515,
      y: 0.485,
      maxWidth: 0.12,
      align: "center" as const,
    },
    courseLevelInTable: {
      x: 0.28,
      y: 0.669,
      maxWidth: 0.15,
      align: "left" as const,
    },
    courseDuration: {
      x: 0.31,
      y: 0.692,
      maxWidth: 0.3,
      align: "left" as const,
    },
    completionDate: {
      x: 0.31,
      y: 0.718,
      maxWidth: 0.3,
      align: "left" as const,
    },
  },
};

const certificateStyle = {
  color: "#2f2f2f",
  nameFontFamily: "Georgia, 'Times New Roman', serif",
  detailsFontFamily: "Arial, sans-serif",
};

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  try {
    const date = new Date(dateStr + "T00:00:00Z");
    if (isNaN(date.getTime())) return dateStr;
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch {
    return dateStr;
  }
}

async function loadPdfJs(): Promise<PdfJsModule> {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  // Set worker source to the public folder
  (pdfjs as any).GlobalWorkerOptions.workerSrc = `/pdf.worker.min.js`;
  return pdfjs as unknown as PdfJsModule;
}

function drawText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  fontSize: number,
  fontFamily: string,
  align: "left" | "center" = "center",
  isBold: boolean = false,
) {
  if (!text.trim()) return;

  ctx.fillStyle = certificateStyle.color;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";

  let size = fontSize;
  const weight = isBold ? "600" : "400";
  let finalFont = `${weight} ${size}px ${fontFamily}`;

  // Test the text width and reduce font size if needed
  while (size > 10) {
    ctx.font = finalFont;
    const metrics = ctx.measureText(text);
    if (metrics.width <= maxWidth) {
      break;
    }
    size -= 2;
    finalFont = `${weight} ${size}px ${fontFamily}`;
  }

  ctx.font = finalFont;
  ctx.fillText(text, x, y);
}

async function generateCertificateCanvas(
  template: TemplateType,
  data: CertificateData,
): Promise<HTMLCanvasElement> {
  const response = await fetch(TEMPLATE_PATHS[template]);
  if (!response.ok) throw new Error("Failed to load certificate template");

  const arrayBuffer = await response.arrayBuffer();
  const pdfjs = await loadPdfJs();

  const pdf = await pdfjs.getDocument({
    data: arrayBuffer,
  }).promise;
  const page = await pdf.getPage(1);
  const viewport = page.getViewport({ scale: 2.5 });

  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Cannot get canvas context");

  await page.render({ canvasContext: ctx, viewport }).promise;

  const positions = TEMPLATE_PLACEMENTS[template];

  // Draw name
  drawText(
    ctx,
    data.name,
    canvas.width * positions.name.x,
    canvas.height * positions.name.y,
    canvas.width * positions.name.maxWidth,
    Math.max(48, Math.floor(canvas.width * 0.042)),
    certificateStyle.detailsFontFamily,
    "center",
    false,
  );

  // Draw course level in sentence (in the dashed area)
  drawText(
    ctx,
    data.courseLevel,
    canvas.width * positions.courseLevelInSentence.x,
    canvas.height * positions.courseLevelInSentence.y,
    canvas.width * positions.courseLevelInSentence.maxWidth,
    Math.max(28, Math.floor(canvas.width * 0.025)),
    certificateStyle.detailsFontFamily,
    "center",
    false,
  );

  // Draw course level in table (below in the Course Level: row)
  drawText(
    ctx,
    data.courseLevel,
    canvas.width * positions.courseLevelInTable.x,
    canvas.height * positions.courseLevelInTable.y,
    canvas.width * positions.courseLevelInTable.maxWidth,
    36,
    certificateStyle.detailsFontFamily,
    "left",
    false,
  );

  // Draw duration
  drawText(
    ctx,
    data.courseDuration,
    canvas.width * positions.courseDuration.x,
    canvas.height * positions.courseDuration.y,
    canvas.width * positions.courseDuration.maxWidth,
    36,
    certificateStyle.detailsFontFamily,
    "left",
    false,
  );

  // Draw completion date
  drawText(
    ctx,
    formatDate(data.completionDate),
    canvas.width * positions.completionDate.x,
    canvas.height * positions.completionDate.y,
    canvas.width * positions.completionDate.maxWidth,
    36,
    certificateStyle.detailsFontFamily,
    "left",
    false,
  );

  return canvas;
}

function downloadFile(
  canvas: HTMLCanvasElement,
  filename: string,
  format: "pdf" | "png",
) {
  if (format === "png") {
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `${filename}.png`;
    link.click();
  } else {
    const width = canvas.width;
    const height = canvas.height;
    const orientation = width > height ? "landscape" : "portrait";
    const pdf = new jsPDF({
      orientation,
      unit: "px",
      format: [width, height],
    });
    const imageData = canvas.toDataURL("image/png");
    pdf.addImage(imageData, "PNG", 0, 0, width, height);
    pdf.save(`${filename}.pdf`);
  }
}

function sanitizeFilename(name: string): string {
  return (
    name
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-zA-Z0-9-]/g, "")
      .toLowerCase() || "certificate"
  );
}

export default function CertificateGenerator() {
  const [formData, setFormData] = useState<CertificateData>(initialFormData);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [selectedTemplate, setSelectedTemplate] =
    useState<TemplateType>("male");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const isFormValid = useMemo(() => {
    return (
      formData.name.trim().length > 0 &&
      formData.courseLevel.trim().length > 0 &&
      formData.courseDuration.trim().length > 0 &&
      formData.completionDate.trim().length > 0
    );
  }, [formData]);

  const updateField = <K extends keyof CertificateData>(
    key: K,
    value: CertificateData[K],
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setError("");
    setSuccess("");
  };

  const generatePreview = useCallback(async () => {
    if (!isFormValid) {
      setError("Please fill all required fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const canvas = await generateCertificateCanvas(
        selectedTemplate,
        formData,
      );
      setPreviewUrl(canvas.toDataURL("image/png"));
      setSuccess("Preview generated successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to generate preview";
      setError(message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selectedTemplate, formData, isFormValid]);

  const handleDownload = useCallback(
    async (format: "pdf" | "png", gender?: "male" | "female") => {
      const template: TemplateType = gender || formData.gender;

      if (!isFormValid) {
        setError("Please fill all required fields");
        return;
      }

      setLoading(true);
      setError("");

      try {
        const canvas = await generateCertificateCanvas(template, formData);
        const filename = `${sanitizeFilename(formData.name)}-${template}-certificate`;
        downloadFile(canvas, filename, format);
        setSuccess(
          `Certificate downloaded successfully as ${format.toUpperCase()}!`,
        );
        setTimeout(() => setSuccess(""), 3000);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : `Failed to download ${format.toUpperCase()}`;
        setError(message);
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [formData, isFormValid],
  );

  // Auto-generate preview when form changes
  useEffect(() => {
    if (!previewUrl || !isFormValid) return;

    const timer = setTimeout(() => {
      generatePreview();
    }, 1000);

    return () => clearTimeout(timer);
  }, [formData, isFormValid, previewUrl, generatePreview]);

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-xl">
            <Sparkles size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Certificate Generator
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
              Create professional certificates for your students with ease
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Form */}
        <div className="lg:col-span-1 space-y-4">
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Student Information
            </h3>

            {/* Student Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Enter student's full name"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>

            {/* Gender Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Gender (Template) *
              </label>
              <div className="grid grid-cols-2 gap-2">
                {["male", "female"].map((gender) => (
                  <button
                    key={gender}
                    onClick={() => {
                      updateField("gender", gender as "male" | "female");
                      setSelectedTemplate(gender as TemplateType);
                    }}
                    className={`py-2 px-3 rounded-lg font-medium transition-all ${
                      formData.gender === gender
                        ? "bg-indigo-600 text-white shadow-md"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                    }`}
                  >
                    {gender.charAt(0).toUpperCase() + gender.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Course Level */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Language Level *
              </label>
              <select
                value={formData.courseLevel}
                onChange={(e) => updateField("courseLevel", e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              >
                <option value="A1">A1 - Beginner</option>
                <option value="A2">A2 - Elementary</option>
                <option value="B1">B1 - Intermediate</option>
                <option value="B2">B2 - Upper Intermediate</option>
                <option value="C1">C1 - Advanced</option>
                <option value="C2">C2 - Mastery</option>
              </select>
            </div>

            {/* Course Duration */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Course Duration *
              </label>
              <input
                type="text"
                value={formData.courseDuration}
                onChange={(e) => updateField("courseDuration", e.target.value)}
                placeholder="e.g., 3 Months, 6 Weeks"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>

            {/* Completion Date */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Completion Date *
              </label>
              <input
                type="date"
                value={formData.completionDate}
                onChange={(e) => updateField("completionDate", e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>

            {/* Instructor Name (Optional) */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Instructor Name
              </label>
              <input
                type="text"
                value={formData.instructor}
                onChange={(e) => updateField("instructor", e.target.value)}
                placeholder="Optional instructor name"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>

            {/* Generate Preview Button */}
            <button
              onClick={generatePreview}
              disabled={!isFormValid || loading}
              className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader size={16} className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Generate Preview
                </>
              )}
            </button>
          </div>

          {/* Status Messages */}
          {error && (
            <div className="rounded-lg border border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-900/20 p-4 flex gap-3">
              <AlertCircle
                size={18}
                className="text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5"
              />
              <p className="text-sm text-red-800 dark:text-red-300">{error}</p>
            </div>
          )}

          {success && (
            <div className="rounded-lg border border-green-200 dark:border-green-900/40 bg-green-50 dark:bg-green-900/20 p-4 flex gap-3">
              <CheckCircle
                size={18}
                className="text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5"
              />
              <p className="text-sm text-green-800 dark:text-green-300">
                {success}
              </p>
            </div>
          )}

          {/* Download Buttons */}
          {previewUrl && (
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-6 shadow-sm space-y-3">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Download Certificate
              </h3>

              <button
                onClick={() => handleDownload("png", formData.gender)}
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-lg border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-500 font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <FileImage size={16} />
                Download as PNG
              </button>

              <button
                onClick={() => handleDownload("pdf", formData.gender)}
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-lg border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-500 font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <FileText size={16} />
                Download as PDF
              </button>

              <div className="pt-3 border-t border-gray-200 dark:border-gray-800 space-y-2">
                <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                  Download Both Templates:
                </p>
                <button
                  onClick={() => handleDownload("png", "male")}
                  disabled={loading}
                  className="w-full py-2 px-3 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Male Template (PNG)
                </button>
                <button
                  onClick={() => handleDownload("pdf", "male")}
                  disabled={loading}
                  className="w-full py-2 px-3 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Male Template (PDF)
                </button>
                <button
                  onClick={() => handleDownload("png", "female")}
                  disabled={loading}
                  className="w-full py-2 px-3 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Female Template (PNG)
                </button>
                <button
                  onClick={() => handleDownload("pdf", "female")}
                  disabled={loading}
                  className="w-full py-2 px-3 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Female Template (PDF)
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Preview */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-6 shadow-sm sticky top-24">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Certificate Preview
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedTemplate("male")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedTemplate === "male"
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  Male
                </button>
                <button
                  onClick={() => setSelectedTemplate("female")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedTemplate === "female"
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  Female
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4 min-h-96 flex items-center justify-center overflow-auto">
              {previewUrl ? (
                <div className="relative w-full">
                  <img
                    src={previewUrl}
                    alt="Certificate preview"
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                </div>
              ) : (
                <div className="text-center">
                  <FileImage size={48} className="mx-auto text-gray-400 mb-3" />
                  <p className="text-gray-600 dark:text-gray-400">
                    Fill in all details and click
                    <br />
                    <strong>"Generate Preview"</strong> to see the certificate
                  </p>
                </div>
              )}
            </div>

            {previewUrl && (
              <div className="mt-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/40">
                <p className="text-sm text-blue-900 dark:text-blue-200">
                  ✓ Preview is ready. You can now download the certificate in
                  PNG or PDF format.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
