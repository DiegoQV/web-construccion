// Coordinates are image pixels in residencia-oficial.png (1536 × 1024).
// Both passes share the same glazing and downlight positions.
type Point = [number, number];
type Quad = [Point, Point, Point, Point];
type Opening = {
  corners: Quad;
  columns: number[];
  rows: number[];
  depth: number;
  bank: number;
};

const upperRows = [0,.225,.85,1];
const groundRows = [0,.25,.405,.55,.70,.86,1];
const openings: Opening[] = [
  { corners:[[383,397],[481,349],[478,496],[378,534]], columns:[0,.30,.59,.86,1], rows:upperRows, depth:6, bank:2 },
  { corners:[[631,273],[838,166],[838,362],[627,444]], columns:[0,.182,.38,.58,.786,1], rows:upperRows, depth:9, bank:1 },
  { corners:[[838,166],[988,245],[991,418],[838,362]], columns:[0,.265,.51,.74,1], rows:upperRows, depth:10, bank:1 },
  { corners:[[398,653],[479,632],[476,755],[394,766]], columns:[0,.257,.52,.79,1], rows:groundRows, depth:6, bank:3 },
  { corners:[[563,610],[698,575],[698,724],[560,743]], columns:[0,.268,.524,.778,1], rows:groundRows, depth:8, bank:2 },
  { corners:[[976,591],[1018,600],[1021,805],[979,805]], columns:[0,.48,1], rows:[0,.14,.26,.38,.5,.63,.75,.87,1], depth:5, bank:3 },
  { corners:[[1110,607],[1157,617],[1158,658],[1110,651]], columns:[0,1], rows:[0,1], depth:6, bank:3 },
];

const lamps = [
  [388,384,36],[423,366,41],[461,347,38],
  [651,250,48],[726,212,52],[787,174,45],[838,150,51],[920,193,46],
  [392,631,50],[453,613,55],[565,578,78],[671,547,72],
  [809,508,99],[906,534,104],[1007,561,84],[1151,592,74],
];

function interpolate(a: Point,b: Point,t:number):Point {
  return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t];
}

// Project each pane separately so the illumination stops at the wooden rails.
function Glazing({lit = false}: {lit?: boolean}) {
  return openings.map(({corners:[a,b,c,d],columns,rows,depth,bank},index) => {
    const project = (u:number,v:number) => interpolate(interpolate(a,b,u),interpolate(d,c,u),v)
      .map(n=>n.toFixed(1)).join(",");
    const wide = Math.hypot(a[0]-b[0],a[1]-b[1]);
    const high = d[1]-a[1];
    return <g key={index} opacity={lit ? "var(--bank"+bank+")" : 1}>
      {!lit && <polygon points={[a,b,c,d].join(" ")} fill={index===2||index>4?"#b5a791":"#d7c8b2"} stroke="#736958" strokeWidth="2"/>}
      {columns.slice(1).map((end,x) => rows.slice(1).map((bottom,y) => {
        const dx = depth/wide*(lit ? .64 : .46);
        const dy = (rows.length>4 ? (y===0?3:1.7) : depth*.44)/high;
        const u = columns[x]+dx, v = rows[y]+dy;
        const points = [project(u,v),project(end-dx,v),project(end-dx,bottom-dy),project(u,bottom-dy)];
        return lit ? <polygon key={x+"-"+y} points={points.join(" ")} fill="url(#dt-lamp-glass)"
          opacity={.56 + ((x*7+index*13+y*3)%5)*.093}/> :
          <g key={x+"-"+y}>
            <polygon points={points.join(" ")} fill={index===2||index===5?"url(#dt-glass-side)":"url(#dt-glass)"} stroke="#716a60" strokeWidth="1.8"/>
            <polyline points={points.slice(0,3).join(" ")} fill="none" stroke="#514c45" strokeOpacity=".65" strokeWidth="2.4"/>
            <polyline points={[points[0],points[3],points[2]].join(" ")} fill="none" stroke="#fdf9ef" strokeWidth="1.3"/>
          </g>;
      }))}
    </g>;
  });
}

const outline = "M247 817L310 814L311 799L314 799L320 644L319 643L330 377L348 367L349 336L406 302L407 279L400 277L401 271L497 207L522 216L598 169L626 180L836 51L991 142L989 62Q994 58 999 62L1002 149L1020 163L1046 152L1054 157V168L1066 164L1074 169V176L1190 130L1288 198L1270 203L1237 229L1240 326L1243 328L1268 821L1274 822L1275 841L1366 845L1258 865L711 926L246 833Z M420 294L421 273L489 230L489 240L485 243V257Z M1235 217L1261 209L1236 233Z";

