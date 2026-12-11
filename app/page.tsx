import Portfolio from "@/components/portfolio";
import { content } from "@/lib/static-portfolio";

export default function Home() {
  return <Portfolio content={content} />;
}
