import type { CSSProperties } from "react";
import type { SceneName } from "@/content/site";

/*
 * Drawn stand-ins for footage. Every scene reads --t (0 to 1) from an ancestor,
 * so scrubbing or playing only has to change that one custom property.
 * The subject stays near x=800, which survives the crop to 9:16.
 */
const move = (x: number, y = 0): CSSProperties => ({
  transform: `translate(calc(var(--t, .45) * ${x}px), calc(var(--t, .45) * ${y}px))`,
});

const C = {
  mango: "#f5b13d",
  rose: "#f2778f",
  lavender: "#a996f2",
  caribbean: "#3ec6a6",
  paper: "#e6eee8",
};

function Coffee() {
  return (
    <>
      <rect width="1600" height="900" fill="#3b1d0b" />
      <circle cx="800" cy="400" r="330" fill="#7a3c10" style={move(60, -30)} />
      <circle cx="800" cy="400" r="235" fill="#c46a17" style={move(90, -45)} />
      <rect y="690" width="1600" height="210" fill="#1d0d05" />
      <g style={move(0, -34)} fill="none" stroke={C.paper} strokeWidth="16" strokeLinecap="round">
        <path d="M740 330c-40-45 40-75 0-125" opacity=".85" />
        <path d="M805 315c-45-55 45-95 0-155" />
        <path d="M870 330c-40-45 40-75 0-125" opacity=".85" />
      </g>
      <g style={move(-26)}>
        <ellipse cx="800" cy="716" rx="250" ry="34" fill="#b9512a" />
        <ellipse cx="800" cy="706" rx="250" ry="30" fill={C.mango} />
        <path d="M945 450c105-20 120 145-20 150" fill="none" stroke={C.paper} strokeWidth="30" />
        <path d="M640 400h320c0 180-40 290-110 300H750c-70-10-110-120-110-300Z" fill={C.paper} />
        <path d="M880 400h80c0 180-40 290-110 300h-45c55-40 75-150 75-300Z" fill="#b7c4bb" />
        <ellipse cx="800" cy="400" rx="160" ry="30" fill="#b7c4bb" />
        <ellipse cx="800" cy="404" rx="140" ry="22" fill="#4a210a" />
      </g>
    </>
  );
}

function Court() {
  const ball: CSSProperties = {
    transform:
      "translate(calc(var(--t, .45) * 190px), calc(var(--t, .45) * -1330px + var(--t, .45) * var(--t, .45) * 960px))",
  };
  return (
    <>
      <rect width="1600" height="900" fill="#3a0f24" />
      <path d="M800-80 330 900h940Z" fill="#6b1c3c" style={move(-40)} />
      <path d="M800-80 560 900h480Z" fill="#a33056" style={move(-70)} />
      <rect y="800" width="1600" height="100" fill="#1f0713" />
      <rect x="660" y="180" width="290" height="200" rx="6" fill={C.paper} />
      <rect x="750" y="255" width="110" height="90" fill="none" stroke="#a33056" strokeWidth="12" />
      <rect x="790" y="380" width="30" height="430" fill="#1f0713" />
      <path d="m745 372 25 115h70l25-115m-90 0 45 115m15-115-45 115" fill="none" stroke={C.paper} strokeWidth="7" />
      <g style={ball}>
        <circle cx="615" cy="730" r="54" fill={C.mango} />
        <path d="M561 730h108M615 676v108M577 692c30 24 30 52 0 76M653 692c-30 24-30 52 0 76" fill="none" stroke="#3a0f24" strokeWidth="6" />
      </g>
      <path d="M735 370h140" stroke={C.rose} strokeWidth="16" strokeLinecap="round" />
    </>
  );
}

