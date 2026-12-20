"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, ArrowUpRight } from "lucide-react";
import { whatsapp } from "@/data/site-config";
import styles from "./VideoShowcaseSection.module.css";

const showcaseVideos = [
  {
    id: "recorrido-01",
    src: "/videos/constructora_presentacion_v2_con_musica.mp4",
    poster: "/images/gallery/sala-cocina-piso-pulido.webp",
    duration: "0:35",
    label: "Recorrido interior",
    ariaLabel: "Recorrido por el interior de una vivienda construida",
  },
  {
    id: "recorrido-02",
    src: "/videos/recorrido-obra-02.mp4",
    poster: "/images/gallery/interior-residencial-acabados.jpg",
    duration: "0:37",
    label: "Detalles de obra",
    ariaLabel: "Recorrido por los detalles de una obra ejecutada",
  },
  {
    id: "recorrido-03",
    src: "/videos/recorrido-obra-03.mp4",
    poster: "/images/gallery/fachada-residencial-tres-niveles.webp",
    duration: "0:33",
    label: "Proyecto residencial",
    ariaLabel: "Recorrido por un proyecto residencial ejecutado",
  },
] as const;

export function VideoShowcaseSection() {
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const player = useRef<HTMLVideoElement>(null);
  const item = showcaseVideos[index];

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
    });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [index]);

  return (
    <section className={styles.section} aria-labelledby="tour-title">
      <div className={`wrap ${styles.inner}`}>
        <div>
          <p className="eyebrow">Recorridos de obra</p>
          <h2 className="section-title" id="tour-title">Dentro de la vivienda</h2>
          <div className={styles.options} role="group" aria-label="Elegir recorrido">
            {showcaseVideos.map((video,i) => (
              <button type="button" key={video.id} aria-pressed={index===i}
                onClick={() => {
                  if (i === index) return;
                  setStarted(false);
                  setFailed(false);
                  setIndex(i);
                }}>
                <Image src={video.poster} width={60} height={64} alt=""/>
                {video.label}
                <span>{video.duration}</span>
              </button>
            ))}
          </div>
          <a className="text-action" target="_blank" rel="noopener noreferrer"
            href={whatsapp(`Hola, Dilber. Vi el video «${item.label}» y quisiera conversar sobre una obra similar.`)}>
            Consultar por este recorrido <ArrowUpRight size={16}/>
          </a>
        </div>
        <div className={styles.frame} aria-live="polite">
          <video ref={player} key={item.id} controls={started} playsInline preload="none" src={item.src}
            poster={item.poster} aria-label={item.ariaLabel} onPlay={()=>setStarted(true)}
            onError={()=>setFailed(true)} />
          {failed ? <a className={styles.play} href={item.src} target="_blank" rel="noopener noreferrer">Abrir video</a>
            : !started && <button className={styles.play} type="button" aria-label={`Reproducir ${item.label}`}
                onClick={() => {
                  const video = player.current;
                  video?.play().catch(() => {
                    if (player.current === video) setFailed(true);
                  });
                }}><Play size={20} fill="currentColor"/> Ver recorrido</button>}
        </div>
      </div>
    </section>
  );
}
