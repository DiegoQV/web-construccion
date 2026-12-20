"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import type { ProjectImage } from "@/types/project";
import styles from "./Comparison.module.css";

export function Comparison({ before, after }: { before: ProjectImage; after: ProjectImage }) {
  const [position, setPosition] = useState(46);
  const sizes = "(max-width: 820px) 95vw, 55vw";

  return (
    <div className={styles.frame}>
      <Image src={after.src} alt={after.alt} fill sizes={sizes} draggable={false}/>
      <div className={styles.earlier} style={{clipPath: `inset(0 ${100-position}% 0 0)`}}>
        <Image src={before.src} alt={before.alt} fill sizes={sizes} draggable={false}/>
      </div>
      {position > 20 && <span className={styles.before}>Antes</span>}
      {position < 80 && <span className={styles.after}>Después</span>}
      <div className={styles.handle} style={{left: position + "%"}} aria-hidden="true">
        <ChevronsLeftRight size={22} />
      </div>
      <input type="range" min="0" max="100" value={position} onChange={e=>setPosition(e.target.valueAsNumber)}
        aria-label="Comparar la fachada antes y después de instalar la carpintería"
        aria-valuetext={`${position}% antes, ${100-position}% después`}/>
    </div>
  );
}
