import type { Renewal } from '../../../src/modules/blog/utils/renewal-lookup';
import { progress } from '../progress';
import { Label } from './label';

export const ink = '#101a34';
export const blue = '#144aca';
export const gold = '#ffbb3e';
export const ice = '#e5efff';

// Fade into the player background where narrow screens make room for the controls.
export function CaptionShade({ id }: { id: string }) {
  const gradient = id + '-caption-shade';

  return (
    <>
      <defs>
        <linearGradient id={gradient} x2="0%" y2="100%">
          <stop stopColor="#0e1428" stopOpacity="0" />
          <stop offset="1" stopColor="#0e1428" />
        </linearGradient>
      </defs>
      <rect y="556" width="1280" height="164" fill={`url(#${gradient})`} />
    </>
  );
}

export function Tower() {
  return (
    <g stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M-33-36V-59H3V-36" fill={ice} />
      <path d="M-48 42V-43H17V42" fill="#88b8ff" />
      <path d="M-48 42V-43H-7V42" fill="white" />
      <path d="M-18 42V-14H42V42" fill={gold} />
      <path d="M-18 42V-14H21V42" fill="#ffdf88" />

      <path d="M-35-29v6m15-6v6m-15 11v6m0 11v6m0 11v6" />
      <path d="M-6 42V21H9V42M2 21V42M-6 2H9" fill="white" />
      <path d="M-59 42H55" />
    </g>
  );
}

function Contract({ row }: { row: Renewal }) {
  const page =
    'M-116-163H75L135-103V144Q135 163 116 163H-116Q-135 163-135 144V-144Q-135-163-116-163Z';

  return (
    <>
      <path d={page} fill="#05246a" opacity="0.5" transform="translate(0 13)" />
      <path d={page} fill="white" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      <path
        d="M75-163V-121Q75-103 93-103H135Z"
        fill="#aecfff"
        stroke={ink}
        strokeWidth="5"
        strokeLinejoin="round"
      />

      <Label x={-105} y={-89} size={62} weight={760} display>
        {row.renewal}
      </Label>
      <path d="M-103-62H102" stroke="#afcafa" strokeWidth="4" strokeDasharray="10 8" />

      <g transform="translate(0 17)">
        <Tower />
      </g>
      <Label x={0} y={126} size={40} align="middle" color={blue} weight={700}>
        {row.customer}
      </Label>
    </>
  );
}

export function Opening({ rows, frame }: { rows: Renewal[]; frame: number }) {
  const fan = progress(frame, 41, 67);
  const underline = progress(frame, 49, 70);

  return (
    <>
      <g
        transform="translate(73 142)"
        fill="none"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M0-17C22-17 12 0 34 0H52M0 17C22 17 12 0 34 0M40-12 52 0 40 12" />
      </g>
      <Label x={147} y={155} size={40} color="white" weight={580}>
        HubSpot company merge
      </Label>

      <Label display x={67} y={286} size={91} color="white" weight={690}>
        One company.
      </Label>
      <Label display x={67} y={391} size={91} color={gold} weight={690}>
        Two renewals.
      </Label>
      <path
        d="M248 420Q405 401 592 420Q414 415 268 434Z"
        fill={gold}
        transform={`translate(248 0) scale(${underline} 1) translate(-248 0)`}
      />

      <circle
        cx="952"
        cy="320"
        r="279"
        fill="white"
        fillOpacity="0.055"
        stroke="white"
        strokeOpacity="0.36"
        strokeWidth="3"
        strokeDasharray="5 11"
      />
      <g
        transform={`translate(${954 - fan * 132} ${317 - fan * 37}) rotate(${-4 - fan * 6}) scale(.9)`}
      >
        <Contract row={rows[0]} />
      </g>
      <g
        transform={`translate(${969 + fan * 118} ${322 + fan * 43}) rotate(${3 + fan * 5}) scale(.9)`}
      >
        <g opacity={progress(frame, 41, 51)}>
          <Contract row={rows[1]} />
        </g>
      </g>
    </>
  );
}
