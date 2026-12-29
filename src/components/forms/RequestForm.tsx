"use client";

import { useId, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ChevronDown,
  CircleCheck,
  Coins,
  FileText,
  Layers,
  Mail,
  Paperclip,
  PenLine,
  Phone,
  Upload,
  User,
  X,
  type LucideIcon,
} from "lucide-react";

export type RequestLabels = {
  name: string;
  namePh: string;
  email: string;
  emailPh: string;
  phone: string;
  phonePh: string;
  org: string;
  orgPh: string;
  service: string;
  servicePh: string;
  details: string;
  detailsPh: string;
  timeline: string;
  timelinePh: string;
  budget: string;
  budgetPh: string;
  optional: string;
  files: string;
  filesHint: string;
  drop: string;
  browse: string;
  remove: string;
  submit: string;
  required: string;
  invalidEmail: string;
  fileType: string;
  fileSize: string;
  fileCount: string;
  sent: string;
  mailSubject: string;
};

type Props = {
  /** "contact" keeps the shared fields only (no timeline, budget or files) and labels the select as the subject. */
  variant?: "quote" | "contact";
  /** Choices for the main select: services (quote) or subjects (contact). */
  services: string[];
  timelines: string[];
  budgets: string[];
  /** Address the request is e-mailed to until the API takes quote requests. */
  mailTo: string;
  labels: RequestLabels;
};

type Values = { name: string; email: string; phone: string; org: string; service: string; details: string; timeline: string; budget: string };
const EMPTY: Values = { name: "", email: "", phone: "", org: "", service: "", details: "", timeline: "", budget: "" };
const REQUIRED = ["name", "email", "service", "details"] as const;

const MAX_FILES = 5;
const MAX_SIZE = 10 * 1024 * 1024;
const ACCEPT = ".pdf,.doc,.docx,.jpg,.jpeg,.png";
const EXT = /\.(pdf|docx?|jpe?g|png)$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const FIELD =
  "h-12 w-full rounded-lg border bg-white pl-11 pr-4 text-[14.5px] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-ink/45 focus:border-gold focus:shadow-[0_0_0_3px_rgb(194_141_44/0.18)]";

