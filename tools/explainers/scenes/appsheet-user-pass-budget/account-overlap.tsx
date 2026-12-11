import type { PassScene } from '../../../../src/modules/blog/explainers/appsheet-user-pass-budget';
import {
  busyMonth,
  combinedPasses,
  separatePasses,
} from '../../../../src/modules/blog/utils/appsheet-user-pass-budget';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const { intake, status, other, pool } = busyMonth;
const perToken = 5;
const sum = `${intake} + ${status} + ${other} = ${separatePasses}`;
const ink = '#101a34';
const blue = '#154dd3';
const gold = '#ffbf47';
const paper = '#f4f7ff';
const muted = '#425477';
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function Pool({
  total,
  reserved,
  settled,
  id,
}: {
  total: number;
  reserved: boolean;
  settled: boolean;
  id: string;
}) {
  const base = 462;
  const level = (count: number) => base - count * 2.6;
  const limit = level(pool);
  const over = total > pool;
  const difference = total - pool;
  const balance =
    difference === 0 ? 'Exact fit' : over ? `${difference} over` : `${-difference} left`;
  return (
    <>
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="#1858e5" />
          <stop offset="1" stopColor="#092c88" />
        </linearGradient>
      </defs>
      <rect x="852" width="428" height="720" fill={`url(#${id})`} />
      <rect x="902" y={level(150)} width="56" height={150 * 2.6} fill="#082974" />
      {Array.from({ length: 16 }, (_, i) => (
        <path
          key={i}
          d={`M897 ${level(i * 10)} h${i % 5 === 0 ? -16 : -9}`}
          stroke="#aecaff"
          strokeWidth="3"
        />
      ))}
      <rect
        x="902"
        y={level(Math.min(pool, total))}
        width="56"
        height={Math.min(pool, total) * 2.6}
        fill="white"
      />
      {over && <rect x="902" y={level(total)} width="56" height={difference * 2.6} fill={gold} />}
      <rect x="902" y={level(other)} width="56" height={other * 2.6} fill="#8de2ff" />
      <path d={`M877 ${limit} H1245`} stroke={ink} strokeWidth="9" />
      <path d={`M877 ${limit} H1245`} stroke="white" strokeWidth="4" />
      <Label x={1109} y={limit - 23} size={43} weight={680} align="middle" color="white">
        {`${pool} limit`}
      </Label>
      <Label display x={1109} y={296} size={126} weight={650} align="middle" color="white">
        {String(total)}
      </Label>
      <Label x={1109} y={347} size={39} align="middle" color="white">
        {reserved ? 'reserved' : 'passes'}
      </Label>
      {settled && (
        <Label
          display
          x={1109}
          y={429}
          size={52}
          align="middle"
          color={over ? gold : 'white'}
          weight={680}
        >
          {balance}
        </Label>
      )}
      <rect x="902" y="498" width="32" height="27" fill="#8de2ff" />
      <Label x={956} y={525} size={37} color="white" weight={620}>
        {`Other apps +${other}`}
      </Label>
    </>
  );
}

function Token({ x, y, ring, scale = 1 }: { x: number; y: number; ring: boolean; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {ring ? (
        <circle r="21" fill="none" stroke={ink} strokeWidth="5" />
      ) : (
        <circle r="15" fill={blue} />
      )}
    </g>
  );
}

function Question({ frame, heading }: { frame: number; heading: string }) {
  return (
    <>
      <Label display x={52} y={170} size={74} weight={600}>
        One app. Same counts.
      </Label>
      <Label display x={48} y={269} size={91} weight={690} color={blue}>
        {heading}
      </Label>
      {[false, true].map((ring) => {
        const x = ring ? 592 : 186;
        const slide = progress(frame, ring ? 8 : 0, ring ? 32 : 24);
        return (
          <g key={String(ring)} transform={`translate(${x} ${396 + 23 * (1 - slide)})`}>
            {[3, 2, 1, 0].map((i) => (
              <g key={i} opacity={1 - i * 0.26}>
                <circle r="54" cx={i * 26 * slide} cy="0" fill={paper} />
                <Token x={i * 26 * slide} y={0} ring={ring} scale={ring ? 2.3 : 3.5} />
              </g>
            ))}
            <Label x={39} y={130} size={52} weight={650} align="middle" display>
              {ring ? `${status} status` : `${intake} intake`}
            </Label>
          </g>
        );
      })}
    </>
  );
}

type Moment = (action: NonNullable<PassScene['cues'][number]['action']>) => number;

