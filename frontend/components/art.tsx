// Illustrations are drawn in code (SVG), so they are sharp at any size and weigh almost nothing.
// Replace the project thumbnails with real screenshots whenever you have them (see lib/site.ts).

const INK = "#15171C";
const PAPER = "#F5F3EE";
const BLUE = "#2347F5";

function Shadow({ id }: { id: string }) {
  return (
    <filter id={id} x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor={INK} floodOpacity=".2" />
    </filter>
  );
}

function Mark({ x, y, s, t = PAPER, d = INK }: { x: number; y: number; s: number; t?: string; d?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M20 24H180V60H20Z M62 60H98V180H62Z" fill={t} />
      <path d="M110 72H118C150 72 176 96 176 126C176 156 150 180 118 180H110Z" fill={d} />
    </g>
  );
}

/** Hero illustration: a browser, a phone and a Google-style search bar. Layers carry data-depth for mouse parallax. */
export function HeroArt() {
  return (
    <svg viewBox="0 0 560 520" className="h-auto w-full overflow-visible" role="img" aria-label="Illustration of a website and a mobile app">
      <defs>
        <Shadow id="hs" />
      </defs>
      <circle cx="290" cy="270" r="215" fill={BLUE} opacity=".08" />
      <circle cx="290" cy="270" r="150" fill="none" stroke={BLUE} strokeOpacity=".25" strokeDasharray="4 8" />

      <g data-depth="8">
        <g filter="url(#hs)">
          <rect x="10" y="70" width="400" height="290" rx="22" fill={INK} />
          <circle cx="38" cy="98" r="5" fill="#4A4E58" />
          <circle cx="56" cy="98" r="5" fill="#4A4E58" />
          <circle cx="74" cy="98" r="5" fill="#4A4E58" />
          <rect x="100" y="88" width="210" height="20" rx="10" fill="#262A33" />
        </g>
        <rect x="36" y="140" width="190" height="16" rx="8" fill={PAPER} />
        <rect x="36" y="166" width="140" height="16" rx="8" fill={PAPER} opacity=".55" />
        <rect x="36" y="200" width="110" height="34" rx="17" fill={BLUE} />
        <rect x="248" y="136" width="136" height="150" rx="16" fill={BLUE} />
        <Mark x={282} y={160} s={0.55} />
        <rect x="36" y="304" width="104" height="40" rx="10" fill="#222630" />
        <rect x="150" y="304" width="104" height="40" rx="10" fill="#222630" />
        <rect x="264" y="304" width="120" height="40" rx="10" fill="#222630" />
      </g>

      <g data-depth="20">
        <g filter="url(#hs)">
          <rect x="344" y="150" width="176" height="336" rx="32" fill={PAPER} stroke={INK} strokeWidth="6" />
        </g>
        <rect x="406" y="162" width="52" height="8" rx="4" fill={INK} />
        <circle cx="384" cy="214" r="18" fill={BLUE} />
        <rect x="412" y="202" width="80" height="10" rx="5" fill={INK} />
        <rect x="412" y="220" width="52" height="8" rx="4" fill={INK} opacity=".35" />
        <rect x="364" y="254" width="136" height="96" rx="14" fill="#fff" />
        <rect x="378" y="300" width="14" height="36" rx="3" fill={BLUE} opacity=".35" />
        <rect x="400" y="282" width="14" height="54" rx="3" fill={BLUE} opacity=".6" />
        <rect x="422" y="268" width="14" height="68" rx="3" fill={BLUE} />
        <rect x="444" y="290" width="14" height="46" rx="3" fill={BLUE} opacity=".5" />
        <rect x="364" y="366" width="136" height="12" rx="6" fill={INK} opacity=".15" />
        <rect x="364" y="388" width="96" height="12" rx="6" fill={INK} opacity=".15" />
        <rect x="364" y="428" width="136" height="38" rx="19" fill={INK} />
      </g>

      <g data-depth="34">
        <g filter="url(#hs)">
          <rect x="120" y="402" width="210" height="52" rx="26" fill="#fff" />
        </g>
        <circle cx="152" cy="428" r="9" fill="none" stroke={INK} strokeWidth="3" />
        <path d="M159 435l8 8" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <rect x="180" y="420" width="104" height="9" rx="4.5" fill={INK} opacity=".25" />
        <rect x="180" y="434" width="64" height="7" rx="3.5" fill={INK} opacity=".12" />
        <circle cx="60" cy="430" r="44" fill={BLUE} />
        <text x="60" y="440" textAnchor="middle" fontSize="28" fontWeight="700" fill="#fff" fontFamily="inherit">
          {"</>"}
        </text>
      </g>
    </svg>
  );
}

