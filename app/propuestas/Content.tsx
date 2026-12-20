import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Minus, Play, Plus } from "lucide-react";
import { CTAFinal } from "@/components/sections/CTAFinal";
import { Comparison } from "@/components/sections/Gallery/Comparison";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { processSteps } from "@/data/process-steps";
import { faqItems } from "@/data/faq";
import { testimonials } from "@/data/testimonials";
import s from "./Preview.module.css";

function Portfolio() {
  const [active, setActive] = useState(0);
  const [all, setAll] = useState(false);
  return <section className={s.block} id="proyectos">
    <p className={s.label}>Portafolio</p>
    <div className={s.row}>
      <h2>Obras seleccionadas</h2>
      <button className={s.link} aria-expanded={all} onClick={()=>setAll(!all)}>
        {all ? <>Cerrar catálogo <Minus/></> : <>Ver las {projects.length} obras <Plus/></>}
      </button>
    </div>
    <div className={all ? s.grid : s.panels}>
      {projects.slice(0,all ? projects.length : 4).map(({id, image, title, year, category},i) =>
        <Link href={"/obras/"+id} key={id} className={s.panel} data-active={all || active===i}
          onPointerEnter={e=>{ if (e.pointerType==="mouse") setActive(i); }} onFocus={()=>setActive(i)}>
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 95vw, 48vw"
            style={{ objectPosition: image.focalPoint }}/>
          <span>0{i+1}</span>
          <div><small>{category} · {year}</small><h3>{title}</h3></div>
          <ArrowUpRight/>
        </Link>)}
    </div>
  </section>;
}

function Services() {
  const [current,setCurrent] = useState(0);
  const focus = services[current];
  return <section className={s.block+" "+s.split} id="servicios">
    <div>
      <p className={s.label}>Servicios</p>
      <h2>¿Qué necesitas?</h2>
      {services.map(({id,title,intro},i) =>
        <div className={s.item} key={id}>
          <h3><button aria-expanded={current===i} aria-disabled={current===i} aria-controls={id} onClick={()=>setCurrent(i)}>
            <span>0{i+1}</span>{title}{current===i?<Minus/>:<Plus/>}
          </button></h3>
          <div hidden={current!==i} id={id}>
            <p>{intro}</p>
            <Link className={s.link} href={"/servicios/"+id}>Ver servicio <ArrowUpRight/></Link>
          </div>
        </div>)}
    </div>
    <div className={s.frame}><Image key={focus.id} src={focus.image} alt={focus.alt} fill sizes="(max-width:760px) 92vw, 43vw"/></div>
  </section>;
}

function Detail() {
  const house = projects[0];
  return <section className={s.dark+" "+s.split+" "+s.detail}>
    <div>
      <p className={s.label}>Antes y después</p>
      <h2>Una esquina de madera y vidrio</h2>
      <p>Desliza la línea para ver cómo se unieron los dos ventanales de la planta alta en esta vivienda de Chachapoyas.</p>
      <Link className={s.link} href={"/obras/"+house.id}>Conocer la obra <ArrowUpRight/></Link>
    </div>
    {house.before && <div className={s.compare}><Comparison before={house.before} after={house.image}/></div>}
  </section>;
}

export function Content({play,servicesFirst}: {play:()=>void; servicesFirst:boolean}) {
  return <>
    {servicesFirst ? <Services/> : <Portfolio/>}
    <Detail/>
    {servicesFirst ? <Portfolio/> : <Services/>}
    <section className={s.block+" "+s.split+" "+s.about} id="el-maestro">
      <div className={s.frame}>
        <Image src="/images/about/dilber-tuesta.webp" alt="Dilber Tuesta, maestro constructor" fill sizes="(max-width:760px) 92vw, 40vw"/>
      </div>
      <div>
        <p className={s.label}>Maestro constructor</p>
        <h2>Soy Dilber Tuesta</h2>
        <p>Desde 2011 trabajo con familias de Chachapoyas en la construcción y remodelación de sus viviendas.</p>
        <p>Cuando me cuentas tu idea, revisamos juntos el terreno, los planos y el presupuesto. Durante la obra te explico qué estamos haciendo y qué decisiones siguen.</p>
        <button className={s.link} onClick={play}><Play size={16}/> Ver recorrido en obra</button>
      </div>
    </section>
    <section id="proceso" className={s.dark}>
      <p className={s.label}>Proceso de trabajo</p>
      <h2>Del terreno a las llaves</h2>
      <ol className={s.steps}>{processSteps.map(step=><li key={step.id}>
        <span>{step.number}</span><h3>{step.title}</h3><p>{step.description}</p>
      </li>)}</ol>
    </section>
    <figure className={s.quote}>
      <blockquote>“{testimonials[0].quote.split(". ")[1]}.”</blockquote>
      <figcaption>{testimonials[0].clientName} · {testimonials[0].projectType}</figcaption>
    </figure>
    <section className={s.block+" "+s.split+" "+s.faq}>
      <h2>Preguntas frecuentes</h2>
      <div>{faqItems.map(({id,question,answer})=><details key={id}>
        <summary>{question}<Plus/></summary><p>{answer}</p>
      </details>)}</div>
    </section>
    <CTAFinal/>
  </>;
}
