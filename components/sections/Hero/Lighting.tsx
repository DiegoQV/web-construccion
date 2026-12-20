import { Glazing, lamps } from "./Facade";
import styles from "./Hero.module.css";

export function Lighting() {
  return <>
    <div className={styles.sunset}/>
    <div className={styles.night}/>
    <svg className={styles.lighting} viewBox="0 0 1536 1024" aria-hidden="true">
      <defs>
        <filter id="dt-soft" x="-80%" y="-50%" width="260%" height="200%">
          <feGaussianBlur stdDeviation="12"/>
        </filter>
        <linearGradient id="dt-lamp-glass" x1=".7" y1="0" x2=".3" y2="1">
          <stop stopColor="#ffb046"/>
          <stop offset=".38" stopColor="#ffedbf"/>
          <stop offset="1" stopColor="#ffaa44"/>
        </linearGradient>
        <radialGradient id="dt-bloom">
          <stop stopColor="#ffbf62" stopOpacity=".56"/>
          <stop offset=".52" stopColor="#ff9431" stopOpacity=".18"/>
          <stop offset="1" stopColor="#ff7c1f" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="dt-cone" cx=".5" cy=".05" r=".86" gradientTransform="translate(.25 0) scale(.5 1)">
          <stop stopColor="#ffdda0" stopOpacity=".82"/>
          <stop offset=".38" stopColor="#ffaf49" stopOpacity=".46"/>
          <stop offset="1" stopColor="#ff810e" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="dt-hot">
          <stop stopColor="#fffbe3"/><stop offset=".2" stopColor="#ffd688" stopOpacity=".85"/>
          <stop offset=".58" stopColor="#ffb840" stopOpacity=".2"/><stop offset="1" stopColor="#ffad28" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <Glazing lit/>
      <g fill="url(#dt-bloom)">
        <g opacity="var(--bank1)">
          <ellipse cx="798" cy="300" rx="290" ry="185" transform="rotate(-14 798 300)"/>
          <ellipse cx="928" cy="303" rx="135" ry="154"/>
        </g>
        <g opacity="var(--bank2)">
          <ellipse cx="426" cy="441" rx="110" ry="154"/>
          <ellipse cx="627" cy="669" rx="156" ry="154"/>
        </g>
        <g opacity="var(--bank3)">
          <ellipse cx="991" cy="702" rx="107" ry="188"/>
          <ellipse cx="437" cy="692" rx="106" ry="121"/>
          <ellipse cx="1130" cy="689" rx="90" ry="119"/>
        </g>
      </g>
      <g opacity="var(--porch)">
        <ellipse cx="1131" cy="861" rx="158" ry="27" fill="url(#dt-bloom)"/>
        <ellipse cx="863" cy="877" rx="251" ry="31" fill="url(#dt-bloom)"/>
        <ellipse cx="519" cy="859" rx="222" ry="31" transform="rotate(9 519 859)" fill="url(#dt-bloom)"/>
        {lamps.map(([x,y,r])=><g key={x} transform={"translate("+x+" "+y+")"}>
          <path filter="url(#dt-soft)" d={"M-5 0 Q-15 39 -"+r+" "+r*2.65+" H"+r+" Q15 39 5 0Z"} fill="url(#dt-cone)" opacity={y<410 ? .62 : 1}/>
          <ellipse rx={r*.96} ry={r*.64} fill="url(#dt-bloom)"/>
          <ellipse rx="25" ry="16" fill="url(#dt-hot)"/>
          <ellipse rx="5.8" ry="2.4" fill="#fffee8"/>
        </g>)}
      </g>
    </svg>
  </>;
}
