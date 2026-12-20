"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Plus, Minus, MoveHorizontal } from "lucide-react";
import { projects } from "@/data/projects";
import { Comparison } from "./Comparison";
import styles from "./Gallery.module.css";

const categories = ["Todas", ...new Set(projects.map(p => p.category))];
const preview = ["casa-dos-pisos-dia", "pasillo-acabados-interiores", "bano-enchape-decorativo", "vivienda-unifamiliar-ladera"];
const ordered = [
  ...preview.flatMap(id => projects.filter(p => p.id === id)),
  ...projects.filter(p => !preview.includes(p.id)),
];
const house = ordered[0];

export function Gallery() {
  const [category, setCategory] = useState("Todas");
  const [more, setMore] = useState(false);
  const [active, setActive] = useState(0);
  const all = category === "Todas";
  const visible = all ? ordered.slice(0, more ? projects.length : preview.length) : projects.filter(p => p.category === category);

  return <section id="proyectos" className={styles.gallery} aria-labelledby="gallery-title">
    <div className={`wrap ${styles.catalog}`}>
      <header className={styles.header}>
        <div>
          <p className="eyebrow">Portafolio · Chachapoyas</p>
          <h2 className="section-title" id="gallery-title">Obras <em>realizadas</em></h2>
        </div>
        <div className={styles.filters} role="group" aria-label="Filtrar obras">
          {categories.map(name => <button key={name} type="button" aria-pressed={name===category}
            onClick={() => { setCategory(name); setMore(false); setActive(0); }}>{name}</button>)}
        </div>
      </header>
      <p className="sr-only" aria-live="polite">{visible.length} de {projects.length} obras</p>
      <div className={all && !more ? styles.panels : styles.grid} id="project-list">
        {visible.map((project,i) => (
          <Link className={styles.card} key={project.id} data-open={active===i}
            onPointerEnter={e=>{ if(e.pointerType==="mouse") setActive(i); }} onFocus={()=>setActive(i)}
            href={"/obras/"+project.id} aria-label={"Ver obra · "+project.title}>
            <Image src={project.image.src} alt={project.image.alt} fill sizes="(max-width: 800px) 90vw, 49vw"
              style={{objectPosition:project.image.focalPoint}}/>
            <span className={styles.number}>0{ordered.indexOf(project)+1}</span>
            <div className={styles.title}>
              <span className="notation">{project.category} · {project.year}</span>
              <h3>{project.title}</h3>
            </div>
            <ArrowUpRight aria-hidden="true"/>
          </Link>
        ))}
      </div>
      {all && <div className={styles.more}><button type="button" className="text-action"
        aria-expanded={more} aria-controls="project-list" onClick={()=>{ setMore(!more); setActive(0); }}>
        {more ? <>Mostrar menos <Minus size={18}/></> : <>Ver las {projects.length} obras <Plus size={18}/></>}
      </button></div>}
    </div>
    {house.before && <article className="evening" aria-labelledby="window-title">
      <div className={`wrap ${styles.feature}`}>
        <div>
          <p className="eyebrow">Antes y después</p>
          <h2 className="section-title" id="window-title">Dos fachadas, <em>una esquina.</em></h2>
          <p className={styles.body}>En el segundo piso de esta vivienda, dos ventanales se unen en la esquina. Así cambió la fachada al instalar los marcos de madera y los vidrios.</p>
          <Link className="text-action" href={"/obras/"+house.id}>Ver ficha de la obra <ArrowUpRight size={18}/></Link>
        </div>
        <figure>
          <div className={`register ${styles.compare}`}>
            <Comparison before={house.before} after={house.image}/>
          </div>
          <figcaption><MoveHorizontal size={20} strokeWidth={1.5}/>Arrastra la línea para comparar</figcaption>
        </figure>
      </div>
    </article>}
  </section>;
}
