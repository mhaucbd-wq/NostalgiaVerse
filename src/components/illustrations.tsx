import { cn } from "@/lib/utils";

export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 560"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-labelledby="hero-art-title hero-art-desc"
    >
      <title id="hero-art-title">A magical desk opening onto a world of memories</title>
      <desc id="hero-art-desc">
        Original illustration of a wooden school desk, a tiny pixel sun, a river,
        a spinning top, a marble and a notebook under a purple night sky.
      </desc>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24183c" />
          <stop offset="1" stopColor="#51376c" />
        </linearGradient>
        <linearGradient id="river" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#94c7d8" />
          <stop offset="1" stopColor="#5f96ad" />
        </linearGradient>
        <linearGradient id="desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bd784c" />
          <stop offset="1" stopColor="#8e4f37" />
        </linearGradient>
        <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0d0917" floodOpacity=".28" />
        </filter>
      </defs>
      <rect x="20" y="20" width="600" height="440" rx="30" fill="url(#sky)" />
      <path d="M20 345c94-42 137 16 223-14 93-32 154-1 226-30 48-20 92-8 151 16v143H20V345Z" fill="#345443" />
      <path d="M20 382c101-30 150 22 242-3 82-22 154-15 218 9 65 25 104 16 160-8v80H20v-78Z" fill="#4f7555" />
      <path d="M365 20v278c0 51 66 41 90 85 20 37 18 77 67 106H230c57-63 42-109 70-143 37-45 65-33 65-89V20h0Z" fill="url(#river)" opacity=".94" />
      <path d="M385 20v278c0 51 66 41 90 85" fill="none" stroke="#c5e7ec" strokeWidth="5" strokeLinecap="round" opacity=".5" />
      <g fill="#f8e8b0">
        <circle cx="92" cy="91" r="3" />
        <circle cx="169" cy="63" r="2" />
        <circle cx="275" cy="106" r="3" />
        <circle cx="495" cy="74" r="2" />
        <circle cx="562" cy="130" r="3" />
        <circle cx="72" cy="186" r="2" />
        <circle cx="221" cy="169" r="2" />
      </g>
      <g transform="translate(76 56)">
        <rect x="0" y="0" width="94" height="94" rx="20" fill="#f2b66d" />
        <rect x="12" y="12" width="70" height="70" rx="12" fill="#ffd98e" />
        <path d="M24 59h46M47 24v46" stroke="#9a5c3d" strokeWidth="8" strokeLinecap="square" />
        <path d="M24 24h12v12H24zM60 60h12v12H60z" fill="#ed8b4b" />
      </g>
      <g transform="translate(455 207) rotate(8)" filter="url(#soft-shadow)">
        <path d="M34 16 2 118h119L85 16H34Z" fill="#e5c795" />
        <path d="m34 16 17 102h61L85 16H34Z" fill="#f7e7bd" />
        <path d="M17 79h91" stroke="#b9a3e3" strokeWidth="4" strokeDasharray="8 7" />
        <path d="m53 53 7 13 15 2-11 10 3 15-14-7-13 7 3-15-11-10 15-2 7-13Z" fill="#ed8b4b" />
      </g>
      <g transform="translate(88 240) rotate(-10)" filter="url(#soft-shadow)">
        <rect width="146" height="110" rx="8" fill="#f5e7c6" />
        <path d="M17 0v110" stroke="#c76f4e" strokeWidth="4" />
        <path d="M33 24h87M33 41h74M33 58h85M33 75h58" stroke="#9c8eb5" strokeWidth="3" strokeLinecap="round" />
        <path d="m100 18 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2 5-10Z" fill="#ed8b4b" opacity=".85" />
      </g>
      <g transform="translate(493 314) rotate(-9)" filter="url(#soft-shadow)">
        <path d="M5 94 57 5l55 89H5Z" fill="#d69458" />
        <path d="M27 94 58 37l32 57H27Z" fill="#f2c183" />
        <path d="M58 37v57" stroke="#8b4e3a" strokeWidth="5" />
        <path d="M9 94h101" stroke="#6b3d34" strokeWidth="8" strokeLinecap="round" />
        <path d="M58 4v33" stroke="#f7e7bd" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g transform="translate(229 295)" filter="url(#soft-shadow)">
        <ellipse cx="61" cy="98" rx="61" ry="15" fill="#172d2b" opacity=".28" />
        <path d="M8 75c8-52 31-74 52-74s44 22 52 74H8Z" fill="#ed8b4b" />
        <path d="M25 66c8-32 21-46 35-46s27 14 35 46H25Z" fill="#f5ae6c" />
        <path d="M59 2v24" stroke="#f8e8b0" strokeWidth="7" strokeLinecap="round" />
        <circle cx="59" cy="70" r="12" fill="#8a4c3c" />
      </g>
      <g transform="translate(135 420)" filter="url(#soft-shadow)">
        <path d="M0 0h390l52 104H-39L0 0Z" fill="url(#desk)" />
        <path d="M-39 104h481v24H-39z" fill="#713c34" />
        <path d="M26 17h350" stroke="#d89a64" strokeWidth="6" strokeLinecap="round" opacity=".7" />
        <path d="M62 47h274" stroke="#7c4236" strokeWidth="3" strokeLinecap="round" opacity=".5" />
      </g>
      <g transform="translate(187 387) rotate(-5)">
        <circle r="30" fill="#d7edef" stroke="#f7ffff" strokeWidth="6" />
        <circle cx="-8" cy="-9" r="8" fill="#fff" opacity=".65" />
        <path d="M-14 10c7-16 20-17 30-6" fill="none" stroke="#80aec1" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g transform="translate(359 383) rotate(8)">
        <rect width="88" height="24" rx="5" fill="#f4d37a" />
        <rect x="7" y="4" width="74" height="16" rx="3" fill="#f9e7a8" />
        <path d="M15 12h45" stroke="#c49353" strokeWidth="2" strokeDasharray="4 3" />
      </g>
      <g fill="#f8e8b0">
        <path d="M580 47h4v16h-4zM570 53h24v4h-24z" />
        <path d="M312 85h3v12h-3zM308 89h11v3h-11z" />
      </g>
      <rect x="20" y="20" width="600" height="440" rx="30" fill="none" stroke="#171225" strokeWidth="5" />
      <path d="M45 44h42M45 44v42" stroke="#b9a3e3" strokeWidth="5" strokeLinecap="square" />
      <path d="M571 422h24v-24" stroke="#b9a3e3" strokeWidth="5" strokeLinecap="square" />
    </svg>
  );
}