export function FacadeOutline() {
  return <svg width="0" height="0" aria-hidden="true" style={{position:"absolute"}}>
    <defs><clipPath id="dt-house" clipPathUnits="objectBoundingBox">
      <path transform="scale(0.0006510416667 0.0009765625)" d={outline} clipRule="evenodd"/>
    </clipPath></defs>
  </svg>;
}

export function Model() {
  return <svg viewBox="0 0 1536 1024" aria-hidden="true" fill="none" strokeLinejoin="round">
    <defs>
      <linearGradient id="dt-plaster" x2=".2" y2="1">
        <stop stopColor="#fffef9"/><stop offset=".72" stopColor="#f7f4eb"/><stop offset="1" stopColor="#e6e0d6"/>
      </linearGradient>
      <linearGradient id="dt-side" x2=".85" y2=".35">
        <stop stopColor="#c6c0b4"/><stop offset=".54" stopColor="#ded8ce"/><stop offset="1" stopColor="#bcb6ac"/>
      </linearGradient>
      <linearGradient id="dt-under" x2=".15" y2=".9">
        <stop stopColor="#8c8478"/><stop offset=".5" stopColor="#b1aa9e"/><stop offset="1" stopColor="#8f8577"/>
      </linearGradient>
      <linearGradient id="dt-depth">
        <stop stopColor="#b5aa9a"/><stop offset=".65" stopColor="#958a7c"/><stop offset="1" stopColor="#70685e"/>
      </linearGradient>
      <linearGradient id="dt-glass" x1="0" y1="0" x2=".65" y2="1">
        <stop stopColor="#726e66"/><stop offset=".36" stopColor="#a5a39a"/><stop offset=".7" stopColor="#c4c4ba"/><stop offset="1" stopColor="#aaa9a0"/>
      </linearGradient>
      <linearGradient id="dt-glass-side" x2=".25" y2="1">
        <stop stopColor="#554f47"/><stop offset="1" stopColor="#938e84"/>
      </linearGradient>
      <linearGradient id="dt-overhang" x2=".08" y2="1">
        <stop stopColor="#302817" stopOpacity=".68"/><stop offset=".76" stopColor="#564733" stopOpacity=".09"/><stop offset="1" stopColor="#655743" stopOpacity="0"/>
      </linearGradient>
      <pattern id="dt-slats" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="skewY(18)">
        <rect width="9" height="9" fill="#686155"/><path d="M0 2H9" stroke="#d1c5b2" strokeWidth="4"/>
      </pattern>
    </defs>
    <g stroke="#8e8573" strokeWidth="1.25" strokeOpacity=".44">
      {/* Pavement, reveals and base course */}
      <path d="M247 817L730 778L1366 845L711 895Z" fill="#eee9df"/>
      <path d="M247 817L711 895V926L246 833Z" fill="url(#dt-plaster)"/>
      <path d="M711 895L1366 845L1258 865L711 926Z" fill="url(#dt-side)"/>
      <path d="M321 627L784 474V877L310 814Z" fill="url(#dt-plaster)"/>
      <path d="M784 474L1257 576L1269 839L784 877Z" fill="url(#dt-side)"/>
      <path d="M1183 588L1245 598L1254 842L1188 846Z" fill="url(#dt-depth)"/>
      <path d="M1190 619L1208 623L1216 822H1198Z" fill="url(#dt-slats)"/>
      <path d="M1223 596L1234 598L1246 839H1235Z" fill="#d4cdc1"/>
      <path d="M1110 592L1170 605L1178 853L1117 855Z" fill="#776d5f"/>
      <path d="M1111 651L1156 658L1164 850L1117 851Z" fill="#c5b8a6"/>
      <path d="M1120 667L1148 670L1151 748L1123 746Z M1123 756L1152 758L1155 833H1126Z" stroke="#948471"/>
      <path d="M1147 754L1148 774" stroke="#605849" strokeWidth="3"/>
      <path d="M1169 590L1190 600L1200 845H1178Z" fill="#ccc6b9"/>
      <path d="M1016 574L1044 573L1050 829H1021Z" fill="url(#dt-depth)"/>
      <path d="M337 649L353 646L351 681L337 685Z M1022 601L1035 598V641L1023 644Z" fill="#898175"/>
      <path d="M392 650L479 629L475 754L386 769Z M554 609L698 572V723L551 746Z" fill="url(#dt-depth)"/>
      <path d="M311 799L784 831V879L310 814Z" fill="#d8d1c5"/>
      <path d="M784 831L1121 829V862L784 879Z M1181 820L1274 821L1275 841L1182 845Z" fill="#aba599"/>
      <path d="M321 754L784 769L975 779M784 700L975 721M784 611L975 647" opacity=".45"/>
      {/* Set-back upper roof, vent and parapet */}
      <path d="M406 309L409 273L421 267L419 303ZM489 251L490 216L498 214L497 244ZM400 277L401 271L497 207L522 216L513 224L497 218L408 280Z" fill="#f5f1e9"/>
      <path d="M408 280L497 218V225L421 274ZM420 274V295L413 300L414 276Z" fill="#9c9385"/>
      <path d="M992 167L989 62Q994 58 999 62L1003 166Z" fill="url(#dt-side)"/>
      <path d="M1072 178L1190 130L1288 198L1221 221Z" fill="#a59d90"/>
      <path d="M1073 178L1190 130L1193 136L1075 185ZM1142 192L1185 154L1189 158L1142 198Z" fill="#fffcf4"/>
      <path d="M1115 240L1113 177L1144 165L1147 260Z" fill="#ece6d9"/>
      <path d="M1144 165L1233 211L1241 349L1147 283Z" fill="#aba295"/>
      <path d="M1159 193L1185 206L1188 276L1161 262Z" fill="url(#dt-slats)"/>
      <path d="M1205 201L1218 207L1224 324L1212 315Z" fill="#dbd6c8"/>
      <path d="M1189 135L1269 206L1233 237" stroke="#8a8274" strokeWidth="4"/>
      <path d="M1020 164L1046 152L1054 158V175L1066 164L1074 169V180L1089 175L1096 182L1097 221L1110 216L1241 326L1257 608L1070 567Z" fill="url(#dt-side)"/>
      <path d="M1046 152L1048 216L1023 191L1020 164ZM1066 164L1070 225L1057 220L1054 168ZM1088 175L1090 232L1076 225L1074 180Z" fill="#eee9df"/>
      {/* Upper volumes and openings */}
      <path d="M349 336L486 257V240L598 169L626 180L836 51L839 483L319 643L330 377L348 367Z" fill="url(#dt-plaster)"/>
      <path d="M598 169L626 180L626 226L598 238Z" fill="url(#dt-side)"/>
      <path d="M836 51L1095 201L1096 221L1110 216L1219 280L1234 601L840 484Z" fill="url(#dt-side)"/>
      <path d="M339 397L483 319L478 496L329 541Z" fill="#8b8377"/>
      <path d="M339 397L373 403L366 594L329 610Z" fill="url(#dt-depth)"/>
      <path d="M373 403L482 351L483 319L339 397Z" fill="url(#dt-under)"/>
      <path d="M329 610L331 548L477 496L476 564Z" fill="url(#dt-plaster)"/>
      <path d="M373 537L383 398L372 404L367 542Z" fill="#c5bdad"/>
      <path d="M597 261L839 132L839 166L631 273L626 513L592 522Z" fill="url(#dt-depth)"/>
      <path d="M839 132L1048 246L1055 511L993 491L988 245L839 166Z" fill="#a39a8c"/>
      <path d="M1048 246L1023 257L1029 504L1055 511Z" fill="url(#dt-side)"/>
      <path d="M597 261L837 132L1048 246L1023 257L988 245L838 166L631 273Z" fill="url(#dt-under)"/>
      <path d="M625 444L838 362L840 441L625 513Z" fill="url(#dt-plaster)"/>
      <path d="M838 362L992 418V491L840 441Z" fill="url(#dt-side)"/>
      <path d="M1048 246L1110 282L1119 532L1055 511Z" fill="url(#dt-depth)"/>
      {[0,1,2].map(i=><path key={i} transform={"translate("+20*i+" "+7*i+")"} d="M1048 246L1057 252L1066 515L1055 511Z" fill="#d9d3c7"/>)}
      <path d="M330 400L484 318M349 368L598 231L837 91L1107 247M482 383L596 328M480 434L594 385M478 509L593 467M319 643L840 484L1234 601M329 611L476 564L475 596M592 557L593 521L840 441L1119 532L1120 565M1107 247L1219 310M1110 314L1224 375M1113 410L1227 460M1116 482L1230 523" opacity=".85"/>
      <path d="M319 643L840 484L1234 601L1169 609L1044 578L1016 583L784 525L359 649Z" fill="url(#dt-under)"/>
    </g>
    <Glazing/>
    <path d="M359 649L784 525L784 612L359 692Z M784 525L1170 609L1174 684L784 610Z" fill="url(#dt-overhang)"/>
    <path d="M631 273L838 166L988 245L1023 257L1025 318L838 220L630 323Z M373 403L482 351V386L373 434Z" fill="url(#dt-overhang)"/>
    <path d="M836 52L837 132M838 362L840 483M784 526V878M597 231L592 556M339 396L329 611M711 895L1364 845M247 817L711 895" stroke="#fffef8" strokeWidth="2" opacity=".76"/>
    {lamps.map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="4.5" ry="1.9" fill="#655f55" stroke="#ddd6c8"/>)}
  </svg>;
}

export { Glazing, lamps };