function Road() {
  return (
    <>
      <rect width="1600" height="900" fill="#1d1645" />
      <circle cx="800" cy="350" r="150" fill={C.rose} style={move(0, 90)} />
      <path d="m-100 560 300-260 190 150 210-240 240 250 160-130 230 180 220-220 300 270v340H-100Z" fill="#43358c" style={move(-50)} />
      <path d="m-160 640 280-170 260 120 240-90 260 110 270-140 260 130 340-110v310H-160Z" fill="#6c5ac4" style={move(-110)} />
      <rect y="620" width="1600" height="280" fill="#120d2e" />
      <path d="M770 620h60l310 280H460Z" fill="#2c2360" />
      <g fill={C.paper}>
        <path d="M797 640h6l2 22h-10Z" />
        <path d="M794 688h12l5 40h-22Z" />
        <path d="M786 768h28l12 90h-52Z" />
      </g>
      <g style={move(-34, 60)}>
        <rect x="826" y="600" width="86" height="58" rx="10" fill={C.lavender} />
        <rect x="838" y="610" width="62" height="22" rx="4" fill="#120d2e" />
        <circle cx="842" cy="647" r="6" fill={C.mango} />
        <circle cx="896" cy="647" r="6" fill={C.mango} />
        <path d="M834 658h14v12h-14Zm56 0h14v12h-14Z" fill="#0a071c" />
      </g>
    </>
  );
}

function Wedding() {
  const bulbs = Array.from({ length: 17 }, (_, i) => {
    const x = i * 100;
    const phase = (x % 800) / 800;
    return { x, y: 120 + Math.round(4 * 130 * phase * (1 - phase)) };
  });
  return (
    <>
      <rect width="1600" height="900" fill="#06303a" />
      <circle cx="800" cy="520" r="370" fill="#0c5058" style={move(0, -40)} />
      <circle cx="800" cy="520" r="260" fill="#17777a" style={move(0, -60)} />
      <g style={move(-50)}>
        <path d="M-10 120Q400 380 800 120T1610 120" fill="none" stroke="#02181d" strokeWidth="5" />
        {bulbs.map((b) => (
          <circle key={b.x} cx={b.x} cy={b.y + 14} r="15" fill={C.mango} />
        ))}
      </g>
      <rect y="770" width="1600" height="130" fill="#02181d" />
      <g style={move(22)}>
        <circle cx="850" cy="395" r="38" fill="#02181d" />
        <path d="M806 455c10-18 78-18 92 4l16 160-14 170h-32l-12-140-12 140h-34l-4-170Z" fill="#02181d" />
      </g>
      <g style={move(34)}>
        <path d="M742 392c-60 40-80 190-150 378 20 14 60 18 90 18l50-320Z" fill="#b9d8cf" />
        <circle cx="752" cy="418" r="34" fill="#e2a27c" />
        <path d="M716 420c-2-44 60-56 72-18-26 4-38 6-46 50-14-4-24-14-26-32Z" fill="#02181d" />
        <path d="M728 462h50l8 92c50 70 70 150 78 234H640c10-90 40-170 82-234Z" fill={C.paper} />
        <path d="m772 478 60 46" stroke="#e2a27c" strokeWidth="16" strokeLinecap="round" />
      </g>
    </>
  );
}

