import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="el-maestro" className={`wrap ${styles.inner}`} aria-labelledby="about-title">
      <div className={styles.photo}>
        <Image src="/images/about/dilber-tuesta.webp" alt="Dilber Tuesta en una obra de Chachapoyas" fill sizes="(max-width: 767px) 88vw, 420px" />
      </div>
      <div>
        <p className="eyebrow">Maestro constructor</p>
        <h2 id="about-title" className="section-title">Soy {siteConfig.ownerName}.</h2>
        <p className={styles.story}>Desde {siteConfig.foundingYear} acompaño a familias de Chachapoyas en la construcción y remodelación de sus viviendas.</p>
        <p className={styles.story}>Antes de empezar, revisamos juntos el terreno, los materiales y el presupuesto. Durante la obra superviso los avances y conversamos sobre cada decisión, hasta la entrega.</p>
        <a className="text-action" href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer">Conversemos por WhatsApp <ArrowUpRight size={18}/></a>
      </div>
    </section>
  );
}
