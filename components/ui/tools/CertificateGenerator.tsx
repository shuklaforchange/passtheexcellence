"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { jsPDF } from "jspdf";
import Image from "next/image";
import { FileImage, FileText, Move, Sparkles } from "lucide-react";

const TEMPLATE_PATHS = {
  male: "/male-certificate.pdf",
  female: "/female-certificate.pdf",
} as const;

type TemplateType = keyof typeof TEMPLATE_PATHS;

type CertificateForm = {
  name: string;
  gender: "male" | "female";
  courseLevel: string;
  courseDuration: string;
  completionDate: string;
};

type PdfJsModule = {
  GlobalWorkerOptions: { workerSrc: string };
  getDocument: (params: { data: ArrayBuffer; disableWorker?: boolean }) => {
    promise: Promise<{
      getPage: (pageNumber: number) => Promise<{
        getViewport: (params: { scale: number }) => { width: number; height: number };
        render: (params: {
          canvasContext: CanvasRenderingContext2D;
          viewport: { width: number; height: number };
        }) => { promise: Promise<void> };
      }>;
    }>;
  };
};

type Alignment = "center" | "left";

type FieldPlacement = {
  x: number;
  y: number;
  maxWidth: number;
  align: Alignment;
};

type TemplatePlacement = {
  name: FieldPlacement;
  courseLevelSentence: FieldPlacement;
  courseLevelTable: FieldPlacement;
  courseDuration: FieldPlacement;
  completionDate: FieldPlacement;
};

type PlacementAdjustments = {
  nameX: number;
  nameY: number;
  courseLevelSentenceX: number;
  courseLevelSentenceY: number;
  courseLevelTableX: number;
  courseLevelTableY: number;
  courseDurationX: number;
  courseDurationY: number;
  completionDateX: number;
  completionDateY: number;
};

type DragFieldConfig = {
  id: string;
  label: string;
  baseKey: keyof TemplatePlacement;
  xKey: keyof PlacementAdjustments;
  yKey: keyof PlacementAdjustments;
  getValue: (form: CertificateForm) => string;
};

type DragState = {
  template: TemplateType;
  xKey: keyof PlacementAdjustments;
  yKey: keyof PlacementAdjustments;
  baseX: number;
  baseY: number;
  startClientX: number;
  startClientY: number;
  startX: number;
  startY: number;
};

const initialForm: CertificateForm = {
  name: "",
  gender: "male",
  courseLevel: "A1",
  courseDuration: "3 Months",
  completionDate: "",
};

const emptyPlacementAdjustments = (): PlacementAdjustments => ({
  nameX: 0,
  nameY: 0,
  courseLevelSentenceX: 0,
  courseLevelSentenceY: 0,
  courseLevelTableX: 0,
  courseLevelTableY: 0,
  courseDurationX: 0,
  courseDurationY: 0,
  completionDateX: 0,
  completionDateY: 0,
});

const TEMPLATE_PLACEMENTS: Record<TemplateType, TemplatePlacement> = {
  male: {
    name: { x: 0.5, y: 0.446, maxWidth: 0.62, align: "center" },
    courseLevelSentence: { x: 0.525, y: 0.57, maxWidth: 0.12, align: "center" },
    courseLevelTable: { x: 0.365, y: 0.666, maxWidth: 0.19, align: "left" },
    courseDuration: { x: 0.365, y: 0.699, maxWidth: 0.23, align: "left" },
    completionDate: { x: 0.703, y: 0.731, maxWidth: 0.23, align: "left" },
  },
  female: {
    name: { x: 0.5, y: 0.448, maxWidth: 0.62, align: "center" },
    courseLevelSentence: { x: 0.525, y: 0.571, maxWidth: 0.12, align: "center" },
    courseLevelTable: { x: 0.366, y: 0.667, maxWidth: 0.19, align: "left" },
    courseDuration: { x: 0.366, y: 0.701, maxWidth: 0.23, align: "left" },
    completionDate: { x: 0.704, y: 0.732, maxWidth: 0.23, align: "left" },
  },
};

