import type resume from "../data/resume.json";

export type Resume = typeof resume;
/**
 * `pdf: false` keeps an entry on the website but out of the generated CV PDF;
 * `pdfBullets` replaces the website bullets in the PDF.
 */
export type Experience = Resume["experience"][number] & {
  pdf?: boolean;
  pdfBullets?: string[];
};
export type Course =
  Resume["learning"][number] | Resume["moreLearning"][number];