export function PenFightIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 380"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-labelledby="pen-art-title"
    >
      <title id="pen-art-title">Two fictional pen tokens on a school desk</title>
      <defs>
        <linearGradient id="pen-desk" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#bd7b4f" />
          <stop offset="1" stopColor="#8b4c38" />
        </linearGradient>
      </defs>
      <rect width="560" height="380" rx="24" fill="#2a1c3d" />
      <path d="M0 286 78 62h478l-54 278H0v-54Z" fill="url(#pen-desk)" />
      <path d="m78 62 478 0-18 102H55L78 62Z" fill="#d8955e" opacity=".75" />
      <g transform="translate(110 77) rotate(-4)">
        <rect width="198" height="146" rx="5" fill="#f4e6c5" />
        <path d="M20 0v146" stroke="#d57559" strokeWidth="3" />
        <path d="M34 26h143M34 47h143M34 68h143M34 89h143M34 110h100" stroke="#9bb4bd" strokeWidth="2" />
        <circle cx="111" cy="73" r="31" fill="none" stroke="#b9a3e3" strokeWidth="3" strokeDasharray="5 5" />
        <path d="m111 51 6 13 14 2-10 10 2 14-12-7-13 7 3-14-10-10 14-2 6-13Z" fill="#ed8b4b" />
      </g>
      <g transform="translate(335 73) rotate(9)">
        <rect width="56" height="174" rx="23" fill="#3a2854" />
        <rect x="8" y="12" width="40" height="124" rx="17" fill="#b9a3e3" />
        <path d="M13 28h30M13 44h30M13 60h30" stroke="#8f76bd" strokeWidth="3" />
        <path d="m28 145-15 23h30l-15-23Z" fill="#ed8b4b" />
        <circle cx="28" cy="19" r="7" fill="#f4d37a" />
      </g>
      <g transform="translate(87 201) rotate(-17)">
        <rect width="48" height="160" rx="20" fill="#e5e0d1" />
        <rect x="7" y="10" width="34" height="117" rx="14" fill="#7da58a" />
        <path d="M12 28h24M12 44h24M12 60h24" stroke="#a9c9b1" strokeWidth="3" />
        <path d="m24 136-13 20h26l-13-20Z" fill="#f4d37a" />
        <circle cx="24" cy="17" r="6" fill="#f8efdb" />
      </g>
      <g transform="translate(385 250) rotate(12)">
        <rect width="114" height="26" rx="4" fill="#f4d37a" />
        <path d="M9 13h96" stroke="#c19a52" strokeWidth="2" strokeDasharray="5 4" />
      </g>
      <g transform="translate(44 49) rotate(-12)">
        <rect width="65" height="45" rx="7" fill="#f0b5a0" />
        <path d="M10 12h45M10 23h36M10 34h42" stroke="#c77b71" strokeWidth="3" />
      </g>
      <g transform="translate(402 41) rotate(8)">
        <rect width="90" height="52" rx="8" fill="#34234f" />
        <path d="M11 14h68M11 26h68M11 38h46" stroke="#b9a3e3" strokeWidth="3" />
      </g>
      <g fill="#f8e8b0">
        <path d="M494 185h5v18h-5zM487 191h19v5h-19z" />
        <path d="M34 177h4v14h-4zM29 182h14v4H29z" />
      </g>
      <path d="M320 208c38-25 68-24 93-4" fill="none" stroke="#f8efdb" strokeWidth="3" strokeDasharray="8 9" strokeLinecap="round" />
      <path d="m407 188 12 15-16 3" fill="none" stroke="#f8efdb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="1.5" y="1.5" width="557" height="377" rx="23" fill="none" stroke="#171225" strokeWidth="3" />
    </svg>
  );
}

