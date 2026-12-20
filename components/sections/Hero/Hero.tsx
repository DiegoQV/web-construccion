import Image from "next/image";
import original from "@/public/images/hero/residencia-oficial.png";
import { FacadeOutline, Model } from "./Facade";
import { Lighting } from "./Lighting";
import { Story } from "./Story";
import styles from "./Hero.module.css";

export function Hero() {
  const photo = <Image src={original} fill preload sizes="(max-width: 760px) 125vw, 84vw"
    alt="" draggable={false} />;

  return <Story>
    <div role="img" aria-label="Fachada de la vivienda de dos pisos en Chachapoyas, con ventanales de madera en esquina. La maqueta y la simulación de luz se basan en la misma fotografía." className={styles.art}>
      <FacadeOutline/>
      <div className={styles.ground}/>
      <svg className={styles.guides} viewBox="0 0 1536 1024" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M271 351L864 35 M1267 267L800 30 M253 327V898 M1277 244V919 M173 819L786 960 M639 960L1441 860" strokeDasharray="5 7"/>
          <path d="M230 356H288 M254 331V381 M1252 270H1302 M1277 245V295 M812 51H860 M836 27V75 M687 945H735 M711 921V969"/>
          <path d="M205 395L205 812M191 395H289M191 812H239 M198 402L212 388 M198 819L212 805 M190 630H220"/>
          <path d="M283 870L694 969 M745 970L1300 900 M277 877L289 863 M687 976L701 962 M738 977L752 963 M1293 907L1307 893"/>
        </g>
      </svg>
      <div className={styles.model}><Model/></div>
      <div className={styles.materials}>{photo}</div>
      <div className={styles.backdrop}>{photo}<Lighting/></div>
    </div>
  </Story>;
}