const certificateTextStyle = {
  color: "#2f2f2f",
  nameFontFamily: "Times New Roman, Georgia, serif",
  fieldFontFamily: "Georgia, Times New Roman, serif",
};

const DRAG_FIELDS: DragFieldConfig[] = [
  {
    id: "name",
    label: "Name",
    baseKey: "name",
    xKey: "nameX",
    yKey: "nameY",
    getValue: (form) => form.name || "Student Name",
  },
  {
    id: "course-level-sentence",
    label: "Level in Sentence",
    baseKey: "courseLevelSentence",
    xKey: "courseLevelSentenceX",
    yKey: "courseLevelSentenceY",
    getValue: (form) => form.courseLevel,
  },
  {
    id: "course-level-row",
    label: "Course Level (Row)",
    baseKey: "courseLevelTable",
    xKey: "courseLevelTableX",
    yKey: "courseLevelTableY",
    getValue: (form) => form.courseLevel,
  },
  {
    id: "duration",
    label: "Course Duration",
    baseKey: "courseDuration",
    xKey: "courseDurationX",
    yKey: "courseDurationY",
    getValue: (form) => form.courseDuration,
  },
  {
    id: "completion-date",
    label: "Completion Date",
    baseKey: "completionDate",
    xKey: "completionDateX",
    yKey: "completionDateY",
    getValue: (form) => formatDate(form.completionDate) || "Completion Date",
  },
];

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function formatDate(dateValue: string) {
  if (!dateValue) {
    return "";
  }

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

function triggerBrowserDownload(fileName: string, dataUrl: string) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = fileName;
  link.click();
}

function drawFittedText(params: {
  context: CanvasRenderingContext2D;
  text: string;
  x: number;
  y: number;
  maxWidth: number;
  baseFontSize: number;
  minFontSize: number;
  fontFamily: string;
  fontWeight: number;
  align: Alignment;
}) {
  const {
    context,
    text,
    x,
    y,
    maxWidth,
    baseFontSize,
    minFontSize,
    fontFamily,
    fontWeight,
    align,
  } = params;

  if (!text.trim()) {
    return;
  }

  context.textAlign = align;
  let size = baseFontSize;

  while (size > minFontSize) {
    context.font = `${fontWeight} ${size}px ${fontFamily}`;
    if (context.measureText(text).width <= maxWidth) {
      break;
    }
    size -= 1;
  }

  context.fillText(text, x, y);
}

function toDownloadBaseFileName(name: string) {
  return name.trim().replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-_]/g, "").toLowerCase() || "certificate";
}

function applyPlacement(
  basePlacement: FieldPlacement,
  width: number,
  height: number,
  adjustmentX: number,
  adjustmentY: number,
) {
  return {
    x: width * (basePlacement.x + adjustmentX),
    y: height * (basePlacement.y + adjustmentY),
    maxWidth: width * basePlacement.maxWidth,
    align: basePlacement.align,
  };
}

async function loadPdfJs() {
  const pdfjs = (await import("pdfjs-dist/legacy/build/pdf.mjs")) as unknown as PdfJsModule;
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
  return pdfjs;
}

