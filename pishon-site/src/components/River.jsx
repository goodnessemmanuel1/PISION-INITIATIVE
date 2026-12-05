const FLAGS = [
  ['Read', 120, 300, '#fff', '#1456c4'],
  ['Create', 398, 322, '#fff', '#1456c4'],
  ['Code', 160, 232, '#1456c4', '#fff'],
  ['Lead', 372, 250, '#1456c4', '#fff'],
];

/** Hero illustration: a river flowing out of an open book, with skill flags on the banks. */
export default function River() {
  return (
    <svg viewBox="0 0 560 440" role="img" aria-label="Illustration: a river flowing out of an open book towards the horizon, with flags marking reading, creating, coding and leading">
      <defs>
        <linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d6e9ff" /><stop offset="1" stopColor="#f7fbff" /></linearGradient>
        <linearGradient id="g-water" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#1456c4" /><stop offset="1" stopColor="#5fb0ff" /></linearGradient>
        <linearGradient id="g-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a6fd6" /><stop offset="1" stopColor="#0a3480" /></linearGradient>
        <linearGradient id="g-hill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ccbff" /><stop offset="1" stopColor="#5a9cf0" /></linearGradient>
      </defs>
      <rect width="560" height="440" fill="url(#g-sky)" />
      <circle cx="440" cy="92" r="42" fill="#fff" />
      <circle cx="440" cy="92" r="58" fill="#fff" opacity=".4" />
      <path d="M0 200 Q120 150 230 185 T560 170 V440 H0Z" fill="url(#g-hill2)" />
      <path d="M0 250 Q140 205 290 240 T560 230 V440 H0Z" fill="url(#g-hill)" />
      <path d="M0 250 Q140 205 290 240 T560 230" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
      <path d="M262 214 C250 250 330 262 300 300 C270 338 170 330 200 380 C214 404 250 420 280 440 L360 440 C320 410 268 400 268 378 C268 344 360 340 360 296 C360 256 286 248 276 214Z" fill="url(#g-water)" />
      <path className="flow" d="M270 222 C268 258 336 266 318 300 C298 336 214 340 232 384 C242 404 280 422 318 440" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 20" opacity=".8" />
      <g transform="translate(186 356)">
        <path d="M0 18 Q47 -6 94 14 Q141 -6 188 18 L188 70 Q141 46 94 66 Q47 46 0 70Z" fill="#fff" />
        <path d="M94 14 V66" stroke="#9cc6f5" strokeWidth="2" />
        <path d="M18 30 Q50 20 80 30 M18 42 Q50 32 80 42 M108 30 Q140 20 170 30 M108 42 Q140 32 170 42" stroke="#9cc6f5" strokeWidth="2" fill="none" />
      </g>
      {FLAGS.map(([t, x, y, bg, fg]) => (
        <g key={t} transform={`translate(${x} ${y})`}>
          <path d="M0 0 V-46" stroke="#0a3480" strokeWidth="3" strokeLinecap="round" />
          <rect x="2" y="-48" width={t.length * 10 + 24} height="28" rx="6" fill={bg} stroke="#0a3480" strokeWidth="2" />
          <text x={(t.length * 10 + 24) / 2 + 2} y="-29" textAnchor="middle" fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif" fontWeight="700" fontSize="15" fill={fg}>{t}</text>
          <ellipse cx="0" cy="2" rx="9" ry="3" fill="#0a3480" opacity=".35" />
        </g>
      ))}
      <g fill="#fff" opacity=".95">
        <path d="M90 80 q14-14 28 0 q12-8 22 4 H86 q-6-6 4-4z" />
        <path d="M250 54 q12-12 24 0 q10-7 18 3 H246 q-5-5 4-3z" />
      </g>
    </svg>
  );
}