export function RiverIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 620 420"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-labelledby="river-art-title"
    >
      <title id="river-art-title">A peaceful fictional river village at monsoon dusk</title>
      <defs>
        <linearGradient id="monsoon-sky" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#6e6a96" />
          <stop offset="1" stopColor="#e6ba8d" />
        </linearGradient>
        <linearGradient id="river-water" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#6ba5b5" />
          <stop offset="1" stopColor="#a6d1d2" />
        </linearGradient>
      </defs>
      <rect width="620" height="420" rx="24" fill="url(#monsoon-sky)" />
      <circle cx="481" cy="91" r="45" fill="#f6d79b" opacity=".85" />
      <g fill="#4c4b6b" opacity=".7">
        <ellipse cx="126" cy="84" rx="104" ry="34" />
        <ellipse cx="225" cy="62" rx="93" ry="40" />
        <ellipse cx="520" cy="156" rx="116" ry="31" />
      </g>
      <path d="M0 249c74-51 125-44 188-14 60 29 107 22 163-11 82-48 150-45 269 7v179H0V249Z" fill="#537354" />
      <path d="M0 287c82-30 140-11 199 17 69 33 136 22 205-6 64-26 120-23 216 3v119H0V287Z" fill="#3f6249" />
      <path d="M310 194c-20 64 28 90 18 139-11 53-75 58-83 107h336V282c-67-39-120-34-162-16-47 20-85 11-109-72Z" fill="url(#river-water)" />
      <path d="M330 207c-18 59 24 84 15 126" fill="none" stroke="#d0e7df" strokeWidth="5" strokeLinecap="round" opacity=".48" />
      <g transform="translate(74 191)">
        <path d="M0 70 68 12l70 58v83H0V70Z" fill="#d9b77b" />
        <path d="m-15 73 83-69 86 69H-15Z" fill="#744738" />
        <path d="M24 92h35v61H24zM99 90h23v29h-23z" fill="#573b3b" />
        <path d="M16 153h120" stroke="#b59663" strokeWidth="7" />
      </g>
      <g transform="translate(205 226)">
        <path d="M0 43 37 0l39 43v58H0V43Z" fill="#e5c78f" />
        <path d="m-9 45 46-48 48 48H-9Z" fill="#85513c" />
        <path d="M18 60h22v41H18z" fill="#5a3e36" />
      </g>
      <g transform="translate(422 261)">
        <path d="M0 18h111l-15 28H17L0 18Z" fill="#6f3e32" />
        <path d="M21 17 38 0h39l18 17H21Z" fill="#d89b5e" />
        <path d="M52 0v18" stroke="#57352f" strokeWidth="4" />
        <path d="M8 52c18 5 30 5 47 0 17 5 30 5 47 0" fill="none" stroke="#d0e7df" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g stroke="#31513b" strokeWidth="7" strokeLinecap="round">
        <path d="M47 271v-86M42 214l-24-25M48 205l22-35M49 223l28-13" />
        <path d="M563 270v-92M561 211l-25-30M563 202l22-35M564 224l23-16" />
      </g>
      <g fill="#789363">
        <ellipse cx="31" cy="181" rx="29" ry="13" transform="rotate(35 31 181)" />
        <ellipse cx="68" cy="163" rx="30" ry="13" transform="rotate(-32 68 163)" />
        <ellipse cx="548" cy="171" rx="30" ry="13" transform="rotate(35 548 171)" />
        <ellipse cx="586" cy="160" rx="29" ry="13" transform="rotate(-34 586 160)" />
      </g>
      <g transform="translate(233 294) rotate(-7)">
        <path d="M0 12h105l-17 26H18L0 12Z" fill="#7c4334" />
        <path d="M20 12 36 0h39l15 12H20Z" fill="#d6a265" />
        <path d="M14 44c19 5 34 5 51 0 16 5 28 5 40 0" fill="none" stroke="#d0e7df" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path d="M53 355c42-18 75-16 109 1M427 355c40-18 80-18 123-2" fill="none" stroke="#9fbf82" strokeWidth="7" strokeLinecap="round" />
      <path d="M0 345c52-32 95-31 143-8M479 336c51-23 94-21 141-5v99H0v-50c22-12 39-24 53-36Z" fill="#7da58a" opacity=".55" />
      <g stroke="#b8d6d8" strokeWidth="3" strokeLinecap="round" opacity=".7">
        <path d="m97 99-15 33M136 102l-15 33M184 101l-15 33M516 185l-15 33M557 179l-15 33" />
      </g>
      <rect x="1.5" y="1.5" width="617" height="417" rx="23" fill="none" stroke="#171225" strokeWidth="3" />
    </svg>
  );
}

