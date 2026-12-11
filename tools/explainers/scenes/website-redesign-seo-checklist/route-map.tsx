import type { RouteScene } from '../../../../src/modules/blog/explainers/website-redesign-seo-checklist';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const blue = '#164dd0';
const ink = '#101a34';
const gold = '#ffb938';
const steps = {
  bookmark: ['hover', 'click'],
  service: ['move', 'keep'],
  strategy: ['audit', 'checks', 'review', 'section'],
  workshop: ['workshop', 'home', 'reject', 'remove'],
} as const;
type Action = (typeof steps)[keyof typeof steps][number];
type Routes = RouteScene['data']['routes'];
const actions: readonly Action[] = Object.values(steps).flat();

function Bookmarks({ routes, selected }: { routes: Routes; selected: number }) {
  return (
    <g>
      <rect x="40" y="54" width="500" height="508" rx="30" fill="#0b2666" opacity=".32" />
      <rect x="40" y="43" width="500" height="508" rx="30" fill="white" />
      <Label display x={70} y={103} size={46} weight={650}>
        Bookmarks
      </Label>
      {[435, 462, 489].map((x) => (
        <circle key={x} cx={x} cy="88" r="7" fill="#b3c3e6" />
      ))}
      {routes.map(({ source }, i) => {
        const active = selected === i;
        const fill = active ? 'white' : ink;
        return (
          <g key={source} transform={`translate(0 ${171 + 84 * i})`}>
            {active ? (
              <rect x="50" y="-38" width="480" height="76" rx="17" fill={blue} />
            ) : (
              <path d="M68 -42 H512" stroke="#e1e7f2" strokeWidth="2" />
            )}
            <path
              d="M77 -18 h21 a3 3 0 0 1 3 3 v34 l-13 -9 -14 9 v-34 a3 3 0 0 1 3 -3Z"
              fill={active ? 'white' : '#dce7ff'}
              stroke={active ? fill : blue}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <Label x={116} y={12} size={35} weight={570} color={fill}>
              {source}
            </Label>
          </g>
        );
      })}
    </g>
  );
}

// Only redirects have arrowheads. A stationary equals sign means the address stays put.
function Route({
  y,
  amount,
  label,
  path = 'M545 0 H738',
  end = 'arrow',
}: {
  y: number;
  amount: number;
  label: string;
  path?: string;
  end?: 'arrow' | 'stop' | 'join';
}) {
  if (!amount) return null;
  const stop = end === 'stop';
  const color = stop ? gold : 'white';
  return (
    <g transform={`translate(0 ${y})`}>
      <path
        d={path}
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="220"
        strokeDashoffset={220 * (1 - amount)}
      />
      <g opacity={Math.max(0, (amount - 0.72) / 0.28)}>
        {end === 'arrow' && <path d="M729 -14 L751 0 L729 14Z" fill={color} />}
        {stop && <path d="M738 -12 v24" stroke={color} strokeWidth="8" strokeLinecap="round" />}
      </g>
      {end === 'join' ? (
        <g opacity={Math.min(1, amount * 2)}>
          <rect x="566" y="-20" width="94" height="40" rx="12" fill="white" />
          <Label x={613} y={11} size={31} color={blue} align="middle" weight={700}>
            {label}
          </Label>
        </g>
      ) : (
        <Label x={640} y={-15} size={32} color="white" align="middle" weight={650}>
          {label}
        </Label>
      )}
    </g>
  );
}

function ServicePage({ routes, move, keep }: { routes: Routes; move: number; keep: number }) {
  return (
    <>
      <Route y={171} amount={move} label={`Move · ${routes[0].status}`} />
      <g opacity={Math.max(0, 3 * move - 2)}>
        <rect x="760" y="135" width="480" height={72 + 240 * (1 - keep)} rx="20" fill="white" />
        <Label x={1000} y={184} size={39} align="middle" weight={630}>
          {routes[0].destination}
        </Label>
        {keep < 1 && (
          <g opacity={Math.max(0, 1 - 4 * keep)}>
            <Label x={1000} y={507} size={34} align="middle" color="white">
              One permanent redirect
            </Label>
            <path d="M760 211 H1240" stroke="#dfe4ee" strokeWidth="3" />
            <Label display x={793} y={301} size={58} weight={650}>
              {'Website\ndesign'}
            </Label>
            <rect x="795" y="387" width="99" height="19" rx="9" fill={blue} />
            <g transform="translate(1040 263)" stroke={blue} strokeWidth="5" strokeLinejoin="round">
              <rect width="166" height="134" rx="14" fill="#e1e9ff" />
              <path d="M0 30 H166 M20 15 H32 M43 15 H55" />
              <circle cx="116" cy="61" r="16" fill={gold} stroke="none" />
              <path d="M18 114 L65 57 L105 103 L130 81 L150 114Z" fill={blue} />
            </g>
          </g>
        )}
      </g>
      <g opacity={Math.max(0, 3 * keep - 2)}>
        <Label
          x={646}
          y={249}
          size={32}
          weight={650}
          color="white"
          align="middle"
        >{`Keep · ${routes[1].status}`}</Label>
        <path d="M627 264 h38 M627 277 h38" stroke="white" strokeWidth="6" strokeLinecap="round" />
        <rect x="760" y="219" width="480" height="72" rx="20" fill="white" />
        <Label x={1000} y={268} size={39} align="middle" weight={630}>
          {routes[1].destination}
        </Label>
      </g>
    </>
  );
}

