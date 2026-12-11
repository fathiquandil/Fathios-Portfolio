
"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Check,
  Download,
  Edit3,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useOS } from "@/context/OSContext";
import {
  EXPERIENCE_ENTRIES,
  OWNER_PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

const PHONE_NUMBER = "+201066301858";
const DISPLAY_PHONE = "+20 10 6630 1858";

export function ResumeApp() {
  const { openApp, settings, updateSettings } = useOS();

  const [editingEducation, setEditingEducation] = useState(false);
  const [degreeInput, setDegreeInput] = useState(settings.educationDegree);
  const [specInput, setSpecInput] = useState(
    settings.educationSpecialization
  );
  const [isDownloading, setIsDownloading] = useState(false);

  const saveEducation = (e: React.FormEvent) => {
    e.preventDefault();

    updateSettings({
      educationDegree:
        degreeInput.trim() || OWNER_PROFILE.education.defaultDegree,
      educationSpecialization:
        specInput.trim() ||
        OWNER_PROFILE.education.defaultSpecialization,
    });

    setEditingEducation(false);
  };

  const downloadResume = async () => {
    if (isDownloading) return;

    setIsDownloading(true);

    try {
      const { jsPDF } = await import("jspdf");

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const margin = 19;
      const contentWidth = pageWidth - margin * 2;
      const bottomMargin = 17;

      let y = 19;

      const black: [number, number, number] = [25, 25, 25];
      const darkGray: [number, number, number] = [65, 65, 65];
      const gray: [number, number, number] = [105, 105, 105];

      // Prevent content from crossing the page boundary.
      const ensureSpace = (height: number) => {
        if (y + height > pageHeight - bottomMargin) {
          pdf.addPage();
          y = 19;
        }
      };

      // Add regular text with automatic wrapping.
      const addText = (
        value: string,
        options?: {
          fontSize?: number;
          bold?: boolean;
          color?: [number, number, number];
          indent?: number;
          lineHeight?: number;
          gapAfter?: number;
        }
      ) => {
        if (!value || !value.trim()) return;

        const {
          fontSize = 9.5,
          bold = false,
          color = darkGray,
          indent = 0,
          lineHeight = 4.7,
          gapAfter = 1.5,
        } = options || {};

        pdf.setFont("helvetica", bold ? "bold" : "normal");
        pdf.setFontSize(fontSize);
        pdf.setTextColor(...color);

        const lines = pdf.splitTextToSize(
          value.trim(),
          contentWidth - indent
        );

        lines.forEach((line: string) => {
          ensureSpace(lineHeight + 1);
          pdf.text(line, margin + indent, y);
          y += lineHeight;
        });

        y += gapAfter;
      };

      // Standard ATS section heading.
      const addSection = (title: string) => {
        ensureSpace(13);

        if (y > 19) y += 3;

        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(11);
        pdf.setTextColor(...black);
        pdf.text(title.toUpperCase(), margin, y);

        y += 2.2;

        pdf.setDrawColor(90, 90, 90);
        pdf.setLineWidth(0.25);
        pdf.line(margin, y, pageWidth - margin, y);

        y += 6;
      };

      // Job title, project title, or education title.
      const addSubheading = (value: string) => {
        if (!value) return;

        ensureSpace(8);

        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(10);
        pdf.setTextColor(...black);

        const lines = pdf.splitTextToSize(value, contentWidth);

        lines.forEach((line: string) => {
          ensureSpace(5);
          pdf.text(line, margin, y);
          y += 4.8;
        });

        y += 0.5;
      };

      // Simple hyphen bullets for ATS compatibility.
      const addBullet = (value: string) => {
        if (!value) return;

        const bulletText = `- ${value}`;

        addText(bulletText, {
          fontSize: 9,
          color: darkGray,
          indent: 2,
          lineHeight: 4.5,
          gapAfter: 0.7,
        });
      };

      // Add a clickable contact item.
      const addContactLink = (
        label: string,
        value: string,
        url?: string
      ) => {
        if (!value) return;

        const fontSize = 9;
        const prefix = `${label}: `;

        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(fontSize);
        pdf.setTextColor(...darkGray);

        const prefixWidth = pdf.getTextWidth(prefix);
        const availableWidth = contentWidth - prefixWidth;

        const lines = pdf.splitTextToSize(value, availableWidth);

        ensureSpace(lines.length * 4.5 + 1);

        pdf.text(prefix, margin, y);
        pdf.text(lines[0], margin + prefixWidth, y);

        if (url) {
          const valueWidth = pdf.getTextWidth(lines[0]);

          pdf.link(
            margin + prefixWidth,
            y - 3.2,
            valueWidth,
            4.5,
            { url }
          );
        }

        y += 4.5;

        // If the value wraps, display the remaining lines.
        for (let i = 1; i < lines.length; i++) {
          ensureSpace(5);

          pdf.text(lines[i], margin + prefixWidth, y);

          if (url) {
            pdf.link(
              margin + prefixWidth,
              y - 3.2,
              pdf.getTextWidth(lines[i]),
              4.5,
              { url }
            );
          }

          y += 4.5;
        }
      };

      // Header
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(21);
      pdf.setTextColor(...black);

      const nameLines = pdf.splitTextToSize(
        OWNER_PROFILE.fullName,
        contentWidth
      );

      nameLines.forEach((line: string) => {
        ensureSpace(9);
        pdf.text(line, margin, y);
        y += 8;
      });

      y += 1;

      addText(OWNER_PROFILE.title, {
        fontSize: 11,
        bold: true,
        color: darkGray,
        lineHeight: 5,
        gapAfter: 2,
      });

      addText(OWNER_PROFILE.location, {
        fontSize: 9,
        color: gray,
        lineHeight: 4.5,
        gapAfter: 1,
      });

      addContactLink(
        "Email",
        OWNER_PROFILE.email,
        `mailto:${OWNER_PROFILE.email}`
      );

      addContactLink(
        "Phone",
        DISPLAY_PHONE,
        `tel:${PHONE_NUMBER}`
      );

      if (OWNER_PROFILE.github) {
        addContactLink(
          "GitHub",
          OWNER_PROFILE.github,
          OWNER_PROFILE.github.startsWith("http")
            ? OWNER_PROFILE.github
            : undefined
        );
      }

      if (OWNER_PROFILE.linkedin) {
        addContactLink(
          "LinkedIn",
          OWNER_PROFILE.linkedin,
          OWNER_PROFILE.linkedin.startsWith("http")
            ? OWNER_PROFILE.linkedin
            : undefined
        );
      }

      y += 3;

      // Professional Summary
      addSection("Professional Summary");

      addText(OWNER_PROFILE.introduction, {
        fontSize: 9.5,
        lineHeight: 4.8,
        gapAfter: 1,
      });

      // Technical Skills
      addSection("Technical Skills");

      SKILL_CATEGORIES.forEach((category) => {
        addSubheading(category.title);

        addText(
          category.skills.map((skill) => skill.name).join(", "),
          {
            fontSize: 9,
            lineHeight: 4.5,
            gapAfter: 2,
          }
        );
      });

      // Professional Experience
      addSection("Professional Experience");

      EXPERIENCE_ENTRIES.forEach((entry) => {
        addSubheading(entry.role);

        addText(
          [entry.type, entry.location, entry.period]
            .filter(Boolean)
            .join(" | "),
          {
            fontSize: 8.8,
            color: gray,
            lineHeight: 4.3,
            gapAfter: 1.5,
          }
        );

        addText(entry.description, {
          fontSize: 9.2,
          lineHeight: 4.6,
          gapAfter: 1,
        });

        entry.highlights.forEach((highlight) => {
          addBullet(highlight);
        });

        y += 2;
      });

      // Projects
      addSection("Projects");

      PROJECTS.forEach((project) => {
        addSubheading(project.name);

        addText(project.category, {
          fontSize: 8.8,
          bold: true,
          color: gray,
          lineHeight: 4.3,
          gapAfter: 1,
        });

        addText(project.shortDescription, {
          fontSize: 9,
          lineHeight: 4.6,
          gapAfter: 1,
        });

        if (project.liveDemoUrl) {
          addContactLink(
            "Live Demo",
            project.liveDemoUrl,
            project.liveDemoUrl
          );
        }

        y += 2;
      });

      // Education
      addSection("Education");

      addSubheading(settings.educationDegree);

      addText(settings.educationSpecialization, {
        fontSize: 9.2,
        lineHeight: 4.6,
        gapAfter: 1,
      });

      addText(
        `Graduation Year: ${OWNER_PROFILE.education.graduationYear}`,
        {
          fontSize: 9,
          color: gray,
          lineHeight: 4.5,
        }
      );

      // Page numbers.
      const totalPages = pdf.getNumberOfPages();

      for (let page = 1; page <= totalPages; page++) {
        pdf.setPage(page);

        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(8);
        pdf.setTextColor(120, 120, 120);

        pdf.text(
          `Page ${page} of ${totalPages}`,
          pageWidth / 2,
          pageHeight - 8,
          { align: "center" }
        );
      }

      pdf.save("Fathi-Quandil-Resume.pdf");
    } catch (error) {
      console.error("Resume PDF generation failed:", error);
      alert("Unable to generate the PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="p-5 sm:p-6 space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-purple-400/25 bg-slate-900/75 p-4">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-purple-300">
            CURRICULUM VITAE // LIVE RECORD
          </p>

          <h1 className="text-xl font-bold text-white">
            {OWNER_PROFILE.fullName} — {OWNER_PROFILE.title}
          </h1>

          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              {OWNER_PROFILE.location}
            </span>

            <a
              href={`mailto:${OWNER_PROFILE.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-cyan-300"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-300" />
              {OWNER_PROFILE.email}
            </a>

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="inline-flex items-center gap-1.5 transition hover:text-emerald-300"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-300" />
              {DISPLAY_PHONE}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={downloadResume}
            disabled={isDownloading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3 py-2 font-mono text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 disabled:cursor-wait disabled:opacity-50 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            {isDownloading ? "Generating PDF..." : "Download PDF"}
          </button>

          <button
            type="button"
            onClick={() => openApp("contact-center")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/45 bg-emerald-500/20 px-3 py-2 font-mono text-xs font-semibold text-emerald-100 hover:bg-emerald-500/30 cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5" />
            Contact Fathi
          </button>
        </div>
      </div>

      {/* Professional Summary */}
      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
        <h2 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
          Professional Summary
        </h2>

        <p className="text-sm leading-relaxed text-slate-300">
          {OWNER_PROFILE.introduction}
        </p>
      </section>

      {/* Experience */}
      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
          <Briefcase className="h-4 w-4" />
          <span>Freelance Software Development Experience</span>
        </div>

        <div className="relative space-y-5 pl-6 before:absolute before:left-2 before:top-1 before:bottom-1 before:w-px before:bg-gradient-to-b before:from-emerald-400/70 before:to-cyan-400/20">
          {EXPERIENCE_ENTRIES.map((entry) => (
            <div key={entry.id} className="relative space-y-2">
              <span className="absolute -left-[22px] top-1.5 h-3 w-3 rounded-full border-2 border-emerald-300 bg-slate-950" />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white">
                    {entry.role}
                  </h3>

                  <p className="font-mono text-xs text-cyan-300">
                    {entry.type} · {entry.location}
                  </p>
                </div>

                <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-200">
                  {entry.period}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {entry.description}
              </p>

              <ul className="space-y-1 text-xs text-slate-400">
                {entry.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-purple-300">
            <GraduationCap className="h-4 w-4" />
            <span>Education</span>
          </div>

          <button
            type="button"
            onClick={() => setEditingEducation((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-purple-400/50 cursor-pointer"
          >
            <Edit3 className="h-3 w-3" />
            {editingEducation ? "Cancel" : "Edit Degree / Specialization"}
          </button>
        </div>

        {editingEducation ? (
          <form onSubmit={saveEducation} className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[11px] text-slate-400 mb-1">
                Degree
              </label>

              <input
                type="text"
                value={degreeInput}
                onChange={(e) => setDegreeInput(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100 focus:border-purple-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] text-slate-400 mb-1">
                Specialization
              </label>

              <input
                type="text"
                value={specInput}
                onChange={(e) => setSpecInput(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100 focus:border-purple-400 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/50 bg-emerald-500/20 px-3 py-1.5 font-mono text-xs text-emerald-200 cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" />
                Save Fields
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800/80 bg-slate-950/60 p-3.5">
            <div>
              <p className="text-sm font-semibold text-white">
                {settings.educationDegree}
              </p>

              <p className="font-mono text-xs text-purple-200/90 mt-0.5">
                {settings.educationSpecialization}
              </p>
            </div>

            <span className="rounded-full border border-purple-400/40 bg-purple-500/15 px-3 py-1 font-mono text-xs font-semibold text-purple-200">
              Graduation Year: {OWNER_PROFILE.education.graduationYear}
            </span>
          </div>
        )}
      </section>

      {/* Technical Skills */}
      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
        <h2 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
          Technical Skills
        </h2>

        <div className="grid gap-3 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="rounded-lg border border-slate-800 bg-slate-950/60 p-3"
            >
              <p className="font-mono text-[11px] font-semibold text-slate-300">
                {cat.title}
              </p>

              <p className="mt-1.5 text-xs text-slate-400">
                {cat.skills.map((s) => s.name).join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Projects */}
      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
        <h2 className="font-mono text-xs uppercase tracking-wider text-emerald-300">
          Selected Projects
        </h2>

        {PROJECTS.map((project) => (
          <div
            key={project.id}
            className="flex flex-wrap items-start justify-between gap-3 rounded-lg border border-slate-800 bg-slate-950/60 p-3.5"
          >
            <div className="space-y-1 max-w-xl">
              <p className="text-sm font-bold text-white">
                {project.name}{" "}
                <span className="font-mono text-xs font-normal text-emerald-300">
                  ({project.category})
                </span>
              </p>

              <p className="text-xs text-slate-400 leading-relaxed">
                {project.shortDescription}
              </p>
            </div>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1.5 font-mono text-[11px] text-emerald-200 hover:bg-emerald-500/25"
              >
                Live Demo
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