function Rules({ frame, at }: { frame: number; at: Moment }) {
  const repeat = progress(frame, at('reopen'), at('reopen') + 22);
  return (
    <>
      <Label x={53} y={226} size={35} color={muted}>
        Workspace-managed · Core or Enterprise Plus
      </Label>
      <path d="M55 276 H791" stroke="#bccbea" strokeWidth="3" />
      {frame < at('reserve') ? (
        <g transform={`translate(0 ${(1 - progress(frame, 0, 20)) * 20})`}>
          <Label x={53} y={399} size={94} display weight={660} color={blue}>
            {`${pool} User Passes`}
          </Label>
          <Label x={53} y={487} size={47}>
            for the whole shop
          </Label>
        </g>
      ) : (
        <Label x={53} y={361} size={57} display weight={650} color={blue}>
          {frame < at('open')
            ? `${pool} − ${other} = ${pool - other} remaining`
            : '1 pass per account per app'}
        </Label>
      )}
      {frame < at('reopen') ? (
        <g opacity={progress(frame, at('eligible'), at('eligible') + 15)}>
          <Label x={53} y={449} size={42} weight={640}>
            Eligible signed-in external accounts
          </Label>
          <Label x={53} y={513} size={36} color={muted}>
            Confirm eligibility with your admin.
          </Label>
        </g>
      ) : (
        <>
          <g
            transform={`translate(87 467) rotate(${(repeat - 1) * 270})`}
            stroke={blue}
            fill="none"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M-26 -9 A28 28 0 1 1 -23 16 M-26 -32 V-7 H-2" />
          </g>
          <Label x={145} y={448} size={39}>
            Same account reopens
          </Label>
          <Label x={145} y={503} size={39}>
            the same app
          </Label>
          <Label display x={695} y={489} size={93} weight={670} align="middle" color={blue}>
            +0
          </Label>
        </>
      )}
    </>
  );
}

// Rings are status accounts. A ring around a disc is one group doing both jobs.
// Fill columns top to bottom, so going from 15 to 20 only moves the fourth ring.
function position(ring: boolean, i: number, shared: number) {
  const matches = shared / perToken;
  const columns = Math.ceil(matches / 2);
  const left = 76 + columns * 30;
  const last = left + (intake / perToken / 2 - 1) * 52;
  const offset = Math.floor(i / 2) * 52;
  if (!ring) return left + offset;
  const firstRing = i < matches ? last - (columns - 1) * 52 : last + 84;
  return firstRing + offset;
}

function Accounts({
  from,
  to,
  movement,
  intakeProgress,
  statusProgress,
  shared,
  equation,
}: {
  from: number;
  to: number;
  movement: number;
  intakeProgress: number;
  statusProgress: number;
  shared: number | null;
  equation: string;
}) {
  return (
    <>
      {[false, true].map((ring) => {
        const amount = ring ? status : intake;
        const x = ring ? 555 : 76;
        const reveal = ring ? statusProgress : intakeProgress;
        return (
          <g key={String(ring)}>
            <g opacity={Math.min(1, reveal * 3)}>
              <Token x={x} y={221} ring={ring} />
              <Label x={x + 41} y={237} size={48} weight={660} display>
                {`${ring ? 'Status' : 'Intake'}  ${amount}`}
              </Label>
            </g>
            {Array.from({ length: amount / perToken }, (_, i) => {
              const start = position(ring, i, from);
              const end = position(ring, i, to);
              const flight = Math.abs(end - start) > 100 ? Math.sin(movement * Math.PI) : 0;
              const y = i % 2 === 0 ? 292 - 18 * flight : 349 + 18 * flight;
              const scale = Math.max(0, Math.min(1, (amount / perToken) * reveal - i));
              return (
                <Token key={i} x={mix(start, end, movement)} y={y} scale={scale} ring={ring} />
              );
            })}
          </g>
        );
      })}
      <Label x={53} y={434} size={36} color={muted}>
        {`1 token = ${perToken} accounts`}
      </Label>
      {shared !== null && (
        <>
          <Token x={526} y={422} ring={false} />
          <Token x={526} y={422} ring />
          <Label x={565} y={435} size={42} weight={680} color={blue}>{`${shared} shared`}</Label>
        </>
      )}
      <Label display x={51} y={535} size={68} weight={650} color={blue}>
        {equation}
      </Label>
    </>
  );
}

