import type { CalendarScene } from '../../../../src/modules/blog/explainers/landing-page-ab-test-deadline';

import { Label } from '../../components/label';
import { CaptionShade } from '../../components/renewal-documents';
import {
  beats,
  blue,
  gold,
  ink,
  pale,
  Paper,
} from '../../components/workflow-automation-checklist';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

type Stage = CalendarScene['data']['stage'];
type Action = NonNullable<CalendarScene['cues'][number]['action']>;
type Beat = Stage | Action;

const cues = {
  plan: ['report', 'minimum', 'traffic', 'window'],
  saturday: ['back', 'count', 'ask', 'missing'],
  sunday: ['complete', 'compare', 'fallback'],
} satisfies Record<Stage, Action[]>;

const copy: Record<Beat, [heading: string, detail: string]> = {
  plan: ['Two landing pages?', 'Which brings in more qualified leads per visitor?'],
  report: ['Pick a page by Tuesday.', 'Get the sales report on Monday.'],
  minimum: ['Run for two full weeks.', 'Each page needs at least 1,000 visitors.'],
  traffic: ['14 days of new visitors', 'Expect 80 new visitors per page each day.'],
  window: ['7 days to qualify a lead', 'The clock starts on each visitor’s first visit.'],
  saturday: ['Monday’s sales report', 'It covers sales records through Saturday 20 February.'],
  back: ['Count back 7 days.', 'Start at Saturday 20 February.'],
  count: ['13 days × 80 visitors', 'Expected visitors per page with full follow-up'],
  ask: ['Enough?', 'Expected visitors per page with full follow-up'],
  missing: ['One day is missing.', 'Visitors from 14 Feb need records through Sun 21 Feb.'],
  sunday: ['Include Sunday’s records.', 'Keep the same Monday delivery.'],
  complete: ['14 days × 80 visitors', 'Expected visitors per page with full follow-up'],
  compare: ['Compare both pages.', 'There’s no guarantee of a winner.'],
  fallback: ['Sunday records late?', 'Keep one page and track its leads.'],
};

function VisitCalendar({ beat, age }: { beat: Beat; age: number }) {
  const count = ['count', 'ask', 'missing', 'sunday', 'complete', 'compare', 'fallback'].includes(
    beat,
  );
  const highlight = beat === 'back' ? progress(age, 50, 66) : 0;

  const marked = beat === 'missing' || beat === 'sunday' || beat === 'fallback';
  const last = beat === 'compare' ? 1 : beat === 'complete' ? progress(age, 0, 16) : 0;
  const warning = beat === 'missing' ? progress(age, 0, 14) : Number(marked || beat === 'complete');

  return (
    <>
      <Paper x={52} y={188} width={736} height={358} />
      <Label display x={84} y={251} size={52} weight={710}>
        February 2027
      </Label>
      {count && <rect x="474" y="219" width="30" height="30" rx="7" fill={blue} />}
      <Label x={755} y={246} size={35} weight={620} align="end" color={count ? blue : ink}>
        {count ? 'Full follow-up' : 'First visits'}
      </Label>
      <path d="M84 274H756" stroke="#ceddf7" strokeWidth="3" />

      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((weekday, column) => (
        <Label key={weekday} x={126 + column * 98} y={321} size={36} weight={620} align="middle">
          {weekday}
        </Label>
      ))}
      {Array.from({ length: 14 }, (_, i) => {
        const day = i + 1;
        const x = 126 + (i % 7) * 98;
        const y = i < 7 ? 382 : 475;

        const sweep = beat === 'count' ? progress(age, 2 * i, 2 * i + 10) : Number(count);
        const fill = day === 14 ? last : sweep;
        const open = day === 14 && count && fill < 1;

        return (
          <g key={day} transform={`translate(${x} ${y})`}>
            <rect x="-43" y="-40" width="86" height="80" rx="15" fill={open ? 'white' : pale} />
            {day === 13 && highlight > 0 && (
              <rect
                x="-43"
                y="-40"
                width="86"
                height="80"
                rx="15"
                fill="none"
                stroke={blue}
                strokeWidth="6"
                opacity={highlight}
              />
            )}
            {open && (
              <g opacity={1 - fill}>
                <rect
                  x="-42"
                  y="-39"
                  width="84"
                  height="78"
                  rx="14"
                  fill="none"
                  stroke={ink}
                  strokeWidth="4"
                  strokeDasharray="8 7"
                />
                <rect
                  x="-43"
                  y="-40"
                  width="86"
                  height="80"
                  rx="15"
                  fill="none"
                  stroke={gold}
                  strokeWidth="9"
                  opacity={warning}
                />
              </g>
            )}
            <rect x="-43" y="-40" width="86" height="80" rx="15" fill={blue} opacity={fill} />
            <Label
              x={0}
              y={18}
              size={50}
              align="middle"
              weight={670}
              color={fill > 0.45 ? 'white' : ink}
            >
              {String(day)}
            </Label>
          </g>
        );
      })}
    </>
  );
}

function Page({ name }: { name: 'A' | 'B' }) {
  return (
    <g>
      <rect x="-76" y="-93" width="152" height="186" rx="15" fill="white" />
      <path d="M-76 -61H76" stroke={pale} strokeWidth="4" />
      {[-57, -43, -29].map((x) => (
        <circle key={x} cx={x} cy="-76" r="4" fill={blue} />
      ))}
      <Label display x={0} y={10} size={78} weight={750} color={blue} align="middle">
        {name}
      </Label>
      <rect x="-51" y="27" width="102" height="7" rx="3.5" fill="#b6cafa" />
      <rect x="-35" y="51" width="70" height="21" rx="8" fill={blue} />
    </g>
  );
}

