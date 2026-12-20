"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { services, serviceMessage } from "@/data/services";
import { whatsapp } from "@/data/site-config";
import styles from "./Services.module.css";

const views = [
  { image: services[3].image, alt: services[3].alt, caption: "Ejecución de fachada" },
  { ...services[1], caption: "Renovación de interiores" },
  { ...services[2], caption: "Enchape de baño" },
  { image: "/images/materials/acabados-interiores.png", alt: "Colocación de pisos y revestimiento de una escalera", caption: "Control de acabados" },
];

export function Services() {
  const [active, setActive] = useState(0);
  const focus = views[active];
  return (
    <section id="servicios" className={`wrap ${styles.inner}`} aria-labelledby="services-title">
      <figure className={styles.figure}>
        <div className="register">
          <div className={styles.image}>
            {views.map((item,i)=><Image key={item.image} src={item.image} alt={item.alt} fill
              sizes="(max-width: 800px) 90vw, 42vw" aria-hidden={i!==active}/>)}
          </div>
        </div>
        <figcaption aria-live="polite">
          <span className="notation">Fig. 0{active+1}</span>{focus.caption}
        </figcaption>
      </figure>
      <div className={styles.head}>
        <p className="eyebrow">Servicios</p>
        <h2 id="services-title" className="section-title">¿Qué tienes <em>en mente?</em></h2>
      </div>
      <div>
        {services.map((item,i) => (
          <div className={styles.row} key={item.id}>
            <h3><button type="button" aria-expanded={i===active} aria-disabled={i===active}
              aria-controls={"service-"+item.id} onClick={() => setActive(i)}>
              <span>0{i+1}</span>{item.title}{i===active ? <Minus/> : <Plus/>}
            </button></h3>
            <div className={styles.info} hidden={i!==active} id={"service-"+item.id}>
              <p>{item.intro}</p>
              <div>
                <Link className="text-action" href={"/servicios/"+item.id}>Ver servicio <ArrowUpRight size={16}/></Link>
                <a className="text-action" target="_blank" rel="noopener noreferrer" href={whatsapp(serviceMessage(item.title))}>Cotizar <ArrowUpRight size={16}/></a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