function RouteMap({ scene, frame }: SceneProps<RouteScene>) {
  const { step, routes } = scene.data;
  // Each chapter can be opened cold. Earlier routes are already drawn on its first frame.

  const at = (action: Action) =>
    actionFrames(scene, action)[0] ??
    (actions.indexOf(action) < actions.indexOf(steps[step][0]) ? -Infinity : Infinity);
  const show = (action: Action, delay = 0, duration = 16) => {
    const from = at(action) + delay;
    if (frame <= from) return 0;
    if (frame >= from + duration) return 1;
    return progress(frame, from, from + duration);
  };

  const opening = step === 'bookmark';
  const hover = show('hover', 0, 34);
  const click = show('click', 6);
  const move = show('move', 0, 38);
  const keep = show('keep', 0, 25);
  const audit = show('audit', 12, 32);
  const review = show('review', 8, 36);
  const reject = show('reject');
  const remove = show('remove', 0, 25);
  const selected = [
    at('move'),
    at('keep'),
    at('audit'),
    at('review'),
    at('workshop'),
  ].findLastIndex((start) => frame >= start);

  return (
    <>
      <Bookmarks routes={routes} selected={opening && hover > 0.5 ? 0 : selected} />
      {opening ? (
        <>
          <Label x={625} y={133} size={33} color="white">
            Fictional studio
          </Label>
          <Label display x={618} y={256} size={99} weight={630} color="white">
            {scene.heading}
          </Label>
          <path
            d="M626 373 Q870 361 1125 376"
            fill="none"
            stroke={gold}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray="530"
            strokeDashoffset={530 * (1 - progress(frame, 4, 30))}
          />
          <g transform={`translate(${509 - 123 * hover} ${299 - 110 * hover})`} opacity={hover}>
            <circle
              r={8 + 48 * click}
              stroke="white"
              strokeWidth="5"
              fill="none"
              opacity={click ? 1 - click : 0}
            />
            <path
              d="M0 0 L14 73 L30 54 L47 84 L62 76 L45 46 L70 43Z"
              stroke={ink}
              strokeWidth="5"
              strokeLinejoin="round"
              fill="white"
              transform={`scale(${1 - 0.19 * Math.sin(click * Math.PI)})`}
            />
          </g>
        </>
      ) : (
        <>
          <Label display x={760} y={99} size={49} weight={650} color="white">
            {scene.heading}
          </Label>
          <Label x={1238} y={98} size={28} align="end" color="white">
            Fictional studio
          </Label>
          <ServicePage routes={routes} move={move} keep={keep} />
          <Route
            y={339}
            amount={audit}
            label={String(routes[2].status)}
            path="M545 0 H659 C697 0 679 42 713 42 H738"
            end="join"
          />
          <Route
            y={423}
            amount={review}
            label={String(routes[3].status)}
            path="M545 0 H659 C697 0 679 -42 713 -42"
            end="join"
          />
          <g opacity={Math.max(0, 3 * audit - 2)}>
            <path d="M729 367 L751 381 L729 395Z" fill="white" />
            <rect x="760" y="303" width="480" height="156" rx="20" fill="white" />
            <Label x={1000} y={345} size={38} align="middle" weight={630}>
              {routes[2].destination}
            </Label>
            <path d="M783 360 H1217" stroke="#dfe4ee" strokeWidth="2" />
            <g opacity={show('checks')}>
              <path
                d="M794 383 l8 8 15 -17"
                stroke={blue}
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              <Label x={838} y={396} size={32}>
                Audit · Broken links
              </Label>
            </g>
            <g opacity={show('section', 12)}>
              <path
                d="M794 426 l8 8 15 -17"
                stroke={blue}
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              <Label x={838} y={438} size={32}>
                Review · Checkout exits
              </Label>
            </g>
          </g>
          <g opacity={review}>
            <Label display x={613} y={393} size={35} weight={650} color="white" align="middle">
              Merge
            </Label>
          </g>
          <g opacity={show('workshop')}>
            <rect x="760" y="471" width="480" height="72" rx="20" fill={remove ? gold : 'white'} />
            <Label x={1000} y={520} size={37} align="middle" weight={630}>
              {remove
                ? `${routes[4].status} · Page not found`
                : reject
                  ? 'No workshop here'
                  : show('home')
                    ? 'Homepage?'
                    : 'No replacement'}
            </Label>
          </g>
          {remove === 0 && (
            <g opacity={show('home')}>
              <path d="M545 507 H736" stroke="white" strokeWidth="6" strokeDasharray="10 10" />
              <circle cx="644" cy="507" r="36" fill={reject ? gold : 'white'} />
              {reject ? (
                <path
                  d="M630 493 l28 28 m0 -28 l-28 28"
                  stroke={ink}
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              ) : (
                <Label display x={644} y={525} align="middle" size={55} weight={700}>
                  ?
                </Label>
              )}
            </g>
          )}
          <Route y={507} amount={remove} label="Remove" end="stop" />
        </>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: RouteMap,
  background: 'grid',
  validate(scene) {
    const { routes, step } = scene.data;
    const actions = scene.cues.flatMap((cue) => (cue.action ? [cue.action] : []));
    if (
      routes.length !== 5 ||
      routes[2].destination !== routes[3].destination ||
      actions.join() !== steps[step].join()
    ) {
      throw new Error(
        'The map needs five bookmarks, a shared strategy page and ordered route cues.',
      );
    }
  },
} satisfies SceneRenderer<RouteScene>;
