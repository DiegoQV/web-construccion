"use client";

import Image from "next/image";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { processSteps } from "@/data/process-steps";
import { materialsContent } from "@/data/materials";
import styles from "./Process.module.css";

const [finishes, structure, supervision] = materialsContent.features;
const illustrations = [
  { image: "/images/gallery/vivienda-unifamiliar-ladera.png", alt: "Vivienda en ladera", caption: "La pendiente y los accesos del terreno influyen en el alcance de la obra." },
  finishes,
  structure,
  supervision,
  { image: "/images/gallery/pasillo-acabados-interiores.webp", alt: "Pasillo de vivienda terminado", caption: "Revisamos contigo los acabados de cada ambiente antes de la entrega." },
];

export function Process() {
  const [active, setActive] = useState(0);
  const photo = illustrations[active];
  return (
    <section className={styles.process} id="proceso" aria-labelledby="process-title">
      <div className={`wrap ${styles.inner}`}>
        <div>
          <p className="eyebrow">Proceso de obra</p>
          <h2 id="process-title" className="section-title">Del terreno a la entrega</h2>
          <ol>
            {processSteps.map((step,i) => (
              <li key={step.id}>
                <h3>
                  <button type="button" onClick={()=>setActive(i)} aria-expanded={active===i} aria-disabled={active===i} aria-controls={step.id}>
                    <span>{step.number}</span>{step.title}
                    {active===i ? <Minus size={18}/> : <Plus size={18}/>}
                  </button>
                </h3>
                <div id={step.id} hidden={active!==i}>
                  <p>{step.description}</p>
                  <strong>{step.outcome}</strong>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <figure id="calidad" aria-live="polite">
          <div className={styles.photo}><Image key={photo.image} src={photo.image} alt={photo.alt} fill sizes="(max-width: 767px) 90vw, 43vw"/></div>
          <figcaption>{photo.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
