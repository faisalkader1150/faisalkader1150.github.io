import { z } from "zod";

const identifier = z
  .string()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a lowercase, hyphen-separated ID.");

const label = z.string().max(240);
const paragraph = z.string().max(3000);
const listItem = z.string().max(1000);

const pathOrWebUrl = z
  .string()
  .max(2048)
  .refine((value) => {
    if (value === "") return true;
    if (/[\\\u0000-\u0020\u007f]/.test(value)) return false;

    if (value.startsWith("/") && !value.startsWith("//")) return true;

    try {
      const url = new URL(value);
      return (
        (url.protocol === "https:" || url.protocol === "http:") &&
        url.hostname.length > 0
      );
    } catch {
      return false;
    }
  }, "Use a site path beginning with /, an http(s) URL, or an empty string.");

const emailOrEmpty = z.union([z.string().max(320).email(), z.literal("")]);

const socialWebUrl = z
  .string()
  .refine((value) => !/[\u0000-\u001f\u007f-\u009f]/.test(value), "Use a URL without control characters.")
  .trim()
  .min(1, "Enter a profile or channel URL, or remove this social link.")
  .max(2048)
  .refine((value) => {
    if (!/^https?:\/\//i.test(value) || /[\\\s]/u.test(value)) return false;
    try {
      const url = new URL(value);
      const authority = value.match(/^https?:\/\/([^/?#]*)/i)?.[1] ?? "";
      return authority.length > 0 && url.hostname.length > 0 && !authority.includes("@") && !url.username && !url.password;
    } catch {
      return false;
    }
  }, "Use a full http(s) URL without spaces or login credentials.");

export const socialLinkSchema = z
  .object({
    platform: z.enum(["facebook", "instagram", "youtube", "github", "x", "website"]),
    url: socialWebUrl,
  })
  .strict();

export const profileSchema = z
  .object({
    name: z.string().min(1).max(120),
    shortName: z.string().min(1).max(80),
    initials: z.string().min(1).max(8),
    role: label,
    researchInterests: z.array(z.string().trim().min(1).max(120)).max(8).default([]),
    titles: z.array(z.string().trim().min(1).max(120)).max(12).default([
      "Mechanical Engineer",
      "Laser Micro- and Nanofabrication Researcher",
    ]),
    location: label,
    headline: z.string().max(300),
    intro: paragraph,
    about: z.array(paragraph).max(10),
    email: emailOrEmpty,
    phone: z.string().max(80),
    whatsapp: z.string().max(80),
    wechat: z.string().max(120),
    linkedin: pathOrWebUrl,
    socialLinks: z.array(socialLinkSchema).max(12).default([
      { platform: "facebook", url: "https://www.facebook.com/" },
      { platform: "instagram", url: "https://www.instagram.com/" },
      { platform: "github", url: "https://github.com/" },
    ]),
    photo: pathOrWebUrl,
    cv: pathOrWebUrl,
  })
  .strict();

export const projectSchema = z
  .object({
    id: identifier,
    title: label,
    category: label,
    period: label,
    status: label,
    summary: paragraph,
    role: label,
    highlights: z.array(listItem).max(12),
    technologies: z.array(z.string().max(120)).max(24),
    visual: z.enum(["laser", "simulation", "automation", "mechanical"]),
    image: pathOrWebUrl,
    link: pathOrWebUrl,
  })
  .strict();

export const experienceSchema = z
  .object({
    id: identifier,
    role: label,
    company: label,
    period: label,
    location: label,
    description: paragraph,
    kind: label,
  })
  .strict();

export const educationSchema = z
  .object({
    id: identifier,
    degree: label,
    institution: label,
    period: label,
    description: paragraph,
  })
  .strict();

export const skillGroupSchema = z
  .object({
    id: identifier,
    title: label,
    items: z.array(z.string().max(160)).max(40),
  })
  .strict();

export const awardSchema = z
  .object({
    id: identifier,
    title: label,
    organization: label,
    year: z.string().max(80),
  })
  .strict();

export const communitySchema = z
  .object({
    id: identifier,
    role: label,
    organization: label,
    period: label,
    description: paragraph,
  })
  .strict();

export const languageSchema = z
  .object({
    name: z.string().max(100),
    level: label,
  })
  .strict();

export const portfolioSchema = z
  .object({
    profile: profileSchema,
    projects: z.array(projectSchema).max(24),
    experience: z.array(experienceSchema).max(40),
    education: z.array(educationSchema).max(16),
    skillGroups: z.array(skillGroupSchema).max(12),
    awards: z.array(awardSchema).max(40),
    community: z.array(communitySchema).max(40),
    languages: z.array(languageSchema).max(20),
  })
  .strict();

export type PortfolioContent = z.infer<typeof portfolioSchema>;
export type PortfolioProfile = z.infer<typeof profileSchema>;
export type PortfolioSocialLink = z.infer<typeof socialLinkSchema>;
export type PortfolioProject = z.infer<typeof projectSchema>;
export type PortfolioExperience = z.infer<typeof experienceSchema>;
export type PortfolioEducation = z.infer<typeof educationSchema>;
export type PortfolioSkillGroup = z.infer<typeof skillGroupSchema>;
export type PortfolioAward = z.infer<typeof awardSchema>;
export type PortfolioCommunity = z.infer<typeof communitySchema>;
export type PortfolioLanguage = z.infer<typeof languageSchema>;
