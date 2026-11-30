import { NextApiRequest, NextApiResponse } from "next";
import { promises as fs } from "fs";
import Handlebars from "handlebars";
import moment from "moment";
import path from "path";

// Define a type for the browser/page interfaces to satisfy TS in both branches
type BrowserLike = {
  newPage: () => Promise<PageLike>;
  close: () => Promise<void>;
};

type PageLike = {
  setContent: (
    html: string,
    options?: {
      waitUntil?: "load" | "domcontentloaded" | "networkidle0" | "networkidle2";
    },
  ) => Promise<void>;
  evaluate: <T>(fn: () => T | Promise<T>) => Promise<T>;
  pdf: (options?: {
    format?: "A4";
    printBackground?: boolean;
  }) => Promise<Buffer | Uint8Array>;
};

// ─── i18n labels for the CV template ─────────────────────────────────────────
type Locale = "en" | "pt";

// Fallback labels used when the client does not pass `labels`/`role` in the
// request body. The canonical source of truth lives in `src/i18n/{en,pt}.ts`
// and is sent in the request body by the client.
const fallbackCvLabels: Record<Locale, Record<string, string>> = {
  en: {
    contact: "Contact",
    email: "Email",
    phone: "Phone",
    linkedin: "LinkedIn",
    github: "Github",
    blog: "Blog",
    web: "Web",
    summary: "Professional Summary",
    education: "Education",
    certifications: "Certifications",
    skills: "Skills",
    languages: "Languages",
    interests: "Interests",
    experience: "Experience",
    selectedProjects: "Selected Projects",
    tech: "Tech",
  },
  pt: {
    contact: "Contacto",
    email: "Email",
    phone: "Telefone",
    linkedin: "LinkedIn",
    github: "Github",
    blog: "Blog",
    web: "Web",
    summary: "Resumo Profissional",
    education: "Formação",
    certifications: "Certificações",
    skills: "Competências",
    languages: "Línguas",
    interests: "Interesses",
    experience: "Experiência",
    selectedProjects: "Projetos em Destaque",
    tech: "Tecnologias",
  },
};

const fallbackRole: Record<Locale, string> = {
  en: "Backend Software Engineer",
  pt: "Engenheiro de Software Backend",
};

// ─── Handlebars helpers ───────────────────────────────────────────────────────
Handlebars.registerHelper("dataFormat", (value, format) => {
  return moment(value).format(format);
});
Handlebars.registerHelper("lt", (a, b) => a < b);

// ─── Template compiler ────────────────────────────────────────────────────────
type Layout = "two-column" | "single";

const templateFileFor = (layout: Layout): string =>
  layout === "single" ? "cv-template-single.hbs" : "cv-template.hbs";

const compile = async (
  data: Record<string, unknown>,
  layout: Layout,
): Promise<string> => {
  const filePath = path.resolve(process.cwd(), "src/pages/api", templateFileFor(layout));
  const html = await fs.readFile(filePath, "utf-8");
  return Handlebars.compile(html)(data);
};

// ─── Handler ─────────────────────────────────────────────────────────────────
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  const {
    lang = "en",
    layout: rawLayout = "two-column",
    name,
    role,
    links,
    summary,
    skills,
    experience,
    educations,
    projects,
    interests,
    certifications,
    languages,
    labels: clientLabels,
  } = req.body;

  const locale: Locale = lang === "pt" ? "pt" : "en";
  const layout: Layout = rawLayout === "single" ? "single" : "two-column";
  // Merge client-supplied labels over the fallback set so any missing label
  // still renders, and always inject the localized role.
  const labels = {
    ...fallbackCvLabels[locale],
    ...(clientLabels ?? {}),
    role: role ?? fallbackRole[locale],
  };

  let browser: BrowserLike | null = null;

  try {
    // Puppeteer setup based on environment
    if (
      process.env.NODE_ENV === "production" ||
      process.env.VERCEL_ENV === "production"
    ) {
      const chromium = require("@sparticuz/chromium");
      const puppeteerCore = require("puppeteer-core");

      browser = (await puppeteerCore.launch({
        args: chromium.args,
        defaultViewport: chromium.defaultViewport,
        executablePath: await chromium.executablePath(),
        headless: chromium.headless,
      })) as BrowserLike;
    } else {
      const puppeteer = require("puppeteer");
      browser = (await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      })) as BrowserLike;
    }

    const page = await browser.newPage();

    const content = await compile(
      {
        name,
        links,
        summary,
        skills,
        experience,
        educations,
        projects,
        interests,
        certifications,
        languages,
        labels,
      },
      layout,
    );

    await page.setContent(content, { waitUntil: "networkidle0" });
    // Make sure web fonts are in place before measuring the page.
    await page.evaluate(() => document.fonts.ready.then(() => true));

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
    });

    const filename =
      layout === "single"
        ? `IvandroNeto-CV-${locale.toUpperCase()}-ATS.pdf`
        : `IvandroNeto-CV-${locale.toUpperCase()}.pdf`;

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename=${filename}`);
    res.end(pdfBuffer as any);
  } catch (error) {
    console.error("Erro ao gerar o CV:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    res
      .status(500)
      .json({ error: "Erro ao gerar o CV", details: errorMessage });
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}
