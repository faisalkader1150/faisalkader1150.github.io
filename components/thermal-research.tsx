"use client";

import { useId, useState } from "react";
import { ArrowRight, FlaskConical } from "lucide-react";
import { sitePath } from "@/lib/site-path";

export type ThermalView = "temperature" | "mesh" | "flow";
const descriptions = {
  temperature: "A conceptual view of local heating and the surrounding material response.",
  mesh: "An illustrative discretisation of the material into finite elements.",
  flow: "A schematic view of heat spreading away from the interaction region.",
};

/** Original diagram in drawing coordinates only. No COMSOL data or physical dimensions. */
export function ThermalModelScene({ mode = "temperature", compact = false }: { mode?: ThermalView; compact?: boolean }) {
  const uid = "thermal" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const top = "94,188 366,88 650,206 376,318";
  const a = [94, 188], b = [366, 88], d = [376, 318];
  const point = (u: number, v: number) => [a[0] + (b[0] - a[0]) * u + (d[0] - a[0]) * v, a[1] + (b[1] - a[1]) * u + (d[1] - a[1]) * v];
  return <svg className={"thermal-scene" + (compact ? " compact" : "")} viewBox="0 0 744 420" role="img" aria-labelledby={uid + "title " + uid + "desc"}>
    <title id={uid + "title"}>{mode === "mesh" ? "Finite-element mesh illustration" : mode === "flow" ? "Conductive heat-flow illustration" : "Local thermal-field illustration"}</title>
    <desc id={uid + "desc"}>{descriptions[mode]} This is an original explanatory schematic, not a simulation result, and has no physical dimensions or numerical scale.</desc>
    <defs>
      <linearGradient id={uid + "plate"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#274864" /><stop offset="1" stopColor="#112639" /></linearGradient>
      <radialGradient id={uid + "heat"}><stop stopColor="#fff0ab" /><stop offset=".17" stopColor="#ffb664" /><stop offset=".34" stopColor="#f57853" /><stop offset=".52" stopColor="#b7679f" /><stop offset=".74" stopColor="#5280c9" /><stop offset="1" stopColor="#3b8dbe" stopOpacity="0" /></radialGradient>
      <linearGradient id={uid + "beam"} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#8de2e2" stopOpacity="0" /><stop offset="1" stopColor="#a7f6f0" stopOpacity=".75" /></linearGradient>
      <clipPath id={uid + "clip"}><polygon points={top} /></clipPath>
      <marker id={uid + "arrow"} markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 6 3.5 0 7" fill="none" stroke="#a2efeb" strokeWidth="1.3" /></marker>
      <pattern id={uid + "grid"} width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#81b6cc" strokeWidth=".5" opacity=".12" /></pattern>
    </defs>
    <rect width="744" height="420" fill={"url(#" + uid + "grid)"} />
    <g className="thermal-plate">
      <polygon points="94,225 376,355 650,243 650,263 376,375 94,245" fill="#102336" stroke="#527f98" strokeWidth="1.1" />
      <polygon points="94,225 366,125 650,243 376,355" fill="#183348" stroke="#527f98" strokeWidth="1.1" />
      <polygon points="94,188 376,318 376,338 94,208" fill="#1c3c51" stroke="#6f9eb0" />
      <polygon points="376,318 650,206 650,226 376,338" fill="#142f43" stroke="#6f9eb0" />
      <polygon points={top} fill={"url(#" + uid + "plate)"} stroke="#83aabd" strokeWidth="1.1" />
    </g>
    <g clipPath={"url(#" + uid + "clip)"}>
      {mode !== "mesh" && <>
        <ellipse cx="370" cy="207" rx="170" ry="79" fill={"url(#" + uid + "heat)"} transform="rotate(3 370 207)" opacity={mode === "flow" ? ".65" : ".97"} />
        {[1, 2, 3, 4, 5].map(n => <ellipse key={n} cx="370" cy="207" rx={n * 26} ry={n * 11} transform="rotate(3 370 207)" fill="none" stroke={n < 3 ? "#ffdf9f" : "#b6d5e5"} strokeWidth=".8" opacity=".34" />)}
      </>}
      <g stroke={mode === "mesh" ? "#94d7dd" : "#749baa"} strokeWidth={mode === "mesh" ? ".85" : ".55"} opacity={mode === "mesh" ? ".8" : ".2"}>
        {Array.from({ length: 15 }, (_, n) => { const u = n / 14, p = point(u, 0), q = point(u, 1); return <line key={"u" + n} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />; })}
        {Array.from({ length: 13 }, (_, n) => { const v = n / 12, p = point(0, v), q = point(1, v); return <line key={"v" + n} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />; })}
        {mode === "mesh" && Array.from({ length: 14 }, (_, i) => Array.from({ length: 12 }, (_, j) => { const p = point(i / 14, j / 12), q = point((i + 1) / 14, (j + 1) / 12); return <line key={i + "-" + j} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />; }))}
      </g>
    </g>
    {mode !== "mesh" && <g><path d="M354 22H386L375 202H365Z" fill={"url(#" + uid + "beam)"} /><line x1="370" y1="28" x2="370" y2="196" stroke="#a8f6ef" strokeWidth="1.2" opacity=".8" strokeDasharray="4 6" /><ellipse className="thermal-focus" cx="370" cy="204" rx="11" ry="5" fill="#fff4bf" /></g>}
    {mode === "flow" && <g fill="none" stroke="#a2efeb" strokeWidth="2" strokeLinecap="round" markerEnd={"url(#" + uid + "arrow)"}>
      <path d="M340 195Q290 176 236 176" /><path d="M397 198Q452 173 504 166" /><path d="M340 220Q291 240 244 253" /><path d="M400 222Q451 245 509 258" /><path d="M374 231Q377 274 377 299" />
    </g>}
    {!compact && <g fill="#a8c5d8" fontFamily="inherit" fontSize="12" letterSpacing="1.2">
      <text x="36" y="378">{mode === "mesh" ? "FINITE ELEMENTS" : mode === "flow" ? "CONDUCTIVE HEAT FLOW" : "ILLUSTRATIVE THERMAL FIELD"}</text>
      <path d="M586 294h70v24" fill="none" stroke="#7396ab" strokeWidth=".8" /><text x="608" y="338" textAnchor="middle">MATERIAL INTERFACE</text>
      {mode !== "mesh" && <text x="405" y="55">LASER INPUT</text>}
    </g>}
  </svg>;
}

export default function ThermalResearch({ showLink = true }: { showLink?: boolean }) {
  const [mode, setMode] = useState<ThermalView>("temperature");
  const views: [ThermalView, string][] = [["temperature", "Temperature field"], ["mesh", "Mesh"], ["flow", "Heat flow"]];
  return <section className="thermal-research shell" id="simulation" aria-labelledby="thermal-research-title">
    <div className="thermal-research-copy"><p className="eyebrow"><span className="status-dot" />CURRENT RESEARCH PRACTICE</p><h2 id="thermal-research-title">Understanding the<br /><span>thermal response.</span></h2><p>My physical experiments are the starting point. I use COMSOL Multiphysics to explore heating, cooling and thermal stress as possible explanations for the material changes observed after laser processing.</p>
      <div className="thermal-methods"><div><span className="method-mark" /><p><strong>Build the model</strong><span>Represent the material and a proposed heating mechanism.</span></p></div><div><span className="method-mark" /><p><strong>Inspect the response</strong><span>Explore heat spreading, cooling and temperature gradients.</span></p></div><div><span className="method-mark" /><p><strong>Check the assumptions</strong><span>Review the mesh and solver behaviour before interpreting results.</span></p></div></div>
      {showLink && <a className="text-link" href={sitePath("/research")}>More about my research <ArrowRight size={17} /></a>}
    </div>
    <figure className="thermal-workbench"><div className="workbench-header"><span><FlaskConical size={16} />COMSOL MODELLING</span><span className="workbench-label">Research schematic</span></div><div className="thermal-view-controls" role="group" aria-label="Choose model illustration">{views.map(([value, label]) => <button key={value} type="button" aria-pressed={mode === value} onClick={() => setMode(value)}>{label}</button>)}</div><ThermalModelScene mode={mode} /><div className="thermal-view-description" aria-live="polite">{descriptions[mode]}</div><figcaption>Illustrative model, not a simulation result. Not to scale.</figcaption></figure>
  </section>;
}
