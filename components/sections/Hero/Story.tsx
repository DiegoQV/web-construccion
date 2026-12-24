"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Box, MoonStar, Pause, Play, RotateCcw, Sun, Sunset } from "lucide-react";
import styles from "./Hero.module.css";

const chapters = [
  { label: "Maqueta", icon: Box, progress: 0, title: "Todo empieza", end: "con una idea." },
  { label: "Día", icon: Sun, progress: .42, title: "La idea", end: "toma forma." },
  { label: "Atardecer", icon: Sunset, progress: .62, title: "Cae la tarde", end: "en casa." },
  { label: "Noche", icon: MoonStar, progress: .97, title: "Se enciende", end: "tu hogar." },
];

function smooth(a: number, b: number, p: number) {
  const t = Math.max(0,Math.min(1,(p-a)/(b-a)));
  return t*t*(3-2*t);
}

function chapterIndex(progress: number) {
  return progress < .24 ? 0 : progress < .54 ? 1 : progress < .74 ? 2 : 3;
}

const duration = 10000;
const end = chapters[chapters.length - 1].progress;

export function Story({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const controls = useRef<{ toggle: () => void; select: (index: number) => void } | null>(null);

  useEffect(()=>{
    const section = root.current!;
    const scene = stage.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = -1;
    let started: number | null = null;
    let playbackY: number | null = null;
    let previousTravel = 0;
    let pinnedProgress: number | null = null;

    function measure() {
      const box = section.getBoundingClientRect();
      const inset = parseFloat(getComputedStyle(scene).top) || 0;
      const start = window.scrollY + box.top - inset;
      const travel = Math.max(0, box.height - scene.getBoundingClientRect().height);
      return { start, travel, bottom: box.bottom };
    }

    function paint(progress: number, bottom: number) {
      const header = String(progress>.705 && bottom>window.innerHeight*.55);
      if (section.dataset.header !== header) section.dataset.header = header;
      if (progress===last) return;
      last = progress;
      section.dataset.dark = String(progress>.705);
      section.dataset.photo = String(progress>.31);
      const put = (key:string,n:number,unit="")=>scene.style.setProperty("--"+key,n.toFixed(4)+unit);
      const reveal = Math.min(1,progress/.345);
      put("draft",1-smooth(.015,.24,progress));
      put("model",1-smooth(.33,.37,progress));
      put("sweep",2+reveal*106,"%");
      put("day",smooth(.23,.38,progress));
      put("landscape",smooth(.23,.38,progress));
      put("dusk",smooth(.48,.62,progress)*(1-smooth(.63,.79,progress)));
      put("night",smooth(.625,.82,progress));
      put("bank1",smooth(.762,.815,progress));
      put("bank2",smooth(.802,.857,progress));
      put("bank3",smooth(.842,.90,progress));
      put("porch",smooth(.89,.953,progress));
      put("position",Math.min(1,progress/end));
      setActive(chapterIndex(progress));
      setFinished(progress >= end - .001);
    }

    function pause() {
      if (started === null) return;
      started = null;
      setPlaying(false);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function draw(now: number) {
      frame = 0;
      const { start, travel, bottom } = measure();
      // Rotation changes the length of the sticky section. Only restore the
      // scroll position if the visitor was still inside the pinned scene.
      if (travel !== previousTravel && travel && pinnedProgress !== null) {
        window.scrollTo({ top: start + travel * pinnedProgress, behavior: "instant" });
        if (playbackY !== null) playbackY = window.scrollY;
      }
      previousTravel = travel;
      const offset = window.scrollY - start;
      pinnedProgress = travel && offset >= 0 && offset <= travel ? offset / travel : null;
      // Let a manual scroll or a navigation link take over immediately.
      if (playbackY !== null && Math.abs(window.scrollY - playbackY) > 1) {
        playbackY = null;
        pause();
      }
      if (started !== null) {
        const progress = Math.max(0, Math.min(end, (now - started) / duration));
        window.scrollTo({ top: start + travel * progress, behavior: "instant" });
        playbackY = window.scrollY;
        pinnedProgress = progress;
        paint(progress, bottom);
        if (progress < end) schedule();
        else pause();
        return;
      }

      // Keep a paused frame until the user scrolls. Without a scroll range
      // the playback and chapter buttons still control the scene directly.
      if (playbackY !== null || !travel) {
        paint(Math.max(0, last), bottom);
        return;
      }
      const progress = Math.max(0, Math.min(1, offset / travel));
      // Reduced motion uses still chapters unless playback was explicitly requested.
      paint(motion.matches ? chapters[chapterIndex(progress)].progress : progress, bottom);
    }

    controls.current = {
      toggle() {
        if (started !== null) return pause();
        const from = last >= end - .001 ? 0 : Math.max(0, last);
        started = performance.now() - from * duration;
        setPlaying(true);
        schedule();
      },
      select(index) {
        pause();
        playbackY = null;
        const { start, travel, bottom } = measure();
        const progress = chapters[index].progress;
        if (!travel) return paint(progress, bottom);
        window.scrollTo({ top: start + travel * progress, behavior: motion.matches ? "instant" : "smooth" });
        schedule();
      },
    };

    function reset() {
      pause();
      playbackY = null;
      schedule();
    }
    draw(performance.now());
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    observer?.observe(scene);
    observer?.observe(section);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    window.addEventListener("pageshow",reset);
    document.addEventListener("visibilitychange",pause);
    motion.addEventListener?.("change",reset);
    return ()=>{
      controls.current = null;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      window.removeEventListener("pageshow",reset);
      document.removeEventListener("visibilitychange",pause);
      motion.removeEventListener?.("change",reset);
    };
  },[]);

  const chapter = chapters[active];
  const PlaybackIcon = playing ? Pause : finished ? RotateCcw : Play;
  const action = playing ? "Pausar" : finished ? "Repetir" : "Ver";
  return <section ref={root} className={styles.hero} aria-label="De la maqueta a tu hogar">
    <div ref={stage} className={styles.stage}>
      <div className={styles.horizon}/>
      <div className={styles.twilight}/>
      <div className={styles.midnight}/>
      <div className={styles.content}>
        {children}
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Construcción residencial</p>
          <h1 className={styles.heading}>
            <span className="sr-only">Construcción de viviendas en Chachapoyas con Dilber Tuesta</span>
            <span aria-hidden="true" key={chapter.label}>{chapter.title}<em>{chapter.end}</em></span>
          </h1>
          <p className={styles.description}>Construimos y remodelamos viviendas en Chachapoyas, Amazonas, desde 2011.</p>
          <a className={styles.link} href={active===3?"#contacto":"#proyectos"}>
            {active===3?"Cotizar mi proyecto":"Explorar obras"} <ArrowUpRight size={19} strokeWidth={1.7}/>
          </a>
          <button type="button" className={styles.mobileNext} onClick={()=>controls.current?.select(Math.min(3,active+1))}>
            Desliza para descubrir<ArrowDown size={15}/>
          </button>
        </div>
        <span className={styles.credit}>{active===0?"Maqueta digital":active===1?"Fotografía de obra":"Simulación de iluminación"}</span>
      </div>
      <div className={styles.bar}>
        <button type="button" className={styles.scroll} onClick={()=>controls.current?.toggle()}>
          <span className={styles.playIcon}><PlaybackIcon size={17} aria-hidden="true"/></span>
          <span className={styles.longLabel}>{action} animación</span>
          <span className={styles.shortLabel}>{playing || finished ? action : "Animar"}</span>
        </button>
        <div className={styles.steps} role="group" aria-label="Etapas de la transformación">
          {chapters.map(({label,icon:Icon},i)=><button type="button" key={label}
            aria-pressed={active===i} onClick={()=>controls.current?.select(i)}>
            <Icon size={19} strokeWidth={1.5}/>{label}
          </button>)}
        </div>
      </div>
    </div>
  </section>;
}
