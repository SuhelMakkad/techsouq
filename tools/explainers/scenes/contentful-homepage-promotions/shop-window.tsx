import { actionFrames, type CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const actions = {
  plan: ['dates'],
  withdraw: ['remove', 'swap', 'guess'],
  sunday: ['reveal', 'hold'],
  repair: ['approve'],
  split: ['divide', 'restore'],
} as const;

type View = keyof typeof actions;
type Shop = CustomScene<{ view: View }, (typeof actions)[View][number]>;

const ink = '#101a34';
const gold = '#ffbb3e';
const blue = '#184dd5';

function Bike() {
  return (
    <g fill="none" stroke="white" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={-39} cy={8} r={21} />
      <circle cx={39} cy={8} r={21} />
      <path d="M-39 8 -15 -22 0 8H-39 M0 8 24 -20 -15 -22 M39 8 20 -32H34 M-18 -28H-6" />
    </g>
  );
}

function PriceTag() {
  return (
    <g transform="rotate(-16)" fill="none" stroke={ink} strokeWidth={4} strokeLinecap="round">
      <path d="M-44 -9 -24 -26H36Q43 -26 43 -19V19Q43 26 36 26H-24L-44 9Z" />
      <circle cx={-24} cy={0} r={4} fill={ink} />
      <path d="M0 -8H25M0 8H17" />
    </g>
  );
}

function Banner({ bikes, hidden = false }: { bikes: boolean; hidden?: boolean }) {
  return (
    <>
      <rect
        x={-119}
        y={-74}
        width={238}
        height={148}
        rx={15}
        fill={hidden ? ink : bikes ? blue : gold}
      />
      {hidden ? (
        <Label x={0} y={29} size={90} color="white" display align="middle">
          ?
        </Label>
      ) : (
        <>
          <g transform="translate(0 -30)">{bikes ? <Bike /> : <PriceTag />}</g>
          <Label x={0} y={54} size={53} align="middle" color={bikes ? 'white' : ink} display>
            {bikes ? 'Bikes' : 'Sale'}
          </Label>
        </>
      )}
    </>
  );
}

function WindowCard({
  day,
  flip,
  removed,
  mask,
  demo,
}: {
  day: string;
  flip: number;
  removed: number;
  mask: number;
  demo: boolean;
}) {
  const scale = Math.abs(1 - 2 * flip) * Math.abs(1 - 2 * mask);

  return (
    <>
      <Label x={0} y={170} size={41} align="middle" color="white">
        {day}
      </Label>
      <g opacity={1 - 0.82 * removed}>
        <rect x={-132} y={201} width={264} height={258} rx={24} fill={ink} opacity={0.42} />
        <rect x={-132} y={192} width={264} height={258} rx={24} fill="white" />

        <g transform={`translate(0 279) scale(1 ${scale})`}>
          <Banner bikes={flip >= 0.5} hidden={mask >= 0.5} />
        </g>

        <Label x={0} y={417} size={45} align="middle" weight={650}>
          {demo ? 'Demo' : 'Repairs'}
        </Label>
      </g>
      {removed > 0 && (
        <g transform={`translate(0 321) scale(${removed})`}>
          <path
            d="M-73 -73 73 73M73 -73 -73 73"
            stroke="white"
            strokeWidth={15}
            strokeLinecap="round"
          />
        </g>
      )}
    </>
  );
}

function Sections({ scene, frame }: SceneProps<Shop>) {
  const [divide] = actionFrames(scene, 'divide');
  const [restore] = actionFrames(scene, 'restore');
  const gap = progress(frame, divide, divide + 23);
  const swap = progress(frame, restore + 12, restore + 35);

  return (
    <>
      <Label x={640} y={94} size={76} color="white" display align="middle">
        {scene.heading}
      </Label>
      <g transform="translate(380 247)">
        <rect x={-248} y={-98} width={496} height={196} fill="white" rx={26} />
        <rect x={-234} y={-84} width={468} height={168} fill={blue} rx={18} />
        <g transform="translate(-122 0) scale(1.25)">
          <Bike />
        </g>
        <Label x={-6} y={24} size={76} color="white" display>
          Bikes
        </Label>

        <g transform={`translate(0 ${151 + gap * 46})`}>
          <rect x={-248} y={-80} width={496} height={160} fill="white" rx={26} />
          <g transform={`scale(1 ${Math.abs(1 - 2 * swap)})`}>
            <Label x={0} y={22} size={72} align="middle" display>
              {swap < 0.5 ? 'Demo' : 'Repairs'}
            </Label>
          </g>
        </g>
      </g>
      <g opacity={gap}>
        <path
          d="M727 248H660L683 225M660 248 683 271M727 444H660L683 421M660 444 683 467"
          stroke="white"
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Label x={762} y={229} size={47} color="white" weight={700}>
          Sales
        </Label>
        <Label x={762} y={287} size={42} color="white">
          No change
        </Label>
        <Label x={762} y={426} size={47} color="white" weight={700}>
          Workshop
        </Label>
        <Label x={762} y={484} size={42} color="white">
          {swap < 0.5 ? 'Saturday' : 'Sunday'}
        </Label>
      </g>
    </>
  );
}

function Calendar(props: SceneProps<Shop>) {
  const { scene, frame } = props;
  const { view } = scene.data;
  if (view === 'split') return <Sections {...props} />;

  function motion(action: NonNullable<Shop['cues'][number]['action']>, delay = 0, duration = 18) {
    const [start] = actionFrames(scene, action);
    return progress(frame, start + delay, start + delay + duration);
  }

  const removed = view === 'plan' ? 0 : view === 'withdraw' ? motion('remove', 4) : 1;
  const saturday = view === 'plan' ? 0 : view === 'withdraw' ? motion('swap', 46) : 1;
  const sunday = view === 'repair' ? motion('approve', 66) : 0;
  const mask =
    view === 'withdraw' ? motion('guess', 22) : view === 'sunday' ? 1 - motion('reveal') : 0;

  const note = {
    plan:
      frame < actionFrames(scene, 'dates')[0]
        ? 'Each page sets both banners'
        : 'Friday starts the sale. Monday ends it.',
    withdraw: saturday > 0.5 ? 'Saturday fixed. What about Sunday?' : 'Keep both workshop pages',
    sunday:
      view === 'sunday' && motion('hold') > 0
        ? 'No Monday reset. Sale stays up.'
        : 'Check the top banner',
    repair: 'Get both edits approved in time',
  }[view];

  return (
    <>
      <Label x={640} y={92} size={76} color="white" display align="middle">
        {scene.heading}
      </Label>
      {['Friday', 'Saturday', 'Sunday', 'Monday'].map((day, index) => (
        <g key={day} transform={`translate(${202 + 292 * index} 0)`}>
          <WindowCard
            day={day}
            flip={[0, saturday, sunday, 1][index]}
            removed={index === 0 || index === 3 ? removed : 0}
            mask={index === 2 ? mask : 0}
            demo={index === 1}
          />
        </g>
      ))}
      <Label x={640} y={535} size={45} color="white" align="middle">
        {note}
      </Label>
    </>
  );
}

function ShopWindow(props: SceneProps<Shop>) {
  // The player can mount adjoining chapters together at a cut.
  const gradient = `shop-${props.scene.data.view}-${props.id}`;

  return (
    <>
      <defs>
        <radialGradient id={gradient} cx="72%" cy="22%" r="92%">
          <stop stopColor="#3172fa" />
          <stop offset="0.65" stopColor="#154dd3" />
          <stop offset="1" stopColor="#10378f" />
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${gradient})`} />
      <Calendar {...props} />
    </>
  );
}

export default {
  kind: 'custom',
  Component: ShopWindow,
  validate(scene) {
    const expected = actions[scene.data.view];
    const cues = scene.cues.flatMap((cue) => (cue.action ? [cue.action] : []));

    if (!expected || expected.join() !== cues.join()) {
      throw new Error('Check the shop calendar actions against the selected view.');
    }
  },
} satisfies SceneRenderer<Shop>;
