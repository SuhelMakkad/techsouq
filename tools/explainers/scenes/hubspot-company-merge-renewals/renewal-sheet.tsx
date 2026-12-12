import type { RenewalScene } from '../../../../src/modules/blog/explainers/hubspot-company-merge-renewals';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { lookupRenewals, type Renewal } from '../../../../src/modules/blog/utils/renewal-lookup';

import { Label } from '../../components/label';
import {
  blue,
  CaptionShade,
  gold,
  ice,
  ink,
  Opening,
  Tower,
} from '../../components/renewal-documents';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const spacing = 400;
type Action = NonNullable<RenewalScene['cues'][number]['action']>;

const headings: Partial<Record<Action, string>> = {
  merge: 'Harbor Lift now uses 303',
  exact: 'Exact matches only',
  ask: 'Which renewals still match?',
  matches: 'Only R-31 matches',
  primary: 'If Harbor keeps 101',
  missing: 'R-22 still drops out',
  map: 'Both IDs point to 303',
  separate: 'Keep both renewals',
  unchanged: 'Canal keeps 404',
  wrong: 'What if R-22 points to 404?',
  count: 'Every ID matches',
  follow: 'Where does R-22 go?',
};

function Ticket({ row, lookup, translate }: { row: Renewal; lookup: string; translate: number }) {
  const paper = 'M-160 0H129L184 55V160Q184 182 162 182H-162Q-184 182-184 160V24Q-184 0-160 0Z';

  return (
    <g transform="translate(0 152)">
      <path d={paper} fill="#062779" opacity=".55" transform="translate(0 9)" />
      <path d={paper} fill="white" />
      <path d="M129 0V40Q129 55 144 55H184Z" fill="#b9d6ff" />

      <Label display x={0} y={65} size={60} weight={740} align="middle">
        {row.renewal}
      </Label>
      <Label x={0} y={108} size={40} weight={570} align="middle">
        {row.customer}
      </Label>

      <path d="M-184 119H184V160Q184 182 162 182H-162Q-184 182-184 160Z" fill={ice} />
      <path d="M-178 119H178" stroke="#97b9f5" strokeWidth="3" strokeDasharray="9 9" />
      <Label x={-94 * translate} y={166} size={46} weight={720} align="middle" color={blue}>
        {translate ? row.stored : `ID ${row.stored}`}
      </Label>
      <g opacity={translate}>
        <path
          d="M-28 150H23L9 136M23 150L9 164"
          fill="none"
          stroke={blue}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="40" y="123" width="125" height="55" rx="12" fill={blue} />
        <Label x={102} y={166} size={46} weight={720} align="middle" color="white">
          {lookup}
        </Label>
      </g>
    </g>
  );
}

function Company({
  customer,
  id,
  merged = false,
}: {
  customer: string;
  id: string;
  merged?: boolean;
}) {
  const width = merged ? 768 : 368;

  return (
    <g transform="translate(0 452)">
      <rect
        x={-width / 2}
        width={width}
        height="100"
        fill={ink}
        rx="24"
        stroke="#a5c5ff"
        strokeWidth="3"
      />
      {merged && (
        <g transform="translate(-270 49) scale(.78)">
          <Tower />
        </g>
      )}
      <Label
        x={merged ? -49 : -62}
        y={merged ? 69 : 64}
        size={merged ? 55 : 38}
        weight={610}
        align="middle"
        color="white"
      >
        {customer}
      </Label>
      <Label
        x={merged ? 223 : 111}
        y={merged ? 73 : 68}
        size={merged ? 68 : 52}
        weight={760}
        align="middle"
        color="white"
      >
        {id}
      </Label>
    </g>
  );
}

// The upper end stays with the renewal, even when its destination changes.
function linkPath(offset: number) {
  return `M0 330C0 399 ${offset} 383 ${offset} 455`;
}

