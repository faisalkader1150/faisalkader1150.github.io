"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, Copy, Download, FlaskConical, Globe, GraduationCap, Mail, MapPin, Menu, MessageCircle, Phone, Settings2, Trophy, Workflow, X } from "lucide-react";
import { sitePath } from "@/lib/site-path";
import type { PortfolioContent } from "@/lib/portfolio-schema";

export type PortfolioView = "home" | "about" | "research" | "experience" | "contact";
type Project = PortfolioContent["projects"][number];

const socialNames: Record<string, string> = { facebook: "Facebook", instagram: "Instagram", youtube: "YouTube", github: "GitHub", x: "X", website: "Website" };

function SocialIcon({ platform }: { platform: string }) {
  if (platform === "website") return <Globe size={20} aria-hidden="true" />;
  if (platform === "email") return <Mail size={20} aria-hidden="true" />;
  if (platform === "wechat") return <MessageCircle size={20} aria-hidden="true" />;
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    {platform === "facebook" && <path d="M14 22v-9h3l.5-3H14V8.2c0-.9.3-1.7 1.8-1.7H18V3.1c-.4-.1-1.7-.2-3-.2-3 0-5 1.8-5 5.1v2H7v3h3v9z" />}
    {platform === "linkedin" && <><circle cx="5" cy="5" r="2" /><path d="M3.2 9H7v12H3.2zm6.3 0h3.6v1.6c.6-1.1 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.5V21h-3.8v-6c0-1.4 0-3.1-1.9-3.1s-2.1 1.5-2.1 3V21H9.5z" /></>}
    {platform === "instagram" && <g fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.6" cy="6.5" r="1" fill="currentColor" stroke="none" /></g>}
    {platform === "youtube" && <><rect x="2" y="5" width="20" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="m10 8 6 4-6 4z" /></>}
    {platform === "github" && <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.58 4.94.36.31.68.92.68 1.86v2.73c0 .26.18.58.69.48A10 10 0 0 0 12 2z" />}
    {platform === "x" && <path d="M4 3h4.7l4.3 6.2L18.5 3H21l-6.9 8.1L21 21h-4.7l-4.9-7.1L5.3 21H2.8l7.5-9L4 3zm3.7 1.8H7L17.3 19.2h.7L7.7 4.8z" />}
    {platform === "whatsapp" && <><path d="m4 20 1.1-4.1a8.5 8.5 0 1 1 3.2 3.2L4 20z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M9.2 7.4c-.4 0-.9.6-.9 1.3 0 2.6 3.8 6.4 6.4 6.4.7 0 1.3-.5 1.3-.9l-.4-1.3-1.8-.8-.9.8a7.6 7.6 0 0 1-2.6-2.6l.8-.9-.8-1.8z" /></>}
  </svg>;
}

function LaserScene({ compact = false, sceneId }: { compact?: boolean; sceneId: string }) {
  const uid = sceneId.replace(/[^a-zA-Z0-9_-]/g, "");
  return <svg viewBox="0 0 680 520" className={`laser-scene ${compact ? "compact" : ""}`} fill="none" aria-hidden="true">
    <defs>
      <pattern id={`grid${uid}`} width="38" height="38" patternUnits="userSpaceOnUse"><path d="M38 0H0V38" stroke="currentColor" strokeWidth=".5" opacity=".16" /></pattern>
      <linearGradient id={`glass${uid}`} x1="130" y1="220" x2="555" y2="375" gradientUnits="userSpaceOnUse"><stop stopColor="#69cbd8" stopOpacity=".7"/><stop offset="1" stopColor="#98c8ed" stopOpacity=".1"/></linearGradient>
      <linearGradient id={`beam${uid}`} x1="342" y1="88" x2="342" y2="300" gradientUnits="userSpaceOnUse"><stop stopColor="#6cb7ff" stopOpacity=".05"/><stop offset="1" stopColor="#41d3d2" stopOpacity=".9"/></linearGradient>
      <radialGradient id={`focus${uid}`}><stop stopColor="#68e4e5" stopOpacity=".6"/><stop offset="1" stopColor="#68e4e5" stopOpacity="0"/></radialGradient>
    </defs>
    <path fill={`url(#grid${uid})`} d="M0 0h680v520H0z"/>
    <g stroke="#6a9cb3" strokeWidth="1">
      <path d="m113 293 211-122 245 142-211 123z" fill={`url(#glass${uid})`}/>
      <path d="M113 293v27l245 143v-27m211-123v27L358 463" fill="#5d97b3" fillOpacity=".22"/>
      <path d="m113 320 211-122 245 142" opacity=".35" strokeDasharray="4 5"/>
      <path d="m113 237 211-122 245 142-211 123z" fill={`url(#glass${uid})`}/>
      <path d="M113 237v27l245 143v-27m211-123v27L358 407" fill="#70afc9" fillOpacity=".35"/>
      <path d="m113 264 211-122 245 142" opacity=".3" strokeDasharray="4 5"/>
    </g>
    <path d="m302 65 80 0-28 196h-25z" fill={`url(#beam${uid})`}/>
    <path d="M342 66v197" stroke="#4bd4d5" strokeWidth="1.5" className="beam-line"/>
    <ellipse cx="342" cy="263" rx="65" ry="35" fill={`url(#focus${uid})`}/>
    <path d="m272 222 126 73" stroke="#4bd4d5" strokeWidth="2"/>
    <path d="m266 229 126 73" stroke="#d5fbff" strokeWidth="1.5" opacity=".9"/>
    <circle cx="342" cy="263" r="5" fill="#4bd4d5"/><circle cx="342" cy="263" r="12" stroke="#4bd4d5" strokeOpacity=".4"/>
    <g stroke="#698fa9" strokeWidth=".8"><path d="M342 67h116M453 67v67m-5-6 5 6 5-6M113 330v72l74 43M569 340v40l-79 47M119 409l64 37"/><path d="m302 65 40-22 40 22-40 23z" fill="#294960"/><path d="M302 65v22l40 23 40-23V65m-40 23v22" fill="#5284a2" fillOpacity=".6"/></g>
    <g fill="#a8c5d8" fontFamily="monospace" fontSize="10" letterSpacing="1.2"><text x="468" y="71">LASER INPUT</text><text x="50" y="442">TRANSPARENT</text><text x="50" y="457">MATERIALS</text><text x="497" y="433">FOCAL REGION</text></g>
    <path d="M31 27v18m-9-9h18M642 470v18m-9-9h18" stroke="#7198b0"/>
  </svg>;
}

function AutomationScene() {
  return <svg viewBox="0 0 640 350" fill="none" aria-hidden="true" className="automation-scene">
    <g stroke="#779db6" strokeWidth="1.4"><path d="M122 109h77m128 0h70v-51h78m-78 51h78m-78 0v51h78"/><path d="M122 267h77m128 0h147"/></g>
    <g fill="#223c52" stroke="#46728f"><rect x="37" y="81" width="86" height="56" rx="7"/><rect x="199" y="72" width="128" height="74" rx="8"/><rect x="474" y="34" width="117" height="48" rx="6"/><rect x="474" y="85" width="117" height="48" rx="6"/><rect x="474" y="136" width="117" height="48" rx="6"/><rect x="37" y="239" width="86" height="56" rx="7"/><rect x="199" y="230" width="128" height="74" rx="8"/><rect x="474" y="243" width="117" height="48" rx="6"/></g>
    <g fill="#d6eaf4" fontFamily="sans-serif" fontSize="13" textAnchor="middle"><text x="80" y="114">One click</text><text x="263" y="105">Publishing</text><text x="263" y="123">agent</text><text x="532" y="63">Facebook</text><text x="532" y="114">Instagram</text><text x="532" y="165">YouTube</text><text x="80" y="272">Inquiry</text><text x="263" y="263">Email support</text><text x="263" y="281">agent</text><text x="532" y="272">Service reply</text></g>
    <g fill="#4bd4d5"><circle cx="162" cy="109" r="4"/><circle cx="395" cy="109" r="4"/><circle cx="395" cy="267" r="4"/></g>
    <path d="M37 207h554" stroke="#46728f" strokeDasharray="3 7"/>
  </svg>;
}

function MechanicalScene() {
  return <svg viewBox="0 0 640 350" fill="none" aria-hidden="true" className="mechanical-scene">
    <g stroke="#729eb8" strokeWidth="1.1"><path d="m209 61 114-27 121 66-114 28z" fill="#2e536e"/><path d="M209 61v209l121 64V128m114-28v209l-114 25" fill="#4c7897" fillOpacity=".55"/><path d="m209 270 114-26 121 65"/><path d="m228 97 83 44v139l-83-44z" fill="#375e7b"/><path d="m347 149 78-18v102l-78 18z" fill="#3d8a9d"/><path d="m233 105 68 37m-68-21 68 37m-68-21 68 37"/>
      <ellipse cx="270" cy="211" rx="24" ry="34" transform="rotate(-25 270 211)"/><path d="m257 193 27 38m-29-20 34-2m-23-20 9 44"/><path d="m350 279 69-16v17l-69 16z" fill="#4bd4d5" fillOpacity=".5"/>
      <path d="M209 60h-71v30m306 10h77v49M228 236h-95v19" strokeDasharray="4 4"/>
    </g><g fill="#a6c6db" fontFamily="monospace" fontSize="10" letterSpacing="1"><text x="79" y="110">COMPONENT FIT</text><text x="477" y="167">INTEGRATION</text><text x="65" y="278">PROTOTYPING</text></g>
    <path d="M72 36v15m-7-7h14m489 253v15m-7-7h14" stroke="#739eb6"/>
  </svg>;
}

function ProjectVisual({ project, context = "card" }: { project: Project; context?: string }) {
  if (project.image) return <div className="project-image"><img src={sitePath(project.image)} alt={project.title} loading="lazy" /></div>;
  return <div className={`project-visual visual-${project.visual}`}>{project.visual === "laser" ? <LaserScene compact sceneId={`${context}-${project.id}`} /> : project.visual === "automation" ? <AutomationScene /> : <MechanicalScene />}<span className="visual-caption">{project.visual === "automation" ? "Workflow illustration" : project.visual === "mechanical" ? "Integration illustration" : "Research illustration"}</span></div>;
}


function PageIntro({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return <div className="page-intro shell"><p className="eyebrow"><span className="status-dot" />{label}</p><h1>{title}</h1><div className="intro-rule" /><p className="page-description">{children}</p></div>;
}

export default function Portfolio({ content, view = "home" }: { content: PortfolioContent; view?: PortfolioView }) {
  const { profile, projects, experience, education, skillGroups, awards, community, languages } = content;
  const [filter, setFilter] = useState("All work");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const categories = ["All work", ...new Set(projects.map(project => project.category))];
  const filteredProjects = filter === "All work" ? projects : projects.filter(project => project.category === filter);
  const shownProjects = view === "home" ? projects.slice(0, 3) : filteredProjects;
  const navigation: [string, string, PortfolioView][] = [["Home", "/", "home"], ["About", "/about", "about"], ["Research & projects", "/research", "research"], ["Experience", "/experience", "experience"], ["Contact", "/contact", "contact"]];
  const whatsappNumber = profile.whatsapp.replace(/\D/g, "");
  const professionalTitles = profile.titles;
  const socialProfiles = profile.socialLinks;

  useEffect(() => {
    if (activeProject && dialog.current && !dialog.current.open) dialog.current.showModal();
    if (!activeProject && dialog.current?.open) dialog.current.close();
  }, [activeProject]);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(""), 2200);
    return () => clearTimeout(timer);
  }, [copied]);
  async function copy(value: string, label: string) {
    try { await navigator.clipboard.writeText(value); setCopied(label + " copied"); }
    catch { setCopied(label + ": " + value); }
  }

  const contactLinks = <>
    {socialProfiles.map((link, index) => <a key={index} href={link.url} target="_blank" rel="noopener noreferrer"><span className="channel-label"><SocialIcon platform={link.platform} />{socialNames[link.platform]}</span><ArrowUpRight size={16} /></a>)}
    {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="channel-label"><SocialIcon platform="linkedin" />LinkedIn</span><ArrowUpRight size={16} /></a>}
    {profile.wechat && <button type="button" onClick={() => copy(profile.wechat, "WeChat ID")}><span className="channel-label"><SocialIcon platform="wechat" />WeChat</span><Copy size={15} /></button>}
    {whatsappNumber && <a href={"https://wa.me/" + whatsappNumber} target="_blank" rel="noreferrer"><span className="channel-label"><SocialIcon platform="whatsapp" />WhatsApp</span><ArrowUpRight size={16} /></a>}
    {profile.phone && <a href={"tel:" + profile.phone.replace(/[^+\d]/g, "")}><span className="channel-label"><Phone size={19} />Phone</span><ArrowUpRight size={16} /></a>}
  </>;

  const socialIcons = socialProfiles.length > 0 || profile.linkedin || whatsappNumber || profile.wechat || profile.email ? <nav className="social-icons" aria-label="Social media and contact links">
    {socialProfiles.map((link, index) => <a className={"social-button social-" + link.platform} href={link.url} key={index} target="_blank" rel="noopener noreferrer" aria-label={socialNames[link.platform] + " (opens in a new tab)"} title={socialNames[link.platform]}><SocialIcon platform={link.platform} /></a>)}
    {profile.linkedin && <a className="social-button social-linkedin" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" title="LinkedIn"><SocialIcon platform="linkedin" /></a>}
    {whatsappNumber && <a className="social-button social-whatsapp" href={"https://wa.me/" + whatsappNumber} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (opens in a new tab)" title="WhatsApp"><SocialIcon platform="whatsapp" /></a>}
    {profile.wechat && <button className="social-button social-wechat" type="button" onClick={() => copy(profile.wechat, "WeChat ID")} aria-label="Copy WeChat ID" title="Copy WeChat ID"><SocialIcon platform="wechat" /></button>}
    {profile.email && <a className="social-button social-email" href={"mailto:" + profile.email} aria-label="Email" title="Email"><SocialIcon platform="email" /></a>}
  </nav> : null;

  return <div className={"portfolio-site view-" + view} id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="header-inner shell">
      <a href={sitePath("/")} className="wordmark" aria-label={profile.name + ", home"}><span className={"brand-symbol" + (profile.photo ? " brand-portrait" : "")}>{profile.photo ? <img src={sitePath(profile.photo)} alt="" width={46} height={46} /> : profile.initials}</span><span className="brand-copy">{profile.shortName}{professionalTitles.length > 0 && <small>{professionalTitles.join(" · ")}</small>}</span></a>
      <nav id="main-navigation" className={menuOpen ? "site-nav open" : "site-nav"} aria-label="Main navigation">{navigation.map(([label, href, itemView]) => <a key={href} href={sitePath(href)} aria-current={view === itemView ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <button type="button" className="menu-toggle" aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={23} /> : <Menu size={23} />}</button>
    </div></header>

    <main id="main">
      {view === "home" && <>
        <section className="profile-hero" aria-labelledby="hero-title">
          <div className="hero-orbit orbit-one" aria-hidden="true" /><div className="hero-orbit orbit-two" aria-hidden="true" />
          <div className="profile-hero-inner shell">
            <div className="hero-portrait-wrap"><div className="hero-portrait">{profile.photo ? <img src={sitePath(profile.photo)} alt={"Portrait of " + profile.name} width={248} height={248} fetchPriority="high" /> : <span>{profile.initials}</span>}</div><span className="portrait-emblem" aria-hidden="true"><FlaskConical size={26} /></span><span className="portrait-spark spark-one" aria-hidden="true" /><span className="portrait-spark spark-two" aria-hidden="true" /></div>
            <h1 id="hero-title" className="profile-hero-name">{profile.name}</h1>
            <div className="hero-badges" aria-label="Professional titles and location">{professionalTitles.map((title, index) => <span className={"hero-badge title-badge title-tone-" + index % 2} key={index}>{index % 2 === 0 ? <Settings2 size={19} aria-hidden="true" /> : <FlaskConical size={19} aria-hidden="true" />}<span>{title}</span></span>)}{profile.location && <span className="hero-badge location-badge"><MapPin size={18} aria-hidden="true" /><span>{profile.location}</span></span>}</div>
            {profile.headline && <p className="profile-hero-headline">{profile.headline.split("\n").join(" ")}</p>}
            <p className="profile-hero-intro">{profile.intro}</p>
            <div className="hero-actions"><a className="button button-primary" href={sitePath("/research")}>Explore my work <ArrowUpRight size={19} /></a>{profile.cv && <a className="button button-outline" href={sitePath(profile.cv)} target="_blank" rel="noreferrer">Download CV <Download size={17} /></a>}</div>
            {socialIcons}
            {education[0]?.institution && <p className="hero-affiliation"><GraduationCap size={16} aria-hidden="true" />{education[0].institution}</p>}
          </div>
        </section>
        <div className="focus-strip"><div className="shell focus-inner"><span>FROM RESEARCH TO PRACTICE</span><div><span><FlaskConical size={16} />Laser processing</span><span>Mechanical engineering</span><span><Workflow size={16} />Workflow automation</span></div></div></div>
      </>}

      {view === "about" && <PageIntro label="BACKGROUND & DIRECTION" title="About me.">Mechanical engineering, precision manufacturing, and the practical experience behind my work.</PageIntro>}
      {view === "research" && <PageIntro label="RESEARCH & PRACTICAL WORK" title="Research & projects.">Explore my work in femtosecond laser processing, mechanical integration, and n8n workflow automation.</PageIntro>}
      {view === "experience" && <PageIntro label="PROFESSIONAL EXPERIENCE" title="Learning by doing.">Engineering, international collaboration, and the experience of turning technical work into useful solutions.</PageIntro>}
      {view === "contact" && <PageIntro label="GET IN TOUCH" title="Let's talk.">For research opportunities, engineering projects, or workflow automation, you can reach me through the channels below.</PageIntro>}

      {(view === "home" || view === "research") && <section className="work-section shell section-space" id="work" aria-labelledby="work-title">
        <div className="section-top"><div><p className="eyebrow section-number">SELECTED WORK</p><h2 id="work-title">Research with purpose.<br /><span className="muted-word">Systems that work.</span></h2></div>{view === "home" ? <a className="text-link" href={sitePath("/research")}>All research & projects <ArrowRight size={17} /></a> : <p className="section-note">Select a project to read about its purpose, my role, and the tools involved.</p>}</div>
        {view === "research" && projects.length > 0 && <div className="work-filters" aria-label="Filter projects">{categories.map(category => <button type="button" key={category} aria-pressed={filter === category} className={filter === category ? "filter active" : "filter"} onClick={() => setFilter(category)}>{category}<span>{String(category === "All work" ? projects.length : projects.filter(project => project.category === category).length).padStart(2, "0")}</span></button>)}</div>}
        <div className="work-grid">{shownProjects.map(project => <button type="button" className={"work-card" + (project.visual === "laser" ? " featured" : "")} key={project.id} onClick={() => setActiveProject(project)} aria-label={"Explore " + project.title}>
          <ProjectVisual project={project} /><div className="work-card-copy"><div className="project-meta"><span>{project.category}</span><span>{project.period}</span></div><h3>{project.title}</h3><p>{project.summary}</p><div className="project-tags">{project.technologies.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div><div className="work-card-bottom"><span className={project.status.toLowerCase().includes("ongoing") ? "project-status ongoing" : "project-status"}>{project.status}</span><span className="card-detail">Project details <ArrowUpRight size={18} /></span></div></div>
        </button>)}</div>{projects.length === 0 && <p className="empty-state">Project details will appear here when added.</p>}
      </section>}

      {(view === "home" || view === "about") && <section className="about-section" id="about" aria-labelledby="about-title"><div className="shell section-space"><div className="about-grid"><div className="about-photo">{profile.photo ? <img src={sitePath(profile.photo)} alt={"Portrait of " + profile.name} loading="lazy" /> : <div className="portrait-placeholder" aria-label={profile.name}>{profile.initials}</div>}<div className="photo-label"><span>{profile.name}</span><small><MapPin size={12} />{profile.location}</small></div></div>
        <div className="about-copy"><p className="eyebrow section-number">THE PERSON BEHIND THE WORK</p><h2 id="about-title">A practical approach.<br /><span className="accent">A research mindset.</span></h2>{(view === "home" ? profile.about.slice(0, 1) : profile.about).map((paragraph, index) => <p key={index}>{paragraph}</p>)}{view === "home" ? <a className="text-link about-more" href={sitePath("/about")}>More about me <ArrowRight size={17} /></a> : <div className="about-details"><span className="icon-tile"><GraduationCap size={22} /></span><div><span className="small-label">CURRENT ACADEMIC DIRECTION</span><strong>{education[0]?.institution || profile.role}</strong>{education[0]?.degree && <p>{education[0].degree}</p>}</div></div>}</div>
      </div></div></section>}

      {view === "about" && <>
        <section className="education-section shell section-space" aria-labelledby="education-title"><div className="section-top"><div><p className="eyebrow section-number">ACADEMIC BACKGROUND</p><h2 id="education-title">Education.</h2></div><span className="icon-tile"><GraduationCap size={26} /></span></div><div className="education-grid">{education.map((item, index) => <article className="education-item" key={item.id}><span className="education-index">{String(index + 1).padStart(2, "0")}</span><span className="small-label">{item.period}</span><h3>{item.degree}</h3><p className="education-institution">{item.institution}</p>{item.description && <p className="education-description">{item.description}</p>}</article>)}</div></section>
        <section className="skills-section"><div className="shell section-space"><div className="section-top"><div><p className="eyebrow section-number">ENGINEERING TOOLKIT</p><h2>Tools I work with.</h2></div><p className="section-note">Software, methods, and practical skills for engineering, research, and automation.</p></div><div className="skills-grid">{skillGroups.map((group, index) => <article className="skill-group" key={group.id}><span className="small-label">{String(index + 1).padStart(2, "0")}</span><h3>{group.title}</h3><div>{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>{languages.length > 0 && <div className="language-panel"><h3>Languages</h3><div className="language-grid">{languages.map(language => <div key={language.name}><strong>{language.name}</strong><span>{language.level}</span></div>)}</div></div>}</div></section>
        <section className="recognition-section shell section-space"><div className="section-top"><div><p className="eyebrow section-number">BEYOND THE WORK</p><h2>Recognition & community.</h2></div><p className="section-note">Photography, volunteering, and working with people from different backgrounds.</p></div><div className="recognition-grid"><div className="recognition-panel"><h3 className="recognition-heading"><Trophy size={20} />Honors & recognition</h3><div className="awards-list">{awards.map(award => <article key={award.id}><div><h4>{award.title}</h4>{award.organization && <p>{award.organization}</p>}</div>{award.year && <span>{award.year}</span>}</article>)}</div></div><div className="recognition-panel"><h3 className="recognition-heading"><BriefcaseBusiness size={20} />Community & volunteering</h3><div className="community-list">{community.map(item => <article key={item.id}><h4>{item.role}</h4><p>{item.organization}{item.period ? " / " + item.period : ""}</p>{item.description && <small>{item.description}</small>}</article>)}</div></div></div></section>
      </>}

      {view === "experience" && <section className="experience-section shell section-space" id="experience" aria-labelledby="experience-title"><div className="section-top"><div><p className="eyebrow section-number">CAREER & PRACTICAL EXPERIENCE</p><h2 id="experience-title">My professional journey.</h2></div><span className="icon-tile"><BriefcaseBusiness size={25} /></span></div><ol className="experience-list">{experience.map((item, index) => <li key={item.id}><div className="experience-marker"><span>{String(index + 1).padStart(2, "0")}</span></div><article className="experience-content"><div className="experience-topline"><span className="experience-year">{item.period}</span>{item.kind && <span className="experience-kind">{item.kind}</span>}</div><h3>{item.role}</h3><p className="experience-company">{item.company}</p>{item.location && <p className="experience-location"><MapPin size={12} />{item.location}</p>}{item.description && <p className="experience-description">{item.description}</p>}</article></li>)}</ol>{experience.length === 0 && <p className="empty-state">Experience will appear here when added.</p>}</section>}

      {view === "contact" && <section className="contact-section shell section-space" id="contact" aria-labelledby="contact-title"><div className="contact-grid"><div className="contact-card"><span className="icon-tile"><Mail size={27} /></span><p className="eyebrow section-number">DIRECT CONTACT</p><h2 id="contact-title">Start a conversation.</h2><p>I would be glad to hear about your research, engineering project, or automation challenge.</p>{profile.email && <a className="contact-email" href={"mailto:" + profile.email}>{profile.email}<ArrowUpRight size={21} /></a>}{profile.location && <div className="contact-location"><MapPin size={16} />{profile.location}</div>}</div><div className="contact-card contact-secondary"><h3>Find me online.</h3><p>Connect through a professional or messaging channel.</p><div className="contact-channels">{contactLinks}</div>{profile.cv && <div className="contact-cv"><span className="small-label">MY BACKGROUND</span><a className="button button-outline" href={sitePath(profile.cv)} target="_blank" rel="noreferrer">Download my CV <Download size={17} /></a></div>}</div></div></section>}

      {view !== "contact" && <section className="contact-banner shell" aria-labelledby="contact-banner-title"><div><p className="eyebrow">GET IN TOUCH</p><h2 id="contact-banner-title">Let's explore the next idea.</h2><p>Research, engineering, or a workflow that could work better.</p></div><a className="button button-primary" href={sitePath("/contact")}>Contact me <ArrowUpRight size={19} /></a></section>}
    </main>
    <footer className="site-footer shell"><a className="footer-name" href={sitePath("/")}>{profile.shortName}<small>Engineering · Research · Automation</small></a><span>© {new Date().getFullYear()} {profile.name}</span><div><a href="#top">Back to top ↑</a></div></footer>
    {copied && <div className="copy-toast" role="status"><Check size={16} />{copied}</div>}
    <dialog ref={dialog} className="project-dialog" onClose={() => setActiveProject(null)} onClick={event => { if (event.target === dialog.current) setActiveProject(null); }} aria-labelledby="project-dialog-title">{activeProject && <div className="project-dialog-inner"><button type="button" className="dialog-close" onClick={() => setActiveProject(null)} aria-label="Close project"><X size={22} /></button><div className="dialog-visual"><ProjectVisual project={activeProject} context="dialog" /></div><div className="dialog-copy"><p className="eyebrow">{activeProject.category} / {activeProject.period}</p><h2 id="project-dialog-title">{activeProject.title}</h2><span className="dialog-status">{activeProject.status}</span><p className="dialog-summary">{activeProject.summary}</p><div className="dialog-role"><span className="small-label">MY ROLE</span><p>{activeProject.role}</p></div><h3>Project details</h3><ul>{activeProject.highlights.map((highlight, index) => <li key={index}>{highlight}</li>)}</ul><div className="project-tags">{activeProject.technologies.map(tag => <span key={tag}>{tag}</span>)}</div>{activeProject.link && <a className="button button-primary" href={activeProject.link} target="_blank" rel="noreferrer">View project <ArrowUpRight size={17} /></a>}{profile.email && <a className="text-link dialog-contact" href={"mailto:" + profile.email + "?subject=" + encodeURIComponent("About your project: " + activeProject.title)}>Ask me about this project <Mail size={16} /></a>}</div></div>}</dialog>
  </div>;
}