function Check({ frame, at }: { frame: number; at: Moment }) {
  const join = progress(frame, 6, 31);
  return (
    <>
      <path
        d={`M273 306 h${join * 302}`}
        fill="none"
        stroke={blue}
        strokeWidth="6"
        strokeDasharray="12 10"
      />
      {['Intake', 'Status'].map((label, index) => (
        <g key={label} transform={`translate(${index === 0 ? 53 : 531} 0)`}>
          <Label x={130} y={232} size={39} align="middle">
            {label}
          </Label>
          <rect
            y="260"
            width="260"
            height="92"
            rx="17"
            fill="white"
            stroke="#aec3ec"
            strokeWidth="3"
          />
          <Label x={130} y={328} size={58} weight={670} color={blue} align="middle">
            A17
          </Label>
        </g>
      ))}
      <g opacity={progress(frame, 24, 36)}>
        <circle cx="422" cy="306" r="35" fill={blue} />
        <path
          d="M406 305 l11 11 21 -23"
          stroke="white"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g opacity={progress(frame, at('test'), at('test') + 15)}>
        <Label display x={53} y={455} size={51} weight={650} color={blue}>
          Test your busiest credible month
        </Label>
        <Label x={53} y={520} size={44}>
          before choosing a design.
        </Label>
      </g>
    </>
  );
}

function AccountOverlap({ scene, frame, id }: SceneProps<PassScene>) {
  const { data } = scene;
  const at: Moment = (action) => actionFrames(scene, action)[0] ?? Infinity;
  const predict = frame >= at('predict');
  let total: number;
  // A passing value on the gauge isn't a forecast. Only label settled outcomes.
  let settled = true;
  let content;
  if (data.view === 'question') {
    const compare = at('compare') + 32;
    const slide = progress(frame, compare, compare + 24);
    total = Math.round(mix(combinedPasses(40), combinedPasses(15), slide));
    settled = slide === 0 || slide === 1;
    content = <Question frame={frame} heading={scene.heading} />;
  } else if (data.view === 'rules') {
    total = other;
    content = <Rules frame={frame} at={at} />;
  } else if (data.view === 'check') {
    total = pool;
    content = <Check frame={frame} at={at} />;
  } else if (data.view === 'split') {
    const first = progress(frame, 24, 60);
    const second = progress(frame, at('status'), at('status') + 24);
    total = other + Math.round((first * intake + second * status) / perToken) * perToken;
    settled = frame >= at('sum');
    content = (
      <Accounts
        from={0}
        to={0}
        movement={0}
        intakeProgress={first}
        statusProgress={second}
        shared={null}
        equation={frame >= at('sum') ? sum : ''}
      />
    );
  } else {
    const { from, to } = data;
    const move = at('move');
    const end = move + (from > to ? 24 : 36);
    const movement = progress(frame, move, end);
    settled = frame < move || frame >= end;
    // Move the rings first. Advance the total as they settle over the intake tokens.
    const change = progress(frame, move + 7, end);
    const shared = Math.round(mix(from, to, change) / perToken) * perToken;
    total = combinedPasses(shared);
    const joining = from === 0 && frame < move;
    let equation = `${separatePasses} − ${shared} = ${total}`;
    if (joining) equation = frame < at('once') ? sum : 'Count each match once';
    content = (
      <Accounts
        from={from}
        to={to}
        movement={movement}
        intakeProgress={1}
        statusProgress={1}
        shared={joining ? null : shared}
        equation={equation}
      />
    );
  }

  return (
    <>
      <rect width="1280" height="720" fill={paper} />
      <path d="M55 41 h48 v11 a6 6 0 0 0 0 12 v11 H55 V64 a6 6 0 0 0 0 -12 Z" fill={blue} />
      <path d="M87 43 V74" stroke="white" strokeWidth="3" strokeDasharray="5 4" />
      <Label x={119} y={69} size={32} weight={660} color={blue}>
        AppSheet User Pass
      </Label>
      <Label x={798} y={69} size={30} align="end" color={muted}>
        Fictional repair shop
      </Label>
      {data.view !== 'question' && (
        <Label x={52} y={156} size={predict ? 62 : 73} display weight={660}>
          {predict ? 'How many more matches?' : scene.heading}
        </Label>
      )}
      {content}
      <Pool total={total} settled={settled} reserved={data.view === 'rules'} id={id + '-pool'} />
    </>
  );
}

export default {
  kind: 'custom',
  Component: AccountOverlap,
  validate(scene) {
    const { data } = scene;
    if (data.view === 'combined') {
      for (const value of [data.from, data.to]) {
        combinedPasses(value);
        if (value % perToken !== 0) throw new Error('Each token represents five accounts.');
      }
      if (actionFrames(scene, 'move').length !== 1)
        throw new Error('Mark the overlap change once.');
    }
  },
} satisfies SceneRenderer<PassScene>;