function Link({
  offset,
  matched,
  reveal,
  follow = 0,
}: {
  offset: number;
  matched: boolean;
  reveal: number;
  follow?: number;
}) {
  const color = matched ? 'white' : gold;

  return (
    <g opacity={reveal}>
      <path
        d={linkPath(offset)}
        fill="none"
        stroke={color}
        strokeWidth="8"
        pathLength="100"
        strokeDasharray={matched ? '100' : '9 7'}
        strokeDashoffset={100 * (1 - reveal)}
      />
      {follow > 0 && (
        <path
          d={linkPath(offset)}
          fill="none"
          stroke={gold}
          strokeWidth="12"
          strokeLinecap="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - follow}
        />
      )}
      <g transform={`translate(${offset / 2} 393) scale(${reveal})`}>
        <circle r="30" fill={color} stroke={blue} strokeWidth="5" />
        <path
          d={matched ? 'M-13 0L-4 9L14-10' : 'M-10-10L10 10M10-10L-10 10'}
          stroke={matched ? blue : ink}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

function Heading({ title, count }: { title: string; count?: number }) {
  return (
    <>
      <Label
        display
        x={count === undefined ? 56 : 324}
        y={102}
        size={count === undefined ? 76 : 68}
        weight={670}
        color="white"
      >
        {title}
      </Label>
      {count !== undefined && (
        <g transform="translate(171 78)">
          <rect
            x="-115"
            y="-43"
            width="230"
            height="86"
            rx="43"
            fill={count === 3 ? 'white' : gold}
          />
          <Label x={0} y={20} size={55} weight={730} align="middle" color={ink}>
            {`${count} of 3`}
          </Label>
        </g>
      )}
    </>
  );
}

function BeforeMerge({ scene, frame }: SceneProps<RenewalScene>) {
  const { rows } = scene.data;
  const starts = (['first', 'second', 'third'] as const).map(
    (action) => actionFrames(scene, action)[0],
  );

  if (frame < starts[0]) {
    const [question] = actionFrames(scene, 'disappear');

    return (
      <>
        <Opening rows={rows} frame={frame} />
        <g opacity={progress(frame, question, question + 17)}>
          <Label x={70} y={516} size={46} color="white" weight={570}>
            Why did both disappear?
          </Label>
        </g>
      </>
    );
  }

  const shift = starts.slice(1).reduce((sum, start) => sum + progress(frame, start, start + 18), 0);

  return (
    <>
      <Heading title={scene.heading} />
      {rows.map((row, i) => {
        const age = frame - starts[i];
        if (age < 0) return null;

        const enter = progress(age, i === 0 ? 0 : 4, 17);
        const x = 640 + spacing * (i - shift / 2);

        return (
          <g key={row.renewal} transform={`translate(${x} 0)`}>
            <Link offset={0} matched reveal={progress(age, 21, 40)} />
            <g opacity={enter} transform={`translate(0 ${(1 - enter) * 30})`}>
              <Ticket row={row} lookup={row.stored} translate={0} />
            </g>
            <g opacity={progress(age, 14, 30)}>
              <Company customer={row.customer} id={row.stored} />
            </g>
          </g>
        );
      })}
    </>
  );
}

function RenewalSheet(props: SceneProps<RenewalScene>) {
  const { scene, frame } = props;
  const { stage, rows } = scene.data;

  if (stage === 'stored') return <BeforeMerge {...props} />;

  const since = (action: Action) => frame - (actionFrames(scene, action)[0] ?? Infinity);
  const refresh = stage === 'refresh';
  const primary = since('primary') >= 0;

  const test = stage === 'test';
  const mapped = test || since('map') >= 0;
  const wrong = since('wrong') >= 0;

  const scenario = wrong ? 'wrong' : mapped ? 'verified' : primary ? 'primary' : 'new';
  const { results, harbor, canal, count } = lookupRenewals(rows, scenario);

  const merge = refresh ? progress(frame, 13, 42) : 1;
  const reroute = progress(since('wrong'), 0, 32);
  const follow = progress(since('follow'), 12, 45);
  const showCount = since('matches') >= 0 || since('map') >= 34 || since('count') >= 0;

  const current = scene.cues.findLast(({ action }) => {
    if (!action || !headings[action]) return false;

    return since(action) >= (action === 'map' ? 34 : 0);
  });
  const title = current?.action && headings[current.action];

  return (
    <>
      <Heading title={title ?? scene.heading} count={showCount ? count : undefined} />
      {results.map((row, i) => {
        const mapAge = since('map') - i * 8;
        const translate = test ? 1 : progress(mapAge, 0, 18);
        const offset = [88, -88 + 378 * reroute, 0][i];

        const emphasis = i === 2 ? since('unchanged') : since('separate') - i * 18;
        const lift = progress(emphasis, 0, 10) - progress(emphasis, 13, 31);

        let reveal = refresh ? progress(since('matches'), 0, 18) : 1;
        if (primary && i === 0) reveal = progress(since('primary'), 0, 20);
        if (stage === 'map' && i < 2 && mapped) reveal = progress(mapAge, 10, 26);
        if (wrong && i === 1) reveal = 0.4 + 0.6 * progress(since('wrong'), 7, 23);

        return (
          <g key={row.renewal} transform={`translate(${640 + spacing * (i - 1)} 0)`}>
            {merge < 1 && i !== 2 && (
              <g opacity={1 - merge}>
                <Link offset={0} matched reveal={1} />
                <g
                  transform={`translate(${(1 - i) * 112 * merge} 502) scale(${1 - 0.3 * merge}) translate(0 -502)`}
                >
                  <Company customer={row.customer} id={row.stored} />
                </g>
              </g>
            )}

            <g opacity={i === 1 ? 1 : 1 - 0.7 * follow}>
              <Link
                offset={offset}
                matched={!!row.company}
                reveal={reveal}
                follow={i === 1 ? follow : 0}
              />
            </g>
            <g transform={`translate(0 ${-13 * lift})`}>
              <Ticket row={row} lookup={row.lookup} translate={i === 2 ? 0 : translate} />
            </g>
          </g>
        );
      })}

      <g transform="translate(440 0)" opacity={refresh ? progress(frame, 42, 74) : 1}>
        <Company {...harbor} merged />
      </g>
      <g transform="translate(1040 0)">
        <Company {...canal} />
      </g>
    </>
  );
}

export default {
  kind: 'custom',
  Component: (props) => (
    <>
      <RenewalSheet {...props} />
      <CaptionShade id={props.id} />
    </>
  ),
  background: 'grid',
  validate({ data }) {
    if (data.rows.length !== 3 || new Set(data.rows.map((row) => row.renewal)).size !== 3) {
      throw new Error('The merge example needs three distinct renewal rows.');
    }
  },
} satisfies SceneRenderer<RenewalScene>;