function size(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/**
 * Quote request / contact form with client-side checks. Until the API accepts these requests, sending opens the
 * visitor's e-mail app with the request filled in (files are attached there).
 */
export function RequestForm({ variant = "quote", services, timelines, budgets, mailTo, labels }: Props) {
  const full = variant === "quote";
  const uid = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [sent, setSent] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const errorOf = (key: keyof Values) => {
    const v = values[key].trim();
    if ((REQUIRED as readonly string[]).includes(key) && !v) return labels.required;
    if (key === "email" && v && !EMAIL.test(v)) return labels.invalidEmail;
    return "";
  };
  const shown = (key: keyof Values) => (touched[key] ? errorOf(key) : "");

  const set = (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setSent(false);
  };
  const blur = (key: keyof Values) => () => setTouched((t) => ({ ...t, [key]: true }));

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    let error = "";
    const next = [...files];
    for (const f of Array.from(list)) {
      if (!EXT.test(f.name)) error = labels.fileType;
      else if (f.size > MAX_SIZE) error = labels.fileSize;
      else if (next.length >= MAX_FILES) error = labels.fileCount;
      else if (!next.some((x) => x.name === f.name && x.size === f.size)) next.push(f);
    }
    setFiles(next);
    setFileError(error);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, service: true, details: true });
    const firstBad = REQUIRED.find((k) => errorOf(k));
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }
    const rows: [string, string][] = [
      [labels.name, values.name],
      [labels.email, values.email],
      [labels.phone, values.phone],
      [labels.org, values.org],
      [labels.service, values.service],
      [labels.timeline, values.timeline],
      [labels.budget, values.budget],
      [labels.files, files.map((f) => f.name).join(", ")],
    ];
    const body = [
      ...rows.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`),
      "",
      `${labels.details}:`,
      values.details.trim(),
    ].join("\n");
    const subject = `${full ? labels.mailSubject : values.service} – ${values.name.trim()}`;
    window.location.href = `mailto:${mailTo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const label = (key: keyof Values, text: string, required: boolean, optional = false) => (
    <label htmlFor={`${uid}-${key}`} className="mb-2 block text-[14.5px] font-bold">
      {text}
      {required && <span className="text-red-600"> *</span>}
      {optional && <span className="font-medium text-ink/55"> {labels.optional}</span>}
    </label>
  );

  const error = (key: keyof Values) =>
    shown(key) ? (
      <p id={`${uid}-${key}-error`} className="mt-1.5 text-[13px] font-medium text-red-600">
        {shown(key)}
      </p>
    ) : null;

  const input = (key: keyof Values, text: string, ph: string, Icon: LucideIcon, opts: { type?: string; required?: boolean; autoComplete?: string } = {}) => (
    <div>
      {label(key, text, Boolean(opts.required))}
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-ink/60" aria-hidden />
        <input
          id={`${uid}-${key}`}
          name={key}
          type={opts.type ?? "text"}
          value={values[key]}
          onChange={set(key)}
          onBlur={blur(key)}
          placeholder={ph}
          autoComplete={opts.autoComplete}
          aria-required={opts.required || undefined}
          aria-invalid={Boolean(shown(key)) || undefined}
          aria-describedby={shown(key) ? `${uid}-${key}-error` : undefined}
          className={`${FIELD} ${shown(key) ? "border-red-500" : "border-black/15"}`}
        />
      </div>
      {error(key)}
    </div>
  );

  const select = (key: keyof Values, text: string, ph: string, Icon: LucideIcon, options: string[], opts: { required?: boolean; optional?: boolean } = {}) => (
    <div>
      {label(key, text, Boolean(opts.required), opts.optional)}
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-ink/60" aria-hidden />
        <select
          id={`${uid}-${key}`}
          name={key}
          value={values[key]}
          onChange={set(key)}
          onBlur={blur(key)}
          aria-required={opts.required || undefined}
          aria-invalid={Boolean(shown(key)) || undefined}
          aria-describedby={shown(key) ? `${uid}-${key}-error` : undefined}
          className={`${FIELD} cursor-pointer appearance-none pr-10 ${values[key] ? "" : "text-ink/55"} ${shown(key) ? "border-red-500" : "border-black/15"}`}
        >
          <option value="">{ph}</option>
          {options.map((o) => (
            <option key={o} value={o} className="text-ink">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-[18px] -translate-y-1/2 text-ink/70" aria-hidden />
      </div>
      {error(key)}
    </div>
  );

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={submit}
      className="rounded-2xl border border-black/[0.06] bg-white p-5 shadow-[0_18px_44px_-28px_rgb(0_0_0/0.35)] sm:p-7"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {input("name", labels.name, labels.namePh, User, { required: true, autoComplete: "name" })}
        {input("email", labels.email, labels.emailPh, Mail, { type: "email", required: true, autoComplete: "email" })}
        {input("phone", labels.phone, labels.phonePh, Phone, { type: "tel", autoComplete: "tel" })}
        {input("org", labels.org, labels.orgPh, Building2, { autoComplete: "organization" })}
        <div className="sm:col-span-2">{select("service", labels.service, labels.servicePh, Layers, services, { required: true })}</div>

        <div className="sm:col-span-2">
          {label("details", labels.details, true)}
          <div className="relative">
            <PenLine className="pointer-events-none absolute left-4 top-3.5 size-[18px] text-ink/60" aria-hidden />
            <textarea
              id={`${uid}-details`}
              name="details"
              rows={4}
              value={values.details}
              onChange={set("details")}
              onBlur={blur("details")}
              placeholder={labels.detailsPh}
              aria-required
              aria-invalid={Boolean(shown("details")) || undefined}
              aria-describedby={shown("details") ? `${uid}-details-error` : undefined}
              className={`${FIELD} h-auto min-h-[112px] resize-y py-3 ${shown("details") ? "border-red-500" : "border-black/15"}`}
            />
          </div>
          {error("details")}
        </div>

        {full && select("timeline", labels.timeline, labels.timelinePh, CalendarDays, timelines)}
        {full && select("budget", labels.budget, labels.budgetPh, Coins, budgets, { optional: true })}
      </div>

      {full && <div className="mt-6">
        <div className="flex gap-3">
          <Paperclip className="mt-0.5 size-5 shrink-0 -rotate-45 text-gold" aria-hidden />
          <div>
            <p className="text-[14.5px] font-bold">
              {labels.files} <span className="font-medium text-ink/60">{labels.optional}</span>
            </p>
            <p className="mt-0.5 text-[13px] leading-snug text-ink/65">{labels.filesHint}</p>
          </div>
        </div>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            addFiles(e.dataTransfer.files);
          }}
          className={`mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-xl border-2 border-dashed px-4 py-5 text-center text-[14.5px] transition-colors duration-200 ${
            dragging ? "border-gold bg-[#fdf3e0]" : "border-black/15 bg-[#fdfbf7]"
          }`}
        >
          <Upload className="size-5 text-ink/70" aria-hidden />
          <span className="text-ink/80">{labels.drop}</span>
          <button type="button" onClick={() => fileInput.current?.click()} className="cursor-pointer font-bold text-gold-dark underline underline-offset-2 hover:text-gold">
            {labels.browse}
          </button>
          <input
            ref={fileInput}
            type="file"
            multiple
            accept={ACCEPT}
            className="sr-only"
            tabIndex={-1}
            aria-label={labels.files}
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </div>
        {fileError && <p className="mt-1.5 text-[13px] font-medium text-red-600">{fileError}</p>}
        {files.length > 0 && (
          <ul className="mt-3 space-y-2">
            {files.map((f) => (
              <li key={f.name + f.size} className="flex items-center gap-3 rounded-lg border border-[#efe3cf] bg-[#fcf8f1] px-3 py-2 text-[14px]">
                <FileText className="size-4 shrink-0 text-gold-dark" aria-hidden />
                <span className="min-w-0 flex-1 truncate">{f.name}</span>
                <span className="shrink-0 text-[12.5px] text-ink/55">{size(f.size)}</span>
                <button
                  type="button"
                  onClick={() => setFiles((list) => list.filter((x) => x !== f))}
                  aria-label={`${labels.remove} ${f.name}`}
                  className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-ink/60 transition-colors hover:bg-black/5 hover:text-ink"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>}

      <button type="submit" className="btn-gold group mt-7 inline-flex cursor-pointer items-center gap-2.5 rounded-lg px-8 py-3.5 text-[15.5px] font-bold">
        {labels.submit}
        <ArrowRight className="arrow-nudge size-4" aria-hidden />
      </button>

      <p role="status" className={sent ? "mt-4 flex gap-2 rounded-lg border border-gold/40 bg-[#fdf3e0] px-4 py-3 text-[14px] text-ink" : "sr-only"}>
        {sent && (
          <>
            <CircleCheck className="mt-px size-5 shrink-0 text-gold-dark" aria-hidden />
            {labels.sent}
          </>
        )}
      </p>
    </form>
  );
}