export function CollectionIllustration({
  variant = 0,
  className,
}: {
  variant?: number;
  className?: string;
}) {
  const palettes = [
    { bg: "#e8c37f", a: "#ed8b4b", b: "#7d5a45", c: "#f8edcf" },
    { bg: "#a9c8ad", a: "#47715a", b: "#e5b866", c: "#eff1cf" },
    { bg: "#c3b1df", a: "#8b69b5", b: "#e58c63", c: "#f8e8cf" },
    { bg: "#9fc9d5", a: "#477f96", b: "#e7b96f", c: "#eaf0d8" },
  ];
  const palette = palettes[variant % palettes.length];
  return (
    <svg
      viewBox="0 0 360 220"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label="Abstract nostalgic memory-box illustration"
    >
      <rect width="360" height="220" rx="16" fill={palette.bg} />
      <path d="M0 166c62-33 110-22 159 8 54 33 114 29 201-11v57H0v-54Z" fill={palette.a} opacity=".6" />
      <g className="dot-grid" opacity=".2">
        <rect width="360" height="220" fill="transparent" />
      </g>
      <g transform="translate(65 34) rotate(-6)">
        <rect width="142" height="115" rx="10" fill={palette.c} stroke="#2b2038" strokeWidth="3" />
        <path d="M17 22h107M17 42h90M17 62h104M17 82h67" stroke={palette.b} strokeWidth="5" strokeLinecap="round" opacity=".6" />
        <path d="m104 24 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2 5-10Z" fill={palette.a} />
      </g>
      <g transform="translate(214 59) rotate(12)">
        <rect width="52" height="111" rx="20" fill="#332447" />
        <rect x="8" y="10" width="36" height="71" rx="14" fill={palette.a} />
        <path d="m26 91-13 18h26L26 91Z" fill="#f4d37a" />
        <circle cx="26" cy="18" r="6" fill="#f8edcf" />
      </g>
      <g transform="translate(235 27)">
        <circle cx="26" cy="26" r="23" fill="#e6f2ed" stroke="#fff" strokeWidth="5" />
        <path d="M13 31c6-13 17-16 27-8" fill="none" stroke={palette.a} strokeWidth="4" strokeLinecap="round" />
      </g>
      <g transform="translate(42 136) rotate(8)">
        <path d="M0 0h119l-12 25H12L0 0Z" fill="#f4d37a" />
        <path d="M12 6h95" stroke="#c0944c" strokeWidth="2" strokeDasharray="6 4" />
      </g>
      <g fill="#f8edcf">
        <path d="M304 16h4v16h-4zM298 22h16v4h-16z" />
        <path d="M34 29h3v12h-3zM30 33h11v3H30z" />
      </g>
      <rect x="1.5" y="1.5" width="357" height="217" rx="15" fill="none" stroke="#2b2038" strokeWidth="3" />
    </svg>
  );
}