async function buildCertificateCanvas(
  template: TemplateType,
  form: CertificateForm,
  adjustmentsByTemplate: Record<TemplateType, PlacementAdjustments>,
) {
  const templateResponse = await fetch(TEMPLATE_PATHS[template]);
  if (!templateResponse.ok) {
    throw new Error("Certificate template could not be loaded.");
  }

  const templateBytes = await templateResponse.arrayBuffer();
  const pdfjs = await loadPdfJs();
  const pdf = await pdfjs.getDocument({ data: templateBytes, disableWorker: true }).promise;
  const page = await pdf.getPage(1);
  const viewport = page.getViewport({ scale: 2.4 });

  const canvas = document.createElement("canvas");
  canvas.width = Math.floor(viewport.width);
  canvas.height = Math.floor(viewport.height);

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Canvas context is unavailable.");
  }

  await page.render({ canvasContext: context, viewport }).promise;

  const w = canvas.width;
  const h = canvas.height;
  const basePlacement = TEMPLATE_PLACEMENTS[template];
  const adjustment = adjustmentsByTemplate[template];

  context.fillStyle = certificateTextStyle.color;
  context.textBaseline = "middle";

  const namePlacement = applyPlacement(basePlacement.name, w, h, adjustment.nameX, adjustment.nameY);
  const courseLevelSentencePlacement = applyPlacement(
    basePlacement.courseLevelSentence,
    w,
    h,
    adjustment.courseLevelSentenceX,
    adjustment.courseLevelSentenceY,
  );
  const courseLevelTablePlacement = applyPlacement(
    basePlacement.courseLevelTable,
    w,
    h,
    adjustment.courseLevelTableX,
    adjustment.courseLevelTableY,
  );
  const courseDurationPlacement = applyPlacement(
    basePlacement.courseDuration,
    w,
    h,
    adjustment.courseDurationX,
    adjustment.courseDurationY,
  );
  const completionDatePlacement = applyPlacement(
    basePlacement.completionDate,
    w,
    h,
    adjustment.completionDateX,
    adjustment.completionDateY,
  );

  drawFittedText({
    context,
    text: form.name.trim(),
    x: namePlacement.x,
    y: namePlacement.y,
    maxWidth: namePlacement.maxWidth,
    baseFontSize: Math.max(44, Math.floor(w * 0.039)),
    minFontSize: Math.max(24, Math.floor(w * 0.022)),
    fontFamily: certificateTextStyle.nameFontFamily,
    fontWeight: 600,
    align: namePlacement.align,
  });

  drawFittedText({
    context,
    text: form.courseLevel.trim(),
    x: courseLevelSentencePlacement.x,
    y: courseLevelSentencePlacement.y,
    maxWidth: courseLevelSentencePlacement.maxWidth,
    baseFontSize: Math.max(31, Math.floor(w * 0.028)),
    minFontSize: Math.max(20, Math.floor(w * 0.018)),
    fontFamily: certificateTextStyle.fieldFontFamily,
    fontWeight: 600,
    align: courseLevelSentencePlacement.align,
  });

  drawFittedText({
    context,
    text: form.courseLevel.trim(),
    x: courseLevelTablePlacement.x,
    y: courseLevelTablePlacement.y,
    maxWidth: courseLevelTablePlacement.maxWidth,
    baseFontSize: Math.max(23, Math.floor(w * 0.021)),
    minFontSize: Math.max(16, Math.floor(w * 0.015)),
    fontFamily: certificateTextStyle.fieldFontFamily,
    fontWeight: 500,
    align: courseLevelTablePlacement.align,
  });

  drawFittedText({
    context,
    text: form.courseDuration.trim(),
    x: courseDurationPlacement.x,
    y: courseDurationPlacement.y,
    maxWidth: courseDurationPlacement.maxWidth,
    baseFontSize: Math.max(23, Math.floor(w * 0.021)),
    minFontSize: Math.max(16, Math.floor(w * 0.015)),
    fontFamily: certificateTextStyle.fieldFontFamily,
    fontWeight: 500,
    align: courseDurationPlacement.align,
  });

  drawFittedText({
    context,
    text: formatDate(form.completionDate),
    x: completionDatePlacement.x,
    y: completionDatePlacement.y,
    maxWidth: completionDatePlacement.maxWidth,
    baseFontSize: Math.max(23, Math.floor(w * 0.021)),
    minFontSize: Math.max(16, Math.floor(w * 0.015)),
    fontFamily: certificateTextStyle.fieldFontFamily,
    fontWeight: 500,
    align: completionDatePlacement.align,
  });

  return canvas;
}

