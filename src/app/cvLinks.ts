import type {Lang} from "./i18n";

/** stránky s životopisem */
export const CV_PATH: Record<Lang, string> = {cs: "/cv/", en: "/en/cv/"};

/** PDF životopisy ke stažení (generuje scripts/build-cv-pdf.mjs) */
export const CV_PDF: Record<Lang, string> = {
    en: "/cv/Zdenek-Mazurak-CV.pdf",
    cs: "/cv/Zdenek-Mazurak-CV-cs.pdf",
};
