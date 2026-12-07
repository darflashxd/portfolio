import "./cat.css";

export function CatMark() {
  return <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M6 6 13 10Q16 9 19 10L26 6 25 18Q25 26 16 27 7 26 7 18Z" /><path fill="var(--background)" d="M10 16h4v3h-4zm8 0h4v3h-4z" /></svg>;
}

function CatDrawing() {
  return <svg viewBox="0 0 140 100" width="140" height="100" aria-hidden="true">
    <ellipse cx="70" cy="94" rx="43" ry="2" fill="#000" opacity=".18" />
    <g className="cat-figure" strokeLinecap="round" strokeLinejoin="round">
      <path className="cat-tail" d="M100 62C125 57 128 37 119 28C115 24 110 28 114 32" fill="none" stroke="var(--cat-edge)" strokeWidth="10" />
      <path className="cat-tail" d="M100 62C125 57 128 37 119 28C115 24 110 28 114 32" fill="none" stroke="var(--cat-coat)" strokeWidth="7" />
      <path className="cat-leg far" d="M51 66Q48 78 52 91L43 91" fill="none" stroke="var(--cat-shade)" strokeWidth="9" />
      <path className="cat-leg far back" d="M93 66Q87 81 94 91L84 91" fill="none" stroke="var(--cat-shade)" strokeWidth="10" />
      <path d="M39 56C47 46 62 49 76 49C96 46 107 57 106 69C105 80 88 81 69 77L43 75Z" fill="var(--cat-coat)" stroke="var(--cat-edge)" strokeWidth="1.5" />
      <path className="cat-leg near" d="M43 67Q40 79 43 91L34 91" fill="none" stroke="var(--cat-coat)" strokeWidth="10" />
      <path className="cat-leg near back" d="M87 68Q80 80 85 91L76 91" fill="none" stroke="var(--cat-coat)" strokeWidth="11" />
      <g className="cat-head">
        <path d="M20 45L22 20Q23 16 27 21L37 31Q43 29 48 31L58 23Q62 20 62 25L61 46Q64 63 46 67C31 69 18 61 20 45Z" fill="var(--cat-coat)" stroke="var(--cat-edge)" strokeWidth="1.5" />
        <path d="M26 26 32 33 26 36M56 29 51 35 57 36" fill="var(--cat-ear)" />
        <ellipse cx="29" cy="50" rx="7" ry="5" fill="var(--cat-muzzle)" />
        <ellipse className="cat-eye" cx="32" cy="43" rx="2.1" ry="3.1" fill="var(--cat-eye)" />
        <path d="m21 47 4 1-2 3Z" fill="var(--cat-nose)" />
        <path d="m29 53 4 1m-5 2 4 2" stroke="var(--cat-edge)" strokeWidth="1" />
        <path d="M40 64Q49 65 56 60" stroke="var(--cat-collar)" strokeWidth="3" fill="none" />
      </g>
    </g>
    <g className="cat-perch" stroke="var(--cat-edge)" strokeWidth="1.5" strokeLinejoin="round">
      <path fill="var(--cat-coat)" d="M51 49Q42 55 42 75Q41 84 37 89Q35 94 48 93L55 89Q63 95 81 92Q93 90 89 78Q85 62 69 52Z" />
      <g className="cat-look">
      <path fill="var(--cat-coat)" d="M40 39Q38 30 40 21Q41 17 45 21L55 29Q63 26 69 29L79 23Q83 22 81 29L78 42Q78 56 62 59Q45 59 40 47Z" />
      <path fill="var(--cat-ear)" stroke="none" d="m43 25 7 5-6 4zm34 3-6 5 5 2z" />
      <path d="M46 44q3 2 6 0m10-1q3 2 6-1" stroke="var(--cat-eye)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path fill="var(--cat-nose)" stroke="none" d="m53 48 6-1-2 4z" />
      <path d="M51 57q9 4 18-1" stroke="var(--cat-collar)" strokeWidth="3" fill="none" />
      </g>
      <g className="cat-forepaw" fill="none" strokeLinecap="round">
        <path d="M52 65Q54 73 49 85l-5 2" strokeWidth="8" />
        <path d="M52 65Q54 73 49 85l-5 2" stroke="var(--cat-coat)" strokeWidth="6" />
      </g>
      <path d="M81 78q15 17-5 17l-19-1" fill="none" stroke="var(--cat-edge)" strokeWidth="8" strokeLinecap="round" />
      <path d="M81 78q15 17-5 17l-19-1" fill="none" stroke="var(--cat-coat)" strokeWidth="6" strokeLinecap="round" />
    </g>
  </svg>;
}

export function Cat() {
  return <div className="cat-stage" aria-hidden="true">
    <div className="cat-lane ivory" aria-hidden="true"><div className="cat-traveler"><div className="cat-facing"><CatDrawing /></div></div></div>
    <div className="cat-lane charcoal" aria-hidden="true"><div className="cat-traveler"><div className="cat-facing"><CatDrawing /></div></div></div>
  </div>;
}
