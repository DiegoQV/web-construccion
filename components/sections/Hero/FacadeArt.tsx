"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import original from "@/public/images/hero/residencia-oficial.png";
import styles from "./Hero.module.css";

export function FacadeArt({ children, lighting }: { children: ReactNode; lighting: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [useOriginal, setUseOriginal] = useState(false);
  const photo = (
    <Image src={original} fill preload sizes="(max-width: 760px) 125vw, 84vw"
      alt="" draggable={false} unoptimized={useOriginal}
      onLoad={() => setReady(true)} onError={() => setUseOriginal(true)} />
  );

  return (
    <div role="img" className={styles.art} data-ready={ready}
      aria-label="Fachada de la vivienda de dos pisos en Chachapoyas, con ventanales de madera en esquina. La maqueta y la simulación de luz se basan en la misma fotografía.">
      {children}
      <div className={styles.materials}>{photo}</div>
      <div className={styles.backdrop}>{photo}{lighting}</div>
    </div>
  );
}
