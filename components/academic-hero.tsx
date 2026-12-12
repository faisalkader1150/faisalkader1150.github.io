import type { ReactNode } from "react";
import { ArrowUpRight, Download, GraduationCap, MapPin } from "lucide-react";
import type { PortfolioContent } from "@/lib/portfolio-schema";
import { sitePath } from "@/lib/site-path";

export default function AcademicHero({ content, socialIcons }: { content: PortfolioContent; socialIcons: ReactNode }) {
  const { profile, education } = content;
  return <section className="profile-hero academic-hero" aria-labelledby="hero-title">
    <div className="academic-hero-inner shell">
      <div className="academic-introduction">
        <p className="academic-eyebrow"><span className="status-dot" />{profile.role}</p>
        <h1 id="hero-title">{profile.name}</h1>
        <p className="academic-headline">{profile.headline.split("\n").join(" ")}</p>
        <p className="academic-bio">{profile.intro}</p>
        <div className="research-interests"><span className="small-label">RESEARCH INTERESTS</span><div>{profile.researchInterests.map(interest => {
          const [title, ...lines] = interest.split("\n");
          const description = lines.join("\n").trim();
          return description ? <details className="research-interest-detail" key={interest}><summary>{title}</summary><p>{description}</p></details> : <span key={interest}>{title}</span>;
        })}</div></div>
        <div className="hero-actions"><a className="button button-primary" href={sitePath("/research")}>Explore my research <ArrowUpRight size={18} /></a>{profile.cv && <a className="button button-outline" href={sitePath(profile.cv)} target="_blank" rel="noreferrer">Download CV <Download size={17} /></a>}</div>
        {socialIcons}
      </div>
      <aside className="academic-profile" aria-label="Academic profile">
        <div className="academic-profile-top"><span className="small-label">RESEARCHER PROFILE</span><span className="profile-availability"><span />MSc student</span></div>
        <div className="academic-portrait hero-portrait">{profile.photo ? <img src={sitePath(profile.photo)} alt={"Portrait of " + profile.name} width={320} height={360} fetchPriority="high" /> : <span>{profile.initials}</span>}</div>
        <div className="academic-profile-details"><GraduationCap size={23} /><div><strong>{education[0]?.institution}</strong><span>Mechanical Engineering</span></div></div>
        <div className="academic-profile-location"><MapPin size={14} />{profile.location}</div>
      </aside>
    </div>
  </section>;
}