/** Service illustrations: self-contained light devices that sit well on white, dark or blue cards. */
export function ServiceArt({ kind }: { kind: "web" | "app" | "software" }) {
  return (
    <svg viewBox="0 0 400 300" className="h-auto w-full overflow-visible" role="img" aria-label={`${kind} illustration`}>
      <defs>
        <Shadow id={`s-${kind}`} />
      </defs>
      {kind === "web" && (
        <g filter={`url(#s-${kind})`}>
          <rect x="30" y="30" width="340" height="230" rx="18" fill={PAPER} />
          <rect x="30" y="30" width="340" height="34" rx="18" fill="#E7E4DC" />
          <circle cx="52" cy="47" r="4.5" fill="#B8B5AC" />
          <circle cx="68" cy="47" r="4.5" fill="#B8B5AC" />
          <circle cx="84" cy="47" r="4.5" fill="#B8B5AC" />
          <rect x="52" y="86" width="150" height="14" rx="7" fill={INK} />
          <rect x="52" y="108" width="110" height="14" rx="7" fill={INK} opacity=".4" />
          <rect x="52" y="140" width="84" height="30" rx="15" fill={BLUE} />
          <rect x="226" y="82" width="122" height="96" rx="14" fill={INK} />
          <Mark x={256} y={96} s={0.46} />
          <rect x="52" y="196" width="88" height="46" rx="10" fill="#fff" />
          <rect x="152" y="196" width="88" height="46" rx="10" fill="#fff" />
          <rect x="252" y="196" width="96" height="46" rx="10" fill="#fff" />
        </g>
      )}
      {kind === "app" && (
        <>
          <g filter={`url(#s-${kind})`}>
            <rect x="62" y="24" width="140" height="258" rx="26" fill={PAPER} stroke={INK} strokeWidth="5" />
          </g>
          <rect x="108" y="34" width="48" height="7" rx="3.5" fill={INK} />
          <rect x="82" y="64" width="100" height="70" rx="12" fill={BLUE} />
          <rect x="82" y="148" width="100" height="10" rx="5" fill={INK} opacity=".2" />
          <rect x="82" y="168" width="70" height="10" rx="5" fill={INK} opacity=".2" />
          <rect x="82" y="200" width="100" height="32" rx="16" fill={INK} />
          <g filter={`url(#s-${kind})`}>
            <rect x="214" y="52" width="140" height="240" rx="26" fill={INK} />
          </g>
          <rect x="260" y="62" width="48" height="7" rx="3.5" fill="#3A3F4A" />
          <circle cx="284" cy="116" r="30" fill={BLUE} />
          <path d="M270 117l10 10 18-22" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="234" y="166" width="100" height="10" rx="5" fill={PAPER} opacity=".8" />
          <rect x="248" y="186" width="72" height="8" rx="4" fill={PAPER} opacity=".35" />
          <rect x="234" y="232" width="100" height="32" rx="16" fill={PAPER} />
        </>
      )}
      {kind === "software" && (
        <g filter={`url(#s-${kind})`}>
          <rect x="24" y="30" width="352" height="238" rx="18" fill={PAPER} />
          <rect x="24" y="30" width="74" height="238" rx="18" fill={INK} />
          <rect x="42" y="56" width="38" height="8" rx="4" fill={BLUE} />
          <rect x="42" y="82" width="38" height="8" rx="4" fill="#3A3F4A" />
          <rect x="42" y="108" width="38" height="8" rx="4" fill="#3A3F4A" />
          <rect x="42" y="134" width="38" height="8" rx="4" fill="#3A3F4A" />
          <rect x="116" y="52" width="76" height="44" rx="10" fill="#fff" />
          <rect x="204" y="52" width="76" height="44" rx="10" fill="#fff" />
          <rect x="292" y="52" width="68" height="44" rx="10" fill={BLUE} />
          <rect x="126" y="64" width="30" height="7" rx="3.5" fill={INK} opacity=".3" />
          <rect x="214" y="64" width="30" height="7" rx="3.5" fill={INK} opacity=".3" />
          <rect x="302" y="64" width="30" height="7" rx="3.5" fill="#fff" opacity=".7" />
          <rect x="116" y="110" width="244" height="78" rx="12" fill="#fff" />
          <path d="M130 172C156 164 170 138 196 144S240 168 266 144S322 124 346 130" fill="none" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
          <rect x="116" y="200" width="244" height="12" rx="6" fill={INK} opacity=".1" />
          <rect x="116" y="220" width="244" height="12" rx="6" fill={INK} opacity=".1" />
          <rect x="116" y="240" width="160" height="12" rx="6" fill={INK} opacity=".1" />
        </g>
      )}
    </svg>
  );
}

type Variant = "clinic" | "events" | "shop" | "industrial" | "crm" | "bot";

