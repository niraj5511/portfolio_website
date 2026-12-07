// Runs after "vite build". Creates a real HTML file per route so GitHub Pages
// serves them with status 200 (instead of 404.html) and Google can index them.
import { readFileSync, writeFileSync } from "node:fs";

const SITE = "https://bhusalniraj.com.np";

const pages = [
  {
    file: "projects.html",
    path: "/projects",
    title: "Projects by Niraj Bhusal | SecureShield, CGPA Calculator, MCQ Practice",
    description:
      "Projects built by Niraj Bhusal: SecureShield phishing detector, a Pokhara University CGPA calculator and an MCQ practice OMR sheet.",
  },
  {
    file: "cgpacalculator.html",
    path: "/cgpacalculator",
    title: "Pokhara University CGPA Calculator (SGPA & CGPA) | Niraj Bhusal",
    description:
      "Free CGPA calculator for Pokhara University students. Add semesters, subjects, credits and grades, autofill the Computer or Software Engineering curriculum, and export a PDF.",
  },
  {
    file: "mcq-practice.html",
    path: "/mcq-practice",
    title: "NEC License Exam MCQ Practice & Online OMR Sheet | Niraj Bhusal",
    description:
      "Practise NEC licence and Lok Sewa MCQ exams on a digital OMR sheet: timer, negative marking, instant scoring and progress history.",
  },
  {
    file: "privacy-policy.html",
    path: "/privacy-policy",
    title: "Privacy Policy | Niraj Bhusal",
    description: "How bhusalniraj.com.np uses cookies, Google AdSense, browser storage and the contact form.",
  },
];

const base = readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const p of pages) {
  const url = SITE + p.path;
  const html = base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(p.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${esc(p.title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(p.description)}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${esc(p.title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(p.description)}$2`);
  writeFileSync(`dist/${p.file}`, html);
  console.log(`postbuild: wrote dist/${p.file}`);
}