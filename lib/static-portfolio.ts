import snapshot from "@/content/portfolio.json";
import { portfolioSchema } from "@/lib/portfolio-schema";

// Parsed when building the website. There is no runtime database or login service.
export const content = portfolioSchema.parse(snapshot);