function Pages({ age }: { age: number }) {
  const spread = progress(age, 0, 21);

  return (
    <>
      {(['A', 'B'] as const).map((page, index) => {
        const side = index === 0 ? -1 : 1;

        return (
          <g
            key={page}
            transform={`translate(${side * (63 + spread * 33)} 366) rotate(${side * spread * 7})`}
          >
            <Page name={page} />
          </g>
        );
      })}
    </>
  );
}

function Deadline({ age }: { age: number }) {
  const next = progress(age, 75, 91);

  return (
    <>
      <Label x={0} y={257} size={38} align="middle" color={pale}>
        Sales report
      </Label>
      <Label display x={0} y={324} size={60} weight={690} align="middle" color="white">
        Mon 22 Feb
      </Label>
      <g opacity={next} transform={`translate(0 ${-14 * (1 - next)})`}>
        <path
          d="M0 350V392M-15 377L0 392L15 377"
          fill="none"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Label x={0} y={443} size={38} align="middle" color={pale}>
          Page choice
        </Label>
        <Label display x={0} y={509} size={60} weight={690} align="middle" color="white">
          Tue 23 Feb
        </Label>
      </g>
    </>
  );
}

function Forecast({ beat, age }: { beat: Beat; age: number }) {
  const lastVisit: [string, string] = ['13 Feb', 'last visit covered'];
  const sunday: [string, string] = ['Sun 21 Feb', 'last day needed'];
  const reveal = beat === 'complete' ? 58 : beat === 'count' ? 44 : 0;
  const hold = age < reveal;

  const entries: Partial<Record<Beat, [value: string, detail: string]>> = {
    traffic: ['80', 'new each day'],
    window: ['7 days', 'of follow-up'],
    saturday: ['Sat 20 Feb', 'last day covered'],
    back: age < 50 ? ['20 Feb', 'minus 7 days'] : lastVisit,
    count: hold ? lastVisit : ['1,040', '13 of 14 days'],
    ask: ['1,040', '13 of 14 days'],
    missing: ['1,040', 'Incomplete'],
    sunday,
    complete: hold ? sunday : ['1,120', '14 of 14 days'],
    compare: ['1,120', 'expected'],
  };

  const result = entries[beat];
  const steady = beat === 'ask' || beat === 'missing' || beat === 'compare';
  const rise = steady || hold ? 1 : progress(age, reveal, reveal + 14);
  const opacity = hold ? 1 - progress(age, reveal - 8, reveal) : rise;

  return (
    <>
      <Label x={0} y={248} size={40} weight={560} color={pale} align="middle">
        Visitors per page
      </Label>
      <Label display x={0} y={309} size={52} weight={680} color="white" align="middle">
        1,000 minimum
      </Label>
      <path d="M-172 337H172" stroke="#506085" strokeWidth="3" />

      {result ? (
        <g opacity={opacity} transform={`translate(0 ${14 * (1 - rise)})`}>
          <Label
            display
            x={0}
            y={438}
            size={result[0].length > 6 ? 68 : 94}
            weight={710}
            color="white"
            align="middle"
          >
            {result[0]}
          </Label>
          <Label
            x={0}
            y={506}
            size={38}
            color={result[1] === 'Incomplete' ? gold : pale}
            weight={650}
            align="middle"
          >
            {result[1]}
          </Label>
        </g>
      ) : (
        <g transform="translate(0 440) scale(.8)" opacity={rise}>
          <g transform="translate(-102 0)">
            <Page name="A" />
          </g>
          <g transform="translate(102 0)">
            <Page name="B" />
          </g>
        </g>
      )}
    </>
  );
}

function Calendar({ scene, id, frame }: SceneProps<CalendarScene>) {
  const stage = scene.data.stage;
  const actions = cues[stage];
  const starts = beats(scene, ...actions);
  const index = starts.findLastIndex((start) => frame >= start);

  const beat = index < 0 ? stage : actions[index];
  const age = frame - (starts[index] ?? 0);
  const [heading, detail] = copy[beat];

  return (
    <>
      <Label display x={52} y={93} size={80} weight={680} color="white">
        {heading}
      </Label>
      <Label x={1228} y={78} size={33} align="end" color="white">
        Fictional example
      </Label>
      <Label x={55} y={150} size={40} weight={530} color="white">
        {detail}
      </Label>

      <VisitCalendar beat={beat} age={age} />
      <Paper x={812} y={188} width={416} height={358} fill={ink} />
      <g transform="translate(1020 0)">
        {beat === 'plan' ? (
          <Pages age={age} />
        ) : beat === 'report' ? (
          <Deadline age={age} />
        ) : beat === 'fallback' ? (
          <>
            <g transform="translate(0 327)">
              <Page name="A" />
            </g>
            <Label display x={0} y={498} size={51} weight={670} align="middle" color="white">
              Track its leads
            </Label>
          </>
        ) : (
          <Forecast beat={beat} age={age} />
        )}
      </g>
      <CaptionShade id={id} />
    </>
  );
}

export default {
  kind: 'custom',
  Component: Calendar,
  background: 'grid',
  validate(scene) {
    beats(scene, ...cues[scene.data.stage]);
  },
} satisfies SceneRenderer<CalendarScene>;
