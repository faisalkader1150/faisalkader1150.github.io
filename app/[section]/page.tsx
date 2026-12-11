import { notFound } from "next/navigation";
import Portfolio from "@/components/portfolio";
import { content } from "@/lib/static-portfolio";

const sections = {
  about: "About",
  research: "Research & projects",
  experience: "Experience",
  contact: "Contact",
} as const;

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(sections).map(section => ({ section }));
}
function isSection(value: string): value is keyof typeof sections {
  return Object.prototype.hasOwnProperty.call(sections, value);
}
export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  return { title: isSection(section) ? `${sections[section]} | Faisal Kader` : "Page not found | Faisal Kader" };
}
export default async function PortfolioSection({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!isSection(section)) notFound();
  return <Portfolio content={content} view={section} />;
}
