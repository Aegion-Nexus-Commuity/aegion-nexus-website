// The hip and ankle are moving targets. Solve the knee for each footfall.
function Leg({
  phase,
  hip,
  back,
}: {
  phase: number;
  hip: number;
  back: boolean;
}) {
  const t = phase % 1;
  const swing = Math.max(0, Math.sin(((t - 0.53) / 0.47) * Math.PI));
  const stride =
    t < 0.53 ? t / 0.53 : 0.5 + 0.5 * Math.cos(((t - 0.53) / 0.47) * Math.PI);
  const x = 196 - 124 * stride;
  const y = 451 - 43 * swing - 17 * stride ** 4;
  const hx = back ? 146 : 168;
  const dx = x - hx,
    dy = y - hip;
  const d = Math.hypot(dx, dy);
  const bend = Math.sqrt(Math.max(0, 101 ** 2 - (d * d) / 4));
  const kx = hx + dx / 2 + (bend * dy) / d;
  const ky = hip + dy / 2 - (bend * dx) / d;
  const thigh = (-Math.atan2(kx - hx, ky - hip) * 180) / Math.PI;
  const shin = (-Math.atan2(x - kx, y - ky) * 180) / Math.PI;
  const boot = stride ** 3 * 34 + swing * 10;
  return (
    <g>
      <path
        d={`M${hx} ${hip}L${kx} ${ky}L${x} ${y}`}
        fill="none"
        strokeWidth="46"
      />
      <path
        d={`M${hx} ${hip}L${kx} ${ky}L${x} ${y}`}
        fill="none"
        stroke={back ? "#d3d8ea" : "#fffef8"}
        strokeWidth="39"
      />
      <g transform={`translate(${x} ${y}) rotate(${shin})`}>
        <path
          fill="url(#knit)"
          d="M-22 6L-21 -41Q-26 -49 -21 -51Q0 -47 21 -51Q26 -49 21 -42L22 6Z"
        />
        <path
          fill="none"
          strokeWidth="2"
          d="M-21 -43Q-3 -39 21 -43M-18 -34L-8 -32M-18 -28L-11 -26"
        />
      </g>
      <g transform={`translate(${x} ${y}) rotate(${boot})`}>
        <path
          fill="#fffef8"
          d="M-22 -4Q-8 5 15 1L22 -9Q28 -10 36 -4L71 10Q89 15 91 30L91 37H-26Q-27 15 -22 -4Z"
        />
        <path
          d="M-24 29L91 30M28 -6L20 4M38 -2L31 7M48 2L42 10M57 6L53 13M65 11Q76 17 76 29M-24 10Q-3 11 2 28"
          fill="none"
          strokeWidth="2.5"
        />
        <path
          d="M5 11L19 13L25 6L30 14L48 15L31 19L24 25L19 18Z"
          fill="#879aff"
          strokeWidth="1.5"
        />
      </g>
      <g transform={`translate(${hx} ${hip}) rotate(${thigh})`}>
        <path
          fill={back ? "#989fba" : "#d3d9ef"}
          d="M-37 -29Q-49 5 -40 73Q0 91 40 75L33 -14Z"
        />
        <path
          d="M-36 65Q-6 74 16 68M27 10Q21 36 29 49"
          strokeWidth="2.5"
          fill="none"
        />
      </g>
    </g>
  );
}
export default function Walker({ phase }: { phase: number }) {
  const bob = Math.cos(phase * Math.PI * 4) * 4;
  const nod = Math.sin(phase * Math.PI * 4) * 2;
  return (
    <svg
      viewBox="0 0 380 500"
      className="walker"
      aria-hidden="true"
      fill="#fffef8"
      stroke="#080b16"
      strokeWidth="4.2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <pattern id="knit" patternUnits="userSpaceOnUse" width="5" height="5">
          <rect width="5" height="5" fill="#ecedff" stroke="none" />
          <circle cx="2" cy="2" r=".9" fill="#383f64" stroke="none" />
        </pattern>
        <pattern
          id="print"
          patternUnits="userSpaceOnUse"
          width="54"
          height="49"
          patternTransform="rotate(18)"
        >
          <rect width="54" height="49" stroke="none" fill="#7988d2" />
          <path
            d="M18 5Q20 16 29 17Q19 19 18 29Q16 19 6 17Q16 16 18 5"
            stroke="none"
            fill="#fafaff"
          />
          <circle cx="43" cy="38" r="3" stroke="none" />
        </pattern>
      </defs>
      <Leg phase={phase + 0.5} hip={266 + bob} back />
      <Leg phase={phase} hip={266 + bob} back={false} />
      <path
        d={`M262 ${122 + bob}L303 ${146 + bob}L354 119L366 94Q369 73 378 78L380 137L302 ${174 + bob}L246 ${151 + bob}Z`}
        fill="#ced4ef"
      />
      <g transform={`translate(0 ${bob})`}>
        <g transform={`rotate(${nod} 233 100)`}>
          <path d="M212 113L219 76L230 35L302 43Q309 65 295 85L299 98Q298 103 291 103Q284 133 262 127L245 144Z" />
          <path
            d="M215 84Q205 41 232 30L292 45Q284 55 264 62L252 73Q242 55 234 68Q227 83 241 87Q226 91 215 84"
            fill="#0a0d19"
          />
          <path
            d="M239 74Q242 69 245 77M279 71L293 82M281 88L288 85M281 108L291 111M262 122Q250 117 246 105M241 93L241 99"
            fill="none"
            strokeWidth="3"
          />
          <path
            d="M216 52Q217 3 259 6Q308 7 311 53L298 58Q257 46 216 52"
            fill="url(#knit)"
          />
          <path
            d="M215 49Q277 40 319 57Q348 69 326 74Q304 74 273 59L215 55Z"
            fill="#aab8ff"
          />
          <path d="M266 8Q289 12 289 44" fill="none" strokeWidth="2.5" />
          <path
            d="M255 18L258 26L267 29L258 31L255 40L252 31L243 29L252 26Z"
            fill="#12172b"
            strokeWidth="1"
          />
        </g>
        <path
          d="M215 98Q186 111 148 182L116 235Q149 275 224 278L250 199L289 142Q246 122 215 98Z"
          fill="url(#print)"
        />
        <path
          d="M210 107L219 111M137 218L151 194M220 155Q210 176 218 183"
          fill="none"
          strokeWidth="2.7"
        />
      </g>
      <path
        d={`M277 ${151 + bob}L305 ${159 + bob}L353 137L368 112L371 77Q375 61 380 69L380 153L365 166L309 ${187 + bob}Q295 ${191 + bob} 260 ${176 + bob}Z`}
      />
      <path
        d="M368 114L370 134M359 140L352 144M378 97V81"
        fill="none"
        strokeWidth="2.4"
      />
      <path
        d="M337 143L350 137Q369 145 366 166L355 171Q355 153 337 143"
        fill="#a9b8ff"
      />
      <ellipse
        cx="350"
        cy="145"
        rx="13"
        ry="10"
        transform="rotate(21 350 145)"
      />
      <path
        d={`M239 ${122 + bob}Q270 ${128 + bob} 297 ${152 + bob}Q293 ${182 + bob} 261 ${201 + bob}L224 ${185 + bob}`}
        fill="url(#print)"
      />
      <g
        stroke="#b5c2ff"
        strokeWidth="3"
        fill="none"
        opacity={0.55 + 0.45 * Math.sin(phase * 4 * Math.PI)}
      >
        <path d="M161 125L170 116M159 115L163 111M103 250L91 262M311 110Q318 104 317 114Q325 112 322 120M202 41L196 34" />
      </g>
    </svg>
  );
}
