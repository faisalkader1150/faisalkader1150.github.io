"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import research from "@/content/research.json";
import { sitePath } from "@/lib/site-path";
import LaserScene from "@/components/laser-scene";

export function ResearchTeaser() {
  const model = research.gallery.find(group => group.id === "simulation")!.images[0];
  return <section className="research-teaser shell" aria-labelledby="current-research-title"><div className="research-teaser-copy"><p className="eyebrow"><span className="status-dot" />CURRENT MSc RESEARCH</p><h2 id="current-research-title">Femtosecond laser<br /><span>joining of sapphire.</span></h2><p>My work brings together laser-processing experiments, microscopy, Raman characterisation and supporting thermal modelling to investigate interfacial modification and cracking.</p><p className="research-teaser-supervisor">Supervised by <a href={research.supervisor.url} target="_blank" rel="noreferrer">{research.supervisor.name}</a></p><a className="button button-primary" href={sitePath("/research") + "#sapphire-joining"}>Read the research overview</a></div><div className="research-teaser-images"><figure className="teaser-laser"><div role="img" aria-label="Illustration of a focused laser processing stacked transparent plates"><LaserScene compact sceneId="home-research-teaser" /></div><figcaption>Laser processing · Illustration</figcaption></figure><figure className="teaser-model"><img src={sitePath(model.src)} alt={model.alt} loading="lazy" /><figcaption>Supporting thermal model</figcaption></figure></div></section>;
}

export default function ResearchCaseStudy() {
  const [groupIndex, setGroupIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const group = research.gallery[groupIndex];
  const image = group.images[imageIndex];
  function move(direction: number) { setImageIndex(index => (index + direction + group.images.length) % group.images.length); }
  useEffect(() => {
    if (enlarged && !dialog.current?.open) dialog.current?.showModal();
    if (!enlarged && dialog.current?.open) dialog.current.close();
  }, [enlarged]);
  return <article className="research-case-study shell" id="sapphire-joining" aria-labelledby="sapphire-research-title">
    <header className="research-case-header"><p className="eyebrow">CURRENT MSc RESEARCH</p><p className="research-affiliation">{research.institution}</p><h2 id="sapphire-research-title">{research.title}</h2><p className="research-case-subtitle">{research.subtitle}</p><div className="research-supervision"><span>Supervisor</span><a href={research.supervisor.url} target="_blank" rel="noreferrer">{research.supervisor.name}</a></div></header>
    <div className="research-case-layout"><div className="research-narrative"><p className="research-question">{research.question}</p>{research.paragraphs.map(text => <p key={text}>{text}</p>)}<h3>My contribution</h3><ul>{research.contributions.map(text => <li key={text}>{text}</li>)}</ul></div><aside className="research-method-card" aria-label="Research methods and supervision"><p className="research-status"><span className="status-dot" />{research.status}</p><div><h3>Methods</h3><ul>{research.methods.map(text => <li key={text}>{text}</li>)}</ul></div><div><h3>Tools</h3><ul>{research.tools.map(text => <li key={text}>{text}</li>)}</ul></div><p className="research-public-note">Public overview: processing settings, numerical results and peak positions are not shown.</p></aside></div>
    <section className="research-gallery" id="research-gallery" aria-labelledby="research-gallery-title"><div className="research-gallery-heading"><div><p className="eyebrow">FROM THE RESEARCH</p><h3 id="research-gallery-title">Observations &amp; model views.</h3></div><div className="research-gallery-tabs" role="group" aria-label="Choose research image category">{research.gallery.map((item, index) => <button key={item.id} type="button" aria-pressed={groupIndex === index} onClick={() => { setGroupIndex(index); setImageIndex(0); }}>{item.label}</button>)}</div></div><p className="research-gallery-note">{research.galleryNote}</p>
      <div className="research-gallery-stage" role="region" aria-label="Research image gallery" tabIndex={0} onKeyDown={event => { if (event.key === "ArrowRight") { event.preventDefault(); move(1); } if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } }}>
        <div className="research-image-bar"><span>{group.kind}</span><button type="button" onClick={() => setEnlarged(true)} aria-label="Enlarge research image"><Expand size={15} /><span>Enlarge</span></button></div>
        <figure><div className={"research-image-frame image-kind-" + group.id}><img key={image.src} src={sitePath(image.src)} alt={image.alt} loading="lazy" /></div><figcaption aria-live="polite"><strong>{image.title}</strong><span>{image.caption}</span></figcaption></figure>
        {group.images.length > 1 && <div className="research-image-navigation"><button type="button" onClick={() => move(-1)} aria-label="Previous research image"><ChevronLeft size={18} /></button><div className="research-image-choices" role="group" aria-label="Choose image in this category">{group.images.map((item, index) => <button key={item.src} type="button" aria-pressed={imageIndex === index} onClick={() => setImageIndex(index)}>{item.title}</button>)}</div><button type="button" onClick={() => move(1)} aria-label="Next research image"><ChevronRight size={18} /></button></div>}
      </div>
      {group.id === "simulation" && <div className="research-motion"><div className="research-motion-heading"><h4>Thermal and elastic model animations.</h4><p>Stored COMSOL results from separate local thermal and bulk elastic calculations. Each clip uses a fixed colour range. Playback timing is adjusted for viewing; numerical scales are withheld.</p></div><div className="research-motion-grid">{research.animations.map(clip => <figure className="research-motion-card" key={clip.src}><video controls playsInline preload="none" poster={sitePath(clip.poster)} aria-label={clip.title}><source src={sitePath(clip.src)} type="video/mp4" />Your browser does not support this video.</video><figcaption><strong>{clip.title}</strong><span>{clip.caption}</span></figcaption></figure>)}</div></div>}
    </section>
    <dialog ref={dialog} className="research-lightbox" onClose={() => setEnlarged(false)} onClick={event => { if (event.target === dialog.current) setEnlarged(false); }} aria-labelledby="research-lightbox-title"><button type="button" className="research-lightbox-close" onClick={() => setEnlarged(false)} aria-label="Close enlarged research image"><X size={22} /></button><h3 id="research-lightbox-title">{image.title}</h3><img src={enlarged ? sitePath(image.src) : undefined} alt={image.alt} /><p>{image.caption}</p></dialog>
  </article>;
}
