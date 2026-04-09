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
  nirajan: {
    male: "/nmale.pdf",
    female: "/nfemale.pdf",
  },
  shubhechchha: {
    male: "/smale.pdf",
    female: "/sfemale.pdf",
  },
} as const;

const INSTRUCTOR_OPTIONS = [
  { value: "nirajan", label: "Nirajan Dahal" },
  { value: "shubhechchha", label: "Shubhechchha Karki" },
] as const;

const GENDER_OPTIONS = ["male", "female"] as const;

type StudentGender = (typeof GENDER_OPTIONS)[number];
type InstructorType = (typeof INSTRUCTOR_OPTIONS)[number]["value"];

type CertificateData = {
  name: string;
  gender: StudentGender;
  courseLevel: string;
  courseDuration: string;
  completionDate: string;
  instructor: InstructorType;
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
  instructor: "nirajan",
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
  detailsFontFamily: "Arial, sans-serif",
};

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  try {
    const date = new Date(`${dateStr}T00:00:00Z`);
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

function normalizeText(value: string, maxLength = 120): string {
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

async function loadPdfJs(): Promise<PdfJsModule> {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  (pdfjs as any).GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";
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
  isBold = false,
) {
  if (!text.trim()) return;

  ctx.fillStyle = certificateStyle.color;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";

  let size = fontSize;
  const weight = isBold ? "600" : "400";
  let finalFont = `${weight} ${size}px ${fontFamily}`;

  while (size > 10) {
    ctx.font = finalFont;
    const metrics = ctx.measureText(text);
    if (metrics.width <= maxWidth) break;
    size -= 2;
    finalFont = `${weight} ${size}px ${fontFamily}`;
  }

  ctx.font = finalFont;
  ctx.fillText(text, x, y);
}

function resolveTemplatePath(instructor: InstructorType, gender: StudentGender) {
  return TEMPLATE_PATHS[instructor][gender];
}

async function generateCertificateCanvas(
  templatePath: string,
  data: CertificateData,
): Promise<HTMLCanvasElement> {
  const response = await fetch(templatePath);
  if (!response.ok) throw new Error("Failed to load certificate template");

  const arrayBuffer = await response.arrayBuffer();
  const pdfjs = await loadPdfJs();

  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  const page = await pdf.getPage(1);
  const viewport = page.getViewport({ scale: 2.5 });

  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Cannot get canvas context");

  await page.render({ canvasContext: ctx, viewport }).promise;

  const positions = TEMPLATE_PLACEMENTS[data.gender];
  const normalizedData = {
    ...data,
    name: normalizeText(data.name, 80),
    courseLevel: normalizeText(data.courseLevel, 20),
    courseDuration: normalizeText(data.courseDuration, 40),
  };

  drawText(
    ctx,
    normalizedData.name,
    canvas.width * positions.name.x,
    canvas.height * positions.name.y,
    canvas.width * positions.name.maxWidth,
    Math.max(48, Math.floor(canvas.width * 0.042)),
    certificateStyle.detailsFontFamily,
    "center",
  );

  drawText(
    ctx,
    normalizedData.courseLevel,
    canvas.width * positions.courseLevelInSentence.x,
    canvas.height * positions.courseLevelInSentence.y,
    canvas.width * positions.courseLevelInSentence.maxWidth,
    Math.max(28, Math.floor(canvas.width * 0.025)),
    certificateStyle.detailsFontFamily,
    "center",
  );

  drawText(
    ctx,
    normalizedData.courseLevel,
    canvas.width * positions.courseLevelInTable.x,
    canvas.height * positions.courseLevelInTable.y,
    canvas.width * positions.courseLevelInTable.maxWidth,
    36,
    certificateStyle.detailsFontFamily,
    "left",
  );

  drawText(
    ctx,
    normalizedData.courseDuration,
    canvas.width * positions.courseDuration.x,
    canvas.height * positions.courseDuration.y,
    canvas.width * positions.courseDuration.maxWidth,
    36,
    certificateStyle.detailsFontFamily,
    "left",
  );

  drawText(
    ctx,
    formatDate(normalizedData.completionDate),
    canvas.width * positions.completionDate.x,
    canvas.height * positions.completionDate.y,
    canvas.width * positions.completionDate.maxWidth,
    36,
    certificateStyle.detailsFontFamily,
    "left",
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
    return;
  }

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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const selectedTemplatePath = useMemo(() => {
    return resolveTemplatePath(formData.instructor, formData.gender);
  }, [formData.instructor, formData.gender]);

  const selectedTemplateLabel = useMemo(() => {
    const instructorLabel =
      INSTRUCTOR_OPTIONS.find((option) => option.value === formData.instructor)
        ?.label ?? "Instructor";
    const genderLabel = formData.gender === "male" ? "Male" : "Female";
    return `${instructorLabel} · ${genderLabel} Template`;
  }, [formData.instructor, formData.gender]);

  const isFormValid = useMemo(() => {
    return (
      normalizeText(formData.name).length > 0 &&
      normalizeText(formData.courseLevel).length > 0 &&
      normalizeText(formData.courseDuration).length > 0 &&
      normalizeText(formData.completionDate).length > 0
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
      const canvas = await generateCertificateCanvas(selectedTemplatePath, formData);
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
  }, [selectedTemplatePath, formData, isFormValid]);

  const handleDownload = useCallback(
    async (format: "pdf" | "png") => {
      if (!isFormValid) {
        setError("Please fill all required fields");
        return;
      }

      setLoading(true);
      setError("");

      try {
        const canvas = await generateCertificateCanvas(selectedTemplatePath, formData);
        const filename = `${sanitizeFilename(formData.name)}-${formData.instructor}-${formData.gender}-certificate`;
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
    [formData, isFormValid, selectedTemplatePath],
  );

  useEffect(() => {
    if (!previewUrl || !isFormValid) return;

    const timer = setTimeout(() => {
      generatePreview();
    }, 1000);

    return () => clearTimeout(timer);
  }, [formData, isFormValid, previewUrl, generatePreview]);

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-linear-to-br from-indigo-600 to-blue-600 rounded-xl">
            <Sparkles size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Certificate Generator
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
              Choose instructor and student details, then download the correct template instantly.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Student Information
            </h3>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Student Gender *
              </label>
              <div className="grid grid-cols-2 gap-2">
                {GENDER_OPTIONS.map((gender) => (
                  <button
                    key={gender}
                    type="button"
                    onClick={() => updateField("gender", gender)}
                    className={`py-2 px-3 rounded-lg font-medium transition-all ${
                      formData.gender === gender
                        ? "bg-indigo-600 text-white shadow-md"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                    }`}
                    aria-pressed={formData.gender === gender}
                  >
                    {gender.charAt(0).toUpperCase() + gender.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Enter student's full name"
                maxLength={80}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>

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

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Course Duration *
              </label>
              <input
                type="text"
                value={formData.courseDuration}
                onChange={(e) => updateField("courseDuration", e.target.value)}
                placeholder="e.g., 3 Months, 6 Weeks"
                maxLength={40}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>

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

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Instructor *
              </label>
              <select
                value={formData.instructor}
                onChange={(e) =>
                  updateField("instructor", e.target.value as InstructorType)
                }
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              >
                {INSTRUCTOR_OPTIONS.map((instructor) => (
                  <option key={instructor.value} value={instructor.value}>
                    {instructor.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-6">
              <div className="rounded-lg border border-indigo-200 dark:border-indigo-900/50 bg-indigo-50 dark:bg-indigo-900/20 p-3">
                <p className="text-sm text-indigo-900 dark:text-indigo-200 font-medium">
                  Active Template
                </p>
                <p className="text-sm text-indigo-700 dark:text-indigo-300 mt-1">
                  {selectedTemplateLabel}
                </p>
              </div>
            </div>

            <button
              onClick={generatePreview}
              disabled={!isFormValid || loading}
              className="w-full py-2.5 px-4 rounded-lg bg-linear-to-r from-indigo-600 to-blue-600 text-white font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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

          {error && (
            <div className="rounded-lg border border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-900/20 p-4 flex gap-3">
              <AlertCircle
                size={18}
                className="text-red-600 dark:text-red-400 shrink-0 mt-0.5"
              />
              <p className="text-sm text-red-800 dark:text-red-300">{error}</p>
            </div>
          )}

          {success && (
            <div className="rounded-lg border border-green-200 dark:border-green-900/40 bg-green-50 dark:bg-green-900/20 p-4 flex gap-3">
              <CheckCircle
                size={18}
                className="text-green-600 dark:text-green-400 shrink-0 mt-0.5"
              />
              <p className="text-sm text-green-800 dark:text-green-300">
                {success}
              </p>
            </div>
          )}

          {previewUrl && (
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-6 shadow-sm space-y-3">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Download Certificate
              </h3>

              <button
                onClick={() => handleDownload("png")}
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-lg border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-500 font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <FileImage size={16} />
                Download as PNG
              </button>

              <button
                onClick={() => handleDownload("pdf")}
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-lg border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-500 font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <FileText size={16} />
                Download as PDF
              </button>

              <p className="text-xs text-gray-500 dark:text-gray-400 pt-1">
                Downloads the selected instructor + student gender template.
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-6 shadow-sm sticky top-24">
            <div className="flex items-center justify-between mb-4 gap-3">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Certificate Preview
              </h3>
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 text-center">
                {selectedTemplateLabel}
              </span>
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
                    <strong>Generate Preview</strong> to see the certificate.
                  </p>
                </div>
              )}
            </div>

            {previewUrl && (
              <div className="mt-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/40">
                <p className="text-sm text-blue-900 dark:text-blue-200">
                  Preview is ready. Download in PNG or PDF format.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
