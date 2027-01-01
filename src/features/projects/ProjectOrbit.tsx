'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { createProjectOrbit } from './projectOrbitEngine';
import './ProjectOrbit.css';

export interface OrbitProject {
  slug: string;
  name: string;
  /** Responsive variants of the cover (e.g. /_img/images/projects/<slug>.960.webp); the small one is used on phones. */
  image: string;
  imageSmall?: string;
  href: string;
}

interface ProjectOrbitProps {
  projects: OrbitProject[];
  lang: 'ar' | 'en';
}

/**
 * "مدار المشاريع" — a sticky, scroll-driven helix of the project covers on the Projects tab.
 * The covers come from the site (same images as the catalog), the palette from the brand tokens.
 * Images only: the owner had the title/kicker/button/skip overlay removed — the covers speak for themselves.
 */
export function ProjectOrbit({ projects, lang }: ProjectOrbitProps) {
  const router = useRouter();
  const isEn = lang === 'en';
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const poolRef = useRef<HTMLDivElement>(null);
  const personRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  // 7 turns max (4 of flight + the 3 ground rings): the owner found the full 10-turn shaft too deep.
  // The covers beyond the first 56 still appear in the list right after the orbit.
  const turns = Math.min(7, Math.max(3, Math.ceil(projects.length / 8)));

  useEffect(() => {
    const section = sectionRef.current, stage = stageRef.current, canvas = canvasRef.current;
    const pool = poolRef.current, person = personRef.current, intro = introRef.current, hint = hintRef.current;
    if (!section || !stage || !canvas || !pool || !person || !intro || !hint || projects.length === 0) return;
    const narrow = window.matchMedia('(max-width: 760px)').matches;
    // Covers load in waves: the first two turns (what the visitor sees first) at once, the rest while the
    // browser is idle — 77 requests at once on a phone starve the first paint and make the scroll stutter.
    const FIRST_WAVE = 16, WAVE = 12;
    const items = projects.map((p) => {
      const img = new Image();
      img.decoding = 'async';
      img.fetchPriority = 'low';
      return { slug: p.slug, name: p.name, img, href: p.href, src: narrow && p.imageSmall ? p.imageSmall : p.image };
    });
    items.slice(0, FIRST_WAVE).forEach((it) => { it.img.fetchPriority = 'high'; it.img.src = it.src; });
    let idle = 0;
    const loadWave = () => {
      idle = 0;
      items.slice(loaded, loaded + WAVE).forEach((it) => { it.img.src = it.src; });
      loaded += WAVE;
      if (loaded < items.length) schedule();
    };
    let loaded = FIRST_WAVE;
    const idleApi = window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (h: number) => void };
    const schedule = () => { idle = idleApi.requestIdleCallback ? idleApi.requestIdleCallback(loadWave, { timeout: 1500 }) : window.setTimeout(loadWave, 400); };
    schedule();
    const destroy = createProjectOrbit({
      section, stage, canvas, pool, person, intro, hint, items, turns,
      onSelect: (item) => router.push(item.href),
    });
    return () => {
      if (idle) { if (idleApi.cancelIdleCallback) idleApi.cancelIdleCallback(idle); else window.clearTimeout(idle); }
      destroy();
    };
  }, [projects, router, turns]);

  return (
    <section
      ref={sectionRef}
      className={`project-orbit ${isEn ? 'project-orbit--ltr' : 'project-orbit--rtl'}`}
      style={{ '--orbit-turns': turns } as React.CSSProperties}
      aria-label={isEn ? 'Project orbit' : 'مدار المشاريع'}
    >
      <div className="project-orbit-stage" ref={stageRef}>
        <div className="project-orbit-pool" ref={poolRef} aria-hidden="true" />
        <canvas className="project-orbit-wall" ref={canvasRef} aria-hidden="true" />
        <div className="project-orbit-person" ref={personRef} aria-hidden="true">
          {/* The visitor stands at the centre of the orbit (decorative, from the owner's orbit page); 2x source so he stays sharp on high-dpi phones */}
          <img src="/images/orbit/visitor.webp" alt="" width={2048} height={3072} />
        </div>
        <div className="project-orbit-vignette" aria-hidden="true" />
        {/* No text overlay any more — kept empty because the engine drives its opacity/inert state. */}
        <div className="project-orbit-intro" ref={introRef} aria-hidden="true" />
        <div className="project-orbit-hint" ref={hintRef} hidden />
      </div>
    </section>
  );
}

export default ProjectOrbit;