function Scooter() {
  const towers = [
    [-80, 300, 190], [130, 200, 150], [300, 360, 200], [520, 240, 140], [680, 330, 210],
    [910, 180, 160], [1090, 320, 190], [1300, 230, 150], [1470, 340, 220], [1710, 210, 170],
  ];
  return (
    <>
      <rect width="1600" height="900" fill="#41200c" />
      <circle cx="960" cy="260" r="120" fill={C.mango} style={move(-30)} />
      <g fill="#8a4513" style={move(-120)}>
        {towers.map(([x, y, w]) => (
          <rect key={x} x={x} y={y} width={w} height={760 - y} />
        ))}
      </g>
      <g fill="#c26a1a" style={move(-300)}>
        {towers.map(([x, y, w]) => (
          <path key={x} d={`M${x + 90} ${y + 230}h${w}v${530 - y}h-${w}Z`} />
        ))}
      </g>
      <rect y="742" width="1600" height="158" fill="#1c0d04" />
      <path d="M-100 830h2200" stroke={C.mango} strokeWidth="10" strokeDasharray="110 90" style={move(-600)} />
      <g style={move(40)}>
        <rect x="596" y="470" width="130" height="120" rx="10" fill={C.caribbean} />
        <path d="M596 510h130" stroke="#0b4a3f" strokeWidth="8" />
        <path d="M600 610h180l30 70h80l-30-190h34l46 220" fill="none" stroke={C.paper} strokeWidth="30" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M590 640c0-30 40-46 100-46h90l24 90H620Z" fill={C.paper} />
        <path d="M736 436c36-10 64 10 66 44l4 86 46 14 12 96h-34l-18-66-88-10Z" fill="#1c0d04" />
        <path d="m776 470 84 34" stroke="#1c0d04" strokeWidth="24" strokeLinecap="round" />
        <circle cx="782" cy="394" r="42" fill={C.rose} />
        <path d="M786 384h40v24h-40Z" fill="#1c0d04" />
        {[646, 936].map((x) => (
          <g key={x}>
            <circle cx={x} cy="720" r="50" fill="#0d0602" />
            <circle cx={x} cy="720" r="20" fill={C.paper} />
          </g>
        ))}
      </g>
    </>
  );
}

function Felucca() {
  return (
    <>
      <rect width="1600" height="900" fill="#0a3d4a" />
      <circle cx="690" cy="430" r="190" fill={C.mango} style={move(0, 60)} />
      <path d="M-100 520c200-70 380-30 560-60s330 10 520-10 420-60 760 40v130H-100Z" fill="#0c5a5c" style={move(-60)} />
      <g fill="#06272f" style={move(-90)}>
        {[180, 330, 1290, 1440].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i % 2 ? 30 : 0})`}>
            <path d="M-7 580 0 380h8l10 200Z" />
            <path d="M4 384c-60-50-100-20-120 30 50-26 80-26 120-30Zm0 0c60-50 100-20 120 30-50-26-80-26-120-30Zm0 0c-20-70-70-70-100-50 50 8 70 20 100 50Zm0 0c20-70 70-70 100-50-50 8-70 20-100 50Z" />
          </g>
        ))}
      </g>
      <rect y="585" width="1600" height="315" fill="#07485a" />
      <g stroke={C.mango} strokeWidth="9" strokeLinecap="round" style={move(26)}>
        <path d="M560 640h250M620 680h150M590 830h210M650 868h90" />
      </g>
      <g style={move(-110)}>
        <path d="M846 690V300" stroke="#041a20" strokeWidth="12" />
        <path d="M1010 90C980 330 890 520 690 640c70-190 170-400 320-550Z" fill={C.paper} />
        <path d="M1010 90C980 330 890 520 690 640c130-130 240-320 320-550Z" fill="#a9c4bd" />
        <path d="M640 668c120 26 300 26 420-10-20 70-60 96-110 96H730c-50 0-80-40-90-86Z" fill="#041a20" />
        <path d="M646 690c120 24 290 24 404-6" fill="none" stroke={C.rose} strokeWidth="10" />
        <circle cx="968" cy="592" r="20" fill="#041a20" />
        <path d="M944 676c-4-50 6-66 24-66s30 20 30 62Z" fill={C.caribbean} />
      </g>
      <g stroke="#3ec6a6" strokeWidth="6" strokeLinecap="round" opacity=".7" style={move(-60)}>
        <path d="M220 700h180M1150 730h220M300 810h120M1080 820h160M480 770h130" />
      </g>
    </>
  );
}

const scenes: Record<SceneName, () => React.JSX.Element> = {
  coffee: Coffee,
  court: Court,
  road: Road,
  wedding: Wedding,
  scooter: Scooter,
  felucca: Felucca,
};

export function Scene({ name }: { name: SceneName }) {
  const Drawing = scenes[name];
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
      aria-hidden="true"
    >
      <Drawing />
    </svg>
  );
}