export function CountryPattern({
  code,
  className,
}: {
  code: string;
  className?: string;
}) {
  const shapes: Record<string, React.ReactNode> = {
    BD: (
      <>
        <circle cx="80" cy="60" r="29" fill="#ed8b4b" />
        <path d="M0 105c36-32 65-29 98-8 39 25 72 21 122-9v62H0v-45Z" fill="#7da58a" />
        <path d="M112 99c-9 28 15 38 8 64" fill="none" stroke="#a8d1d7" strokeWidth="12" strokeLinecap="round" />
      </>
    ),
    IN: (
      <>
        <circle cx="164" cy="47" r="25" fill="#f4c66f" />
        <path d="m22 122 51-70 45 70H22Z" fill="#d68154" />
        <path d="M95 122 151 42l65 80H95Z" fill="#8c6aa6" />
        <path d="M0 132h220v18H0z" fill="#7da58a" />
      </>
    ),
    PK: (
      <>
        <path d="M22 124 80 42l45 82H22Z" fill="#7da58a" />
        <path d="m81 124 66-98 73 98H81Z" fill="#b9a3e3" />
        <path d="M154 34a22 22 0 1 0 19 33 25 25 0 1 1-19-33Z" fill="#f8edcf" />
      </>
    ),
    US: (
      <>
        <rect x="17" y="25" width="57" height="87" rx="4" fill="#4f4b78" />
        <rect x="84" y="49" width="50" height="63" rx="4" fill="#e08a56" />
        <rect x="145" y="15" width="57" height="97" rx="4" fill="#8c6aa6" />
        <path d="M28 43h36M28 58h36M28 73h36M95 66h28M95 81h28M156 34h35M156 50h35M156 66h35" stroke="#f8edcf" strokeWidth="5" />
      </>
    ),
    GB: (
      <>
        <path d="M20 125V36l46-18 46 18v89H20Z" fill="#d79368" />
        <path d="m12 40 54-26 55 26H12Z" fill="#714553" />
        <path d="M139 125V50h72v75h-72Z" fill="#728a9e" />
        <path d="M139 50h72l-36-29-36 29Z" fill="#4d415e" />
        <path d="M39 125V84h21v41M157 125V75h36v50" fill="#f1d494" />
      </>
    ),
    CN: (
      <>
        <path d="m22 120 60-61 31 34 29-55 78 82H22Z" fill="#7da58a" />
        <path d="m78 120 48-40 33 40H78Z" fill="#b9a3e3" />
        <path d="M155 26h4v48h-4zM155 26l29 11-29 11" fill="#ed8b4b" />
        <circle cx="42" cy="40" r="17" fill="#f4c66f" />
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 220 150"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
    >
      <rect width="220" height="150" fill="var(--cream)" />
      {shapes[code] ?? shapes.BD}
      <path d="M0 141h220v9H0z" fill="#2b2038" opacity=".85" />
    </svg>
  );
}