/** Project thumbnails: stylised browser previews. Swap for real screenshots when available. */
export function Thumb({ variant, tone }: { variant: Variant; tone: "paper" | "ink" | "blue" }) {
  const bg = tone === "paper" ? "#E9E6DE" : tone === "ink" ? INK : BLUE;
  const id = `t-${variant}`;
  return (
    <svg viewBox="0 0 480 320" className="h-full w-full" role="img" aria-label={`${variant} project preview`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <Shadow id={id} />
      </defs>
      <rect width="480" height="320" fill={bg} />
      <g filter={`url(#${id})`}>
        <rect x="50" y="46" width="380" height="250" rx="16" fill="#fff" />
        <rect x="50" y="46" width="380" height="28" rx="16" fill="#F0EEE8" />
        <circle cx="68" cy="60" r="3.5" fill="#C9C6BD" />
        <circle cx="82" cy="60" r="3.5" fill="#C9C6BD" />
        <circle cx="96" cy="60" r="3.5" fill="#C9C6BD" />
      </g>
      {variant === "clinic" && (
        <>
          <rect x="72" y="100" width="150" height="14" rx="7" fill={INK} />
          <rect x="72" y="122" width="110" height="14" rx="7" fill={INK} opacity=".35" />
          <rect x="72" y="152" width="80" height="28" rx="14" fill={BLUE} />
          <circle cx="344" cy="140" r="52" fill="#E9E6DE" />
          <circle cx="344" cy="140" r="30" fill={BLUE} opacity=".25" />
          {[72, 168, 264].map((x) => (
            <rect key={x} x={x} y="214" width="84" height="56" rx="10" fill="#F5F3EE" />
          ))}
          <rect x="360" y="214" width="52" height="56" rx="10" fill="#F5F3EE" />
        </>
      )}
      {variant === "events" && (
        <>
          <rect x="72" y="92" width="336" height="100" rx="12" fill={INK} />
          <rect x="92" y="116" width="150" height="14" rx="7" fill={PAPER} />
          <rect x="92" y="138" width="100" height="10" rx="5" fill={PAPER} opacity=".5" />
          <rect x="92" y="160" width="64" height="20" rx="10" fill={BLUE} />
          <circle cx="352" cy="142" r="34" fill={BLUE} opacity=".9" />
          {[72, 192, 312].map((x) => (
            <rect key={x} x={x} y="208" width="96" height="62" rx="10" fill="#F5F3EE" />
          ))}
        </>
      )}
      {variant === "shop" && (
        <>
          <rect x="72" y="92" width="64" height="12" rx="6" fill={INK} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={72 + i * 88} y="120" width="76" height="92" rx="10" fill="#F5F3EE" />
              <rect x={82 + i * 88} y="130" width="56" height="52" rx="8" fill={i === 1 ? BLUE : "#DDD9CF"} />
              <rect x={82 + i * 88} y="192" width="44" height="8" rx="4" fill={INK} opacity=".5" />
            </g>
          ))}
          <rect x="72" y="232" width="336" height="38" rx="10" fill="#F5F3EE" />
          <rect x="332" y="241" width="64" height="20" rx="10" fill={INK} />
        </>
      )}
      {variant === "industrial" && (
        <>
          <rect x="50" y="74" width="380" height="110" fill={INK} />
          <rect x="72" y="100" width="170" height="16" rx="8" fill={PAPER} />
          <rect x="72" y="124" width="120" height="10" rx="5" fill={PAPER} opacity=".5" />
          <rect x="72" y="146" width="76" height="22" rx="11" fill={BLUE} />
          <path d="M300 170l40-60 30 40 30-26 30 46z" fill={BLUE} opacity=".85" />
          {[72, 172, 272, 372].map((x) => (
            <rect key={x} x={x} y="204" width="52" height="66" rx="8" fill="#F5F3EE" />
          ))}
        </>
      )}
      {variant === "crm" && (
        <>
          <rect x="50" y="74" width="62" height="222" fill="#F5F3EE" />
          <rect x="64" y="94" width="34" height="8" rx="4" fill={BLUE} />
          <rect x="64" y="116" width="34" height="8" rx="4" fill={INK} opacity=".25" />
          <rect x="64" y="138" width="34" height="8" rx="4" fill={INK} opacity=".25" />
          <rect x="128" y="92" width="70" height="40" rx="8" fill="#F5F3EE" />
          <rect x="210" y="92" width="70" height="40" rx="8" fill="#F5F3EE" />
          <rect x="292" y="92" width="120" height="40" rx="8" fill={BLUE} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="128" y={150 + i * 28} width="284" height="16" rx="6" fill="#F0EEE8" />
          ))}
        </>
      )}
      {variant === "bot" && (
        <>
          <rect x="72" y="92" width="336" height="180" rx="12" fill={INK} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x="90" y={110 + i * 28} width="10" height="10" rx="5" fill={i < 3 ? BLUE : "#4A4E58"} />
              <rect x="112" y={110 + i * 28} width={150 + ((i * 53) % 110)} height="10" rx="5" fill={PAPER} opacity={i < 3 ? 0.8 : 0.3} />
            </g>
          ))}
          <rect x="330" y="236" width="62" height="22" rx="11" fill={BLUE} />
        </>
      )}
    </svg>
  );
}
