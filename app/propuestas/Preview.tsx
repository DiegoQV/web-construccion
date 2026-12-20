"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Menu, Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { siteConfig } from "@/data/site-config";
import { Content } from "./Content";
import s from "./Preview.module.css";

type Variant = "horizonte" | "materia" | "oficio";

const photos = [
  { src: "/images/hero/concepto-andes.png", title: "Visualización arquitectónica", alt: "Concepto de vivienda con vistas a los Andes al anochecer" },
  { src: "/images/hero/residencia-oficial.png", title: "Residencia familiar", alt: "Fachada de dos niveles con ventanales de madera" },
  { src: "/images/hero/casa-nocturna.png", title: "Vivienda al anochecer", alt: "Iluminación de fachada residencial al anochecer" },
  { src: "/images/gallery/pasillo-acabados-interiores.webp", title: "Acabados interiores", alt: "Iluminación y revestimientos de un pasillo" },
];
const galleries = { horizonte: [0, 1, 2], materia: [1, 3, 2], oficio: [2, 1, 3] };
const links = [["Inicio","inicio"],["Proyectos","proyectos"],["Servicios","servicios"],["Sobre mí","el-maestro"],["Proceso","proceso"]];

function Brand() {
  return <a className={s.brand} href="#inicio" aria-label="Dilber Tuesta, inicio">
    <svg viewBox="0 0 54 50" fill="none" stroke="currentColor" strokeWidth="2.15" aria-hidden="true">
      <path d="M3 45V17L29 4v41M10 45V21l12-6v30M16 45V25M29 4l22 11v7L35.5 14v31M42 18v27M49 26v19"/>
    </svg>
    <span>Dilber Tuesta<small>Maestro constructor</small></span>
  </a>;
}

function Navigation() {
  const [open, setOpen] = useState(false);
  return <header className={s.header} data-open={open} onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}
    onClick={e => { if ((e.target as Element).closest("a")) setOpen(false); }}>
    <Brand />
    <nav id="navigation" aria-label="Principal">
      {links.map(([label,id]) => <a key={id} href={"#"+id}>{label}</a>)}
    </nav>
    <a className={s.outline} href="#contacto">Hablemos <ArrowUpRight size={17}/></a>
    <button type="button" aria-controls="navigation" aria-expanded={open} aria-label={open ? "Cerrar menú" : "Abrir menú"}
      className={s.menu} onClick={()=>setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>;
}

function Cover({variant, play}: {variant: Variant; play: () => void}) {
  const [index, setIndex] = useState(0);
  const start = useRef({ x: 0, y: 0 });
  const images = galleries[variant].map(id => photos[id]);
  const move = (by: number) => setIndex(i => (i + by + images.length) % images.length);
  const actions = <div className={s.actions}>
    <a className={s.primary} href="#contacto">Cotizar mi proyecto <ArrowUpRight size={19} /></a>
    <button className={s.play} onClick={play}><span><Play size={13} fill="currentColor"/></span>Ver recorrido</button>
  </div>;
  const controls = <div className={s.controls}>
    <span className={s.caption} aria-live="polite">{images[index].title}</span>
    <div className={s.counter}>0{index+1}<b><i style={{ transform: "translateX("+100*index+"%)" }}/></b>03</div>
    <button onClick={()=>move(-1)} aria-label="Imagen anterior"><ArrowLeft/></button>
    <button onClick={()=>move(1)} aria-label="Imagen siguiente"><ArrowRight/></button>
  </div>;

  return <section className={s.cover} id="inicio" aria-label="Presentación"
    onTouchStart={e => {start.current = {x: e.touches[0].clientX, y: e.touches[0].clientY};}}
    onTouchEnd={e => {
      const delta = start.current.x - e.changedTouches[0].clientX;
      if (Math.abs(delta) < Math.abs(start.current.y - e.changedTouches[0].clientY)) return;
      if (Math.abs(delta)>70) move(Math.sign(delta));
    }}>
    <Navigation />
    <div className={s.intro}>
      {variant === "horizonte" && <>
        <p className={s.label}>Chachapoyas, Perú</p>
        <h1>La casa que<br/><em>imaginaste.</em></h1>
        <p className={s.description}>Construcción, remodelación y acabados de viviendas en Amazonas desde 2011.</p>
        {actions}
      </>}
      {variant === "materia" && <>
        <h1>Construcción<br/>residencial<span>.</span></h1>
        <div>
          <p className={s.label}>Chachapoyas, Perú</p>
          <p className={s.description}>Soy Dilber Tuesta. Desde 2011 construyo y remodelo viviendas en Amazonas.</p>
          {actions}
        </div>
      </>}
      {variant === "oficio" && <>
        <p className={s.label}>Chachapoyas · Desde 2011</p>
        <h1>El oficio de<br/><em>construir.</em></h1>
        <p className={s.description}>Tu vivienda, desde los cimientos hasta el último acabado. Habla directamente con el maestro a cargo de tu obra.</p>
        {actions}
      </>}
    </div>
    <div className={s.visual}>
      {images.map((photo,i) =>
        <Image key={photo.src} src={photo.src} alt={photo.alt} aria-hidden={index!==i}
          fill sizes={variant === "oficio" ? "(min-width: 950px) 65vw, 90vh" :
            variant === "horizonte" ? "(max-aspect-ratio: 3/2) 160vh, 100vw" : "(max-width:760px) 75vh, 100vw"}
          preload={i===0}
          className={index===i?s.selected:""} />)}
      {variant !== "horizonte" && controls}
    </div>
    {variant === "horizonte" && <div className={s.bottom}>
      <a href="#proyectos"><ArrowDown size={17}/>Explorar obras</a>
      {controls}
    </div>}
  </section>;
}

export function Preview({variant}: {variant: Variant}) {
  const player = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  function play() {
    player.current?.showModal();
    video.current?.play().catch(()=>{ /* Native controls remain available. */ });
  }
  return <div className={s.site+" "+s[variant]}>
    <main id="main-content">
      <Cover variant={variant} play={play}/>
      <Content play={play} servicesFirst={variant==="materia"} />
    </main>
    <footer className={s.footer}>
      <Brand/>
      <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
      <Link href="/privacidad">Privacidad</Link>
      <a href="#inicio">Volver arriba <ArrowUp size={16}/></a>
      <nav aria-label="Comparar diseños">Propuestas
        {Object.keys(galleries).map(name => <Link key={name} href={"/propuestas/"+name}
          aria-current={variant===name?"page":undefined}>{name}</Link>)}
      </nav>
    </footer>
    <dialog className={s.dialog} aria-label="Recorrido por la obra" ref={player}
      onClose={()=>video.current?.pause()} onClick={e=>{if(e.target===player.current) player.current.close();}}>
      <button aria-label="Cerrar video" onClick={()=>player.current?.close()}><X /></button>
      <video controls playsInline ref={video} preload="none" src="/videos/constructora_presentacion_v2_con_musica.mp4"/>
    </dialog>
  </div>;
}
