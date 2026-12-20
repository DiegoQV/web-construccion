"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Box, MoonStar, Sun, Sunset } from "lucide-react";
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

export function Story({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const manual = useRef(1);
  const refresh = useRef<()=>void>(()=>{});

  useEffect(()=>{
    const section = root.current!;
    const scene = stage.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = -1;
    function draw() {
      frame = 0;
      const box = section.getBoundingClientRect();
      const plane = scene.getBoundingClientRect();
      const height = plane.height;
      const offset = plane.top - box.top;
      const travel = box.height-height;
      const progress = motion.matches || travel<=0 ? chapters[manual.current].progress :
        Math.max(0,Math.min(1,offset/travel));
      const header = String(progress>.705 && box.bottom>window.innerHeight*.55);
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
      put("position",Math.min(1,progress/.97));
      setActive(progress<.24 ? 0 : progress<.54 ? 1 : progress<.74 ? 2 : 3);
    }
    refresh.current = draw;
    const schedule = ()=>{ if(!frame) frame=requestAnimationFrame(draw); };
    draw();
    const observer = new ResizeObserver(schedule);
    observer.observe(scene);
    observer.observe(section);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    motion.addEventListener("change",schedule);
    return ()=>{
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      motion.removeEventListener("change",schedule);
    };
  },[]);

  function select(i:number) {
    const section = root.current!;
    const scene = stage.current!;
    manual.current=i;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      refresh.current();
      return;
    }
    const top = window.scrollY + section.getBoundingClientRect().top - parseFloat(getComputedStyle(scene).top);
    window.scrollTo({top: Math.max(0,top+(section.offsetHeight-scene.offsetHeight)*chapters[i].progress),behavior:"smooth"});
  }

  const chapter = chapters[active];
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
          <button type="button" className={styles.mobileNext} onClick={()=>select(Math.min(3,active+1))}>
            Desliza para descubrir<ArrowDown size={15}/>
          </button>
        </div>
        <span className={styles.credit}>{active===0?"Maqueta digital":active===1?"Fotografía de obra":"Simulación de iluminación"}</span>
      </div>
      <div className={styles.bar}>
        <button className={styles.scroll} onClick={()=>{
          if(active<3) select(active+1);
          else document.getElementById("servicios")?.scrollIntoView();
        }}>
          <span><ArrowDown size={18}/></span>{active===3?"Ver servicios":"Desliza para descubrir"}
        </button>
        <div className={styles.steps} role="group" aria-label="Etapas de la transformación">
          {chapters.map(({label,icon:Icon},i)=><button type="button" key={label}
            aria-pressed={active===i} onClick={()=>select(i)}>
            <Icon size={19} strokeWidth={1.5}/>{label}
          </button>)}
        </div>
      </div>
    </div>
  </section>;
}
