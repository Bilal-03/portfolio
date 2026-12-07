import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const resumesDir = path.resolve(__dirname, "..");

const RESUME_CONFIG = {
  templateFile: "modern_clean.html",
  dataFile: "data/pm_resume.json",
  outputPdf: path.resolve(resumesDir, "..", "public", "Resume.pdf"),
};

function findChromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(
    "Chrome or Edge executable not found. Set CHROME_PATH to your browser executable."
  );
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderModernClean(templateHtml, data) {
  const contactHtml = data.contact
    .map((item) => {
      const label = escapeHtml(item.label);
      if (item.url) {
        return `<a href="${escapeHtml(item.url)}">${label}</a>`;
      }
      return `<span>${label}</span>`;
    })
    .join('<span class="sep">|</span>');

  const skillsHtml = data.skills
    .map(
      (skill) =>
        `<li><strong>${escapeHtml(skill.category)}:</strong> ${escapeHtml(skill.items)}</li>`
    )
    .join("\n        ");

  const experienceHtml = data.experience
    .map((exp) => {
      const bullets = exp.achievements
        .map((bullet) => `<li>${escapeHtml(bullet)}</li>`)
        .join("\n          ");
      return `
      <div class="entry">
        <div class="row">
          <span class="company">${escapeHtml(exp.company)}</span>
          <span class="meta-right">${escapeHtml(exp.location)}</span>
        </div>
        <div class="row">
          <span class="role">${escapeHtml(exp.role)}</span>
          <span class="meta-right">${escapeHtml(exp.period)}</span>
        </div>
        <div class="achievements-label">Key Achievements:</div>
        <ul class="bullets">
          ${bullets}
        </ul>
      </div>`;
    })
    .join("\n");

  const projectsHtml = data.projects
    .map((proj) => {
      const linksHtml = (proj.links || [])
        .map(
          (link) =>
            `<a class="inline-link" href="${escapeHtml(link.url)}">${escapeHtml(link.label)}</a>`
        )
        .join(" | ");
      const headerParts = [
        `<span class="project-name">${escapeHtml(proj.name)}</span>`,
        `<span class="project-subtitle">${escapeHtml(proj.subtitle)}</span>`,
        linksHtml,
      ].filter(Boolean);
      const bullets = proj.achievements
        .map((bullet) => `<li>${escapeHtml(bullet)}</li>`)
        .join("\n          ");
      return `
      <div class="entry">
        <div class="row">
          <span>${headerParts.join(" | ")}</span>
          <span class="meta-right">${escapeHtml(proj.period)}</span>
        </div>
        <div class="achievements-label">Key Achievements:</div>
        <ul class="bullets">
          ${bullets}
        </ul>
      </div>`;
    })
    .join("\n");

  const educationHtml = data.education
    .map(
      (edu) => `
      <div class="entry">
        <div class="row">
          <span class="institution">${escapeHtml(edu.institution)}</span>
          <span class="meta-right">${escapeHtml(edu.location)}</span>
        </div>
        <div class="row">
          <span class="degree">${escapeHtml(edu.degree)}</span>
          <span class="meta-right">${escapeHtml(edu.period)}</span>
        </div>
      </div>`
    )
    .join("\n");

  return templateHtml
    .replaceAll("{{TITLE}}", `${escapeHtml(data.name)} - Resume`)
    .replaceAll("{{NAME}}", escapeHtml(data.name))
    .replaceAll("{{CONTACT_ITEMS}}", contactHtml)
    .replaceAll("{{SUMMARY}}", escapeHtml(data.summary))
    .replaceAll("{{SKILLS_ITEMS}}", skillsHtml)
    .replaceAll("{{EXPERIENCE_ITEMS}}", experienceHtml)
    .replaceAll("{{PROJECT_ITEMS}}", projectsHtml)
    .replaceAll("{{EDUCATION_ITEMS}}", educationHtml);
}

function countPdfPages(pdfBuffer) {
  const latin1 = pdfBuffer.toString("latin1");
  const pagesTreeMatch = latin1.match(/\/Type\s*\/Pages\b[\s\S]*?\/Count\s+(\d+)/);
  if (pagesTreeMatch) {
    return Number.parseInt(pagesTreeMatch[1], 10);
  }
  const pageMatches = latin1.match(/\/Type\s*\/Page\b(?!s)/g);
  return pageMatches ? pageMatches.length : 0;
}

function build() {
  const config = RESUME_CONFIG;
  const templatePath = path.join(__dirname, config.templateFile);
  const dataPath = path.join(__dirname, config.dataFile);
  const outputPath = config.outputPdf;

  const templateHtml = fs.readFileSync(templatePath, "utf8");
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const renderedHtml = renderModernClean(templateHtml, data);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "resume-build-"));
  const tmpHtmlPath = path.join(tmpDir, "resume.html");
  fs.writeFileSync(tmpHtmlPath, renderedHtml, "utf8");

  try {
    const chromePath = findChromePath();
    execFileSync(
      chromePath,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        `--print-to-pdf=${outputPath}`,
        pathToFileURL(tmpHtmlPath).href,
      ],
      { stdio: "pipe" }
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  const pdfBytes = fs.readFileSync(outputPath);
  const pageCount = countPdfPages(pdfBytes);
  console.log(`Generated: ${outputPath}`);
  console.log(`Page count: ${pageCount}`);

  if (pageCount !== 1) {
    throw new Error(`Expected 1 page, but generated PDF has ${pageCount} pages.`);
  }
}

build();