export default function CertificateGenerator() {
  const [form, setForm] = useState<CertificateForm>(initialForm);
  const [previewTemplate, setPreviewTemplate] = useState<TemplateType>("male");
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isAutoRendering, setIsAutoRendering] = useState(false);
  const [placementAdjustments, setPlacementAdjustments] = useState<Record<TemplateType, PlacementAdjustments>>({
    male: emptyPlacementAdjustments(),
    female: emptyPlacementAdjustments(),
  });
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [previewSize, setPreviewSize] = useState({ width: 0, height: 0 });

  const previewSurfaceRef = useRef<HTMLDivElement | null>(null);

  const isFormValid = useMemo(() => {
    return (
      form.name.trim().length > 1 &&
      form.courseLevel.trim().length > 0 &&
      form.courseDuration.trim().length > 0 &&
      form.completionDate.trim().length > 0
    );
  }, [form]);

  const activeTemplateAdjustments = placementAdjustments[previewTemplate];

  useEffect(() => {
    const node = previewSurfaceRef.current;
    if (!node) {
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) {
        setPreviewSize({ width: rect.width, height: rect.height });
      }
    });

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  const updateField = <K extends keyof CertificateForm>(key: K, value: CertificateForm[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const resetTemplateAdjustments = (template: TemplateType) => {
    setPlacementAdjustments((prev) => ({ ...prev, [template]: emptyPlacementAdjustments() }));
  };

  const generateCanvas = useCallback(
    async (template: TemplateType) => {
      return buildCertificateCanvas(template, form, placementAdjustments);
    },
    [form, placementAdjustments],
  );

  const generatePreviewForTemplate = useCallback(
    async (template: TemplateType) => {
      const canvas = await generateCanvas(template);
      setPreviewTemplate(template);
      setPreviewUrl(canvas.toDataURL("image/png"));
    },
    [generateCanvas],
  );

  useEffect(() => {
    if (!dragState) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (previewSize.width <= 0 || previewSize.height <= 0) {
        return;
      }

      const deltaX = (event.clientX - dragState.startClientX) / previewSize.width;
      const deltaY = (event.clientY - dragState.startClientY) / previewSize.height;

      const nextX = clamp(dragState.startX + deltaX, -dragState.baseX + 0.02, 0.98 - dragState.baseX);
      const nextY = clamp(dragState.startY + deltaY, -dragState.baseY + 0.02, 0.98 - dragState.baseY);

      setPlacementAdjustments((prev) => ({
        ...prev,
        [dragState.template]: {
          ...prev[dragState.template],
          [dragState.xKey]: nextX,
          [dragState.yKey]: nextY,
        },
      }));
    };

    const handlePointerUp = () => {
      setDragState(null);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [dragState, previewSize.height, previewSize.width]);

  const createPreview = async () => {
    setIsBusy(true);
    setErrorMessage("");
    try {
      await generatePreviewForTemplate(previewTemplate);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not generate certificate preview.");
    } finally {
      setIsBusy(false);
    }
  };

  useEffect(() => {
    if (!previewUrl || !isFormValid || isBusy) {
      return;
    }

    const timer = window.setTimeout(async () => {
      setIsAutoRendering(true);
      try {
        await generatePreviewForTemplate(previewTemplate);
      } catch {
        // Keep the previous preview when auto refresh fails.
      } finally {
        setIsAutoRendering(false);
      }
    }, 150);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    form,
    placementAdjustments,
    previewTemplate,
    previewUrl,
    isFormValid,
    isBusy,
    generatePreviewForTemplate,
  ]);

  const exportCertificate = async (template: TemplateType, format: "pdf" | "image") => {
    const canvas = await generateCanvas(template);
    const imageData = canvas.toDataURL("image/png");
    const baseName = toDownloadBaseFileName(form.name);

    if (format === "image") {
      triggerBrowserDownload(`${baseName}-${template}.png`, imageData);
    } else {
      const orientation = canvas.width > canvas.height ? "landscape" : "portrait";
      const pdf = new jsPDF({ orientation, unit: "px", format: [canvas.width, canvas.height] });
      pdf.addImage(imageData, "PNG", 0, 0, canvas.width, canvas.height);
      pdf.save(`${baseName}-${template}.pdf`);
    }

    if (template === previewTemplate) {
      setPreviewUrl(imageData);
    }
  };

  const downloadSelected = async (format: "pdf" | "image") => {
    setIsBusy(true);
    setErrorMessage("");
    try {
      await exportCertificate(form.gender, format);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Download failed.");
    } finally {
      setIsBusy(false);
    }
  };

  const downloadBoth = async (format: "pdf" | "image") => {
    setIsBusy(true);
    setErrorMessage("");
    try {
      await exportCertificate("male", format);
      await exportCertificate("female", format);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Batch download failed.");
    } finally {
      setIsBusy(false);
    }
  };

  const startDragging = (field: DragFieldConfig, event: React.PointerEvent<HTMLButtonElement>) => {
    if (previewSize.width <= 0 || previewSize.height <= 0) {
      return;
    }

    event.preventDefault();

    const template = previewTemplate;
    const templatePlacement = TEMPLATE_PLACEMENTS[template][field.baseKey];
    const templateAdjustments = placementAdjustments[template];

    setDragState({
      template,
      xKey: field.xKey,
      yKey: field.yKey,
      baseX: templatePlacement.x,
      baseY: templatePlacement.y,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startX: templateAdjustments[field.xKey],
      startY: templateAdjustments[field.yKey],
    });
  };

  return (
    <section className="w-full max-w-6xl mx-auto">
      <div className="rounded-3xl border border-gray-200/70 dark:border-gray-800 bg-white/95 dark:bg-gray-900/90 shadow-xl overflow-hidden">
        <div className="px-6 sm:px-8 py-7 border-b border-gray-100 dark:border-gray-800 bg-gradient-to-r from-indigo-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-900">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200 dark:border-indigo-700 bg-white/90 dark:bg-gray-800 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
            <Sparkles size={13} /> Certificate Studio v2
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Certificate Generator</h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-2 max-w-3xl">
            Fill details, generate preview, then drag text handles directly on the certificate until everything aligns perfectly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 p-6 sm:p-8">
          <div className="space-y-5">
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-4 sm:p-5 bg-gray-50/70 dark:bg-gray-950/40">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-3">1. Student Details</h3>

              <div>
                <label htmlFor="student-name" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">
                  Student Name
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Enter full name"
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#5227FF]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">
                    Gender (Template)
                  </label>
                  <select
                    id="gender"
                    value={form.gender}
                    onChange={(event) => {
                      const selected = event.target.value as "male" | "female";
                      updateField("gender", selected);
                      setPreviewTemplate(selected);
                    }}
                    className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#5227FF]"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="course-level" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">
                    Course Level
                  </label>
                  <select
                    id="course-level"
                    value={form.courseLevel}
                    onChange={(event) => updateField("courseLevel", event.target.value)}
                    className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#5227FF]"
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                    <option value="C1">C1</option>
                    <option value="C2">C2</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div>
                  <label htmlFor="course-duration" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">
                    Course Duration
                  </label>
                  <input
                    id="course-duration"
                    type="text"
                    value={form.courseDuration}
                    onChange={(event) => updateField("courseDuration", event.target.value)}
                    placeholder="e.g. 3 Months"
                    className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#5227FF]"
                  />
                </div>

                <div>
                  <label htmlFor="completion-date" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">
                    Completion Date
                  </label>
                  <input
                    id="completion-date"
                    type="date"
                    value={form.completionDate}
                    onChange={(event) => updateField("completionDate", event.target.value)}
                    className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#5227FF]"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-4 sm:p-5 bg-white dark:bg-gray-950/40">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">2. Draggable Placement Editor</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Click Generate Preview first, then drag each label handle directly on the certificate preview. This sets exact export positions.
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {DRAG_FIELDS.map((field) => (
                  <span key={field.id} className="inline-flex items-center gap-1 rounded-full border border-gray-300 dark:border-gray-700 px-2.5 py-1 text-xs text-gray-700 dark:text-gray-200">
                    <Move size={12} /> {field.label}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => resetTemplateAdjustments(previewTemplate)}
                className="mt-3 text-xs px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Reset {previewTemplate} Positions
              </button>
            </div>

            {errorMessage ? (
              <p className="text-sm text-red-600 dark:text-red-400 rounded-xl border border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-900/20 px-3 py-2">
                {errorMessage}
              </p>
            ) : null}

            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-4 sm:p-5 bg-gray-50/70 dark:bg-gray-950/40 space-y-3">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">3. Preview & Download</h3>

              <button
                type="button"
                onClick={createPreview}
                disabled={!isFormValid || isBusy}
                className="w-full rounded-xl bg-[#5227FF] text-white font-semibold py-3 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#4218f0] transition-colors"
              >
                {isBusy ? "Generating..." : "Generate Preview"}
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => downloadSelected("pdf")}
                  disabled={!isFormValid || isBusy}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#5227FF] text-[#5227FF] dark:text-indigo-300 dark:border-indigo-400 font-medium py-3 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
                >
                  <FileText size={16} /> Download {form.gender === "male" ? "Male" : "Female"} PDF
                </button>
                <button
                  type="button"
                  onClick={() => downloadSelected("image")}
                  disabled={!isFormValid || isBusy}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#5227FF] text-[#5227FF] dark:text-indigo-300 dark:border-indigo-400 font-medium py-3 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
                >
                  <FileImage size={16} /> Download {form.gender === "male" ? "Male" : "Female"} Image
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => downloadBoth("pdf")}
                  disabled={!isFormValid || isBusy}
                  className="rounded-xl border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-medium py-3 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  Download Both as PDF
                </button>
                <button
                  type="button"
                  onClick={() => downloadBoth("image")}
                  disabled={!isFormValid || isBusy}
                  className="rounded-xl border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-medium py-3 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  Download Both as Image
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-950/50 p-4 sm:p-5 lg:sticky lg:top-24 h-fit">
            <div className="flex flex-wrap gap-2 items-center justify-between mb-3">
              <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Preview ({previewTemplate})</h3>
              <div className="inline-flex rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setPreviewTemplate("male")}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    previewTemplate === "male"
                      ? "bg-[#5227FF] text-white"
                      : "bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200"
                  }`}
                >
                  Male
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTemplate("female")}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    previewTemplate === "female"
                      ? "bg-[#5227FF] text-white"
                      : "bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200"
                  }`}
                >
                  Female
                </button>
              </div>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
              Drag the floating field handles to fix misalignment precisely.
            </p>

            {isAutoRendering ? (
              <p className="text-xs text-indigo-600 dark:text-indigo-300 mb-3">Updating preview automatically...</p>
            ) : null}

            <div
              ref={previewSurfaceRef}
              className={`aspect-[1.414/1] w-full rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-black/20 flex items-center justify-center relative ${dragState ? "select-none" : ""}`}
            >
              {previewUrl ? (
                <>
                  <Image src={previewUrl} alt="Generated certificate preview" fill unoptimized className="object-contain" />

                  <div className="absolute inset-0">
                    {DRAG_FIELDS.map((field) => {
                      const base = TEMPLATE_PLACEMENTS[previewTemplate][field.baseKey];
                      const x = base.x + activeTemplateAdjustments[field.xKey];
                      const y = base.y + activeTemplateAdjustments[field.yKey];

                      return (
                        <button
                          key={field.id}
                          type="button"
                          onPointerDown={(event) => startDragging(field, event)}
                          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5227FF] text-white text-[10px] px-2.5 py-1 shadow-lg border border-white/70 cursor-move active:scale-95"
                          style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
                          title={`Drag ${field.label}`}
                        >
                          <span className="inline-flex items-center gap-1">
                            <Move size={11} /> {field.label}: {field.getValue(form)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400 px-4 text-center">
                  Fill details and generate preview to start drag editing.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={async () => {
                if (!isFormValid || isBusy) {
                  return;
                }

                setIsBusy(true);
                setErrorMessage("");
                try {
                  await generatePreviewForTemplate(previewTemplate);
                } catch (error) {
                  setErrorMessage(error instanceof Error ? error.message : "Could not refresh preview.");
                } finally {
                  setIsBusy(false);
                }
              }}
              disabled={!isFormValid || isBusy}
              className="w-full mt-3 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-medium py-2.5 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              Refresh Preview
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
