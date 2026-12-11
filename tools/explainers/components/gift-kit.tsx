// Origin at the centre of the mug. The handle faces away from its partner.
export function Cup({ left = false, handle = 1 }: { left?: boolean; handle?: number }) {
  return (
    <g data-part="cup" transform={left ? 'scale(-1 1)' : undefined}>
      <g transform={`scale(${handle} 1)`}>
        <path d="M19-16H29C49-16 47 14 21 15" fill="none" stroke="#102663" strokeWidth="12" />
        <path d="M20-16H29C48-16 46 13 21 15" fill="none" stroke="#fafdff" strokeWidth="7" />
      </g>
      <path
        d="M-26-27H26L23 21Q22 32 0 32T-23 21Z"
        fill="#faf9f1"
        stroke="#102663"
        strokeWidth="2.5"
      />
      <path d="M25-24L22 21Q21 30 1 31Q12 27 13 17L15-20Z" fill="#b4d4ff" />
      <path d="M-19-13L-18 7" stroke="white" strokeWidth="5" strokeLinecap="round" />
      <ellipse cy="-27" rx="26" ry="7.5" fill="#fff" stroke="#102663" strokeWidth="2.5" />
      <ellipse cy="-27" rx="21.5" ry="4.7" fill="#3069db" />
      <path d="M-19-26Q0-23 18-26Q1-19-19-26" fill="#a7cfff" />
      <path d="M-1-13Q1-2 11 0Q0 2-1 13Q-3 2-13 0Q-3-2-1-13" fill="#1653d9" />
      <path d="M-22 16Q0 24 22 16" fill="none" stroke="#3069db" strokeWidth="3" />
    </g>
  );
}

// Flat sleeves open as the pair settles. The ends fold under the ribbon.
export function Sleeve({ wrap, locked = false }: { wrap: number; locked?: boolean }) {
  const fold = 21 * (1 - wrap);
  return (
    <g data-part="sleeve" transform={`scale(${0.82 + 0.18 * wrap} ${0.65 + 0.35 * wrap})`}>
      <path
        d="M-72-20L-56-32H56L72-20V18L57 25H-57L-72 18Z"
        fill="#b05324"
        stroke="#192550"
        strokeWidth="2.6"
      />
      <path d="M-71-20H71L56-31H-56Z" fill="#ffe5a0" />
      <path d="M-57-25H57L61-22H-61Z" fill="#9c481c" opacity={1 - wrap} />
      <path d="M-71-20H71V18L58 24H-58L-71 18Z" fill="#ffbd47" />
      <path d="M-71-20L-58-15V24L-71 18ZM71-20L58-15V24L71 18Z" fill="#ee8726" />
      <path d="M-57-15H57" stroke="#ffe5a0" strokeWidth="3" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1) translate(${fold} 0)`}>
          <path d="M29-6Q30 1 37 2Q30 3 29 10Q28 3 21 2Q28 1 29-6" fill="#fff4cf" />
          <circle cx="44" cy="-6" r="2.6" fill="#fff4cf" />
        </g>
      ))}
      <g opacity={wrap}>
        <path d="M-8-32H8V24H-8Z" fill="#1747b9" />
        {locked ? (
          <g stroke="#101e48" strokeWidth="4">
            <circle r="24" fill="white" />
            <path d="M-8-4V-9A8 8 0 0 1 8-9V-4" fill="none" />
            <rect x="-11" y="-4" width="22" height="17" rx="3" fill="#101e48" />
            <circle cy="4" r="2.6" fill="white" stroke="none" />
          </g>
        ) : (
          <g stroke="#0c2771" strokeWidth="2.5" strokeLinejoin="round">
            <path d="M0-15L-15 10L-6 7L-3 16L2-11L12 13L15 5L23 6Z" fill="#2b6dff" />
            <path d="M0-16C-32-54-33-2 0-16C32-54 33-2 0-16Z" fill="#316fff" />
            <rect x="-5" y="-22" width="10" height="10" rx="3" fill="#8fbfff" />
          </g>
        )}
      </g>
    </g>
  );
}
