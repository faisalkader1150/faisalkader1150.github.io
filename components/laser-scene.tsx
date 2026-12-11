"use client";

/** Explanatory illustration in drawing coordinates; no model data. */
export default function LaserScene({ compact = false, sceneId }: { compact?: boolean; sceneId: string }) {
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
