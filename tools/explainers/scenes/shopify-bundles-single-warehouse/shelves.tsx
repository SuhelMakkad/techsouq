import type { Shelves } from '../../../../src/modules/blog/explainers/shopify-bundles-single-warehouse';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import {
  kitCount,
  kitStock,
  order,
  pooled,
} from '../../../../src/modules/blog/utils/gift-kit-stock';
import { Cup, Sleeve } from '../../components/gift-kit';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const gold = '#ffcb61';
const navy = '#101e48';
const east = 292;
const west = 988;
const eastSlot = east + 156;
const westSlot = west - 108;

function Rack({
  x,
  name,
  stock,
  showKits,
  focus,
}: {
  x: number;
  name: string;
  stock: typeof pooled;
  showKits: boolean;
  focus: boolean;
}) {
  const kits = kitCount(stock);
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="-255" y="181" width="510" height="364" rx="16" fill="#062567" />
      <rect x="-255" y="171" width="510" height="365" rx="16" fill={navy} />
      <rect x="-239" y="242" width="478" height="202" fill="#d8e9ff" />
      {[-180, -120, -60, 0, 60, 120, 180].map((line) => (
        <path key={line} d={`M${line} 242v178`} stroke="#bed6f8" strokeWidth="3" />
      ))}
      <path d="M-239 242H239V262H-239Z" fill="#1c4488" fillOpacity=".12" />
      <path d="M-224 420H224L245 445H-245Z" fill="#95b6ed" />
      {[-247, 247].map((side) => (
        <path
          key={side}
          d={`M${side} 253v184`}
          stroke="#698ecb"
          strokeWidth="5"
          strokeDasharray="8 15"
        />
      ))}
      <rect x="-260" y="441" width="520" height="16" rx="3" fill="#94baff" />
      <path d="M-258 445H258" stroke="#ccddff" strokeWidth="6" />
      <rect x="-254" y="171" width="508" height="70" rx="12" fill={focus ? gold : '#f7faff'} />
      <path
        d="M-221 220V200L-200 188L-179 200V220ZM-211 220V205H-189V220"
        fill="none"
        stroke={navy}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <Label display x={-157} y={222} size={48} weight={700}>
        {name}
      </Label>
      {showKits && (
        <Label display x={220} y={222} size={48} align="end" weight={700} color="#1144b9">
          {`${kits} kit${kits === 1 ? '' : 's'}`}
        </Label>
      )}
      <Label x={0} y={513} size={43} align="middle" color="white">
        {`${stock.cups} cups · ${stock.sleeves} sleeves`}
      </Label>
    </g>
  );
}

// Each column holds one sleeve. The cup that can cross the aisle is drawn
// separately, so it never appears on both shelves or disappears in transit.
function Pair({
  x,
  wrap,
  single = false,
  locked = false,
  missing = false,
  donor = false,
}: {
  x: number;
  wrap: number;
  single?: boolean;
  locked?: boolean;
  missing?: boolean;
  donor?: boolean;
}) {
  const spread = 31 + (1 - wrap) * 3;
  return (
    <g transform={`translate(${x} 0)`}>
      <ellipse cy={433 - 11 * wrap} rx={67} ry={7} fill="#294b91" opacity=".32" />
      <g opacity={1 - wrap}>
        <path d="M-71 337H71L77 349H-77Z" fill="#95b6ed" />
        <rect x="-77" y="349" width="154" height="9" rx="2" fill="#698ecb" />
      </g>
      {missing && (
        <g transform="translate(39 312)">
          <rect
            x="-32"
            y="-41"
            width="68"
            height="80"
            rx="13"
            fill="#fff5db"
            stroke="#9e5300"
            strokeWidth="4"
            strokeDasharray="8 5"
          />
          <Label x={1} y={16} size={50} weight={700} color="#834505" align="middle">
            ?
          </Label>
        </g>
      )}
      {[-1, 1].map((side) => {
        if (single && side === (donor ? -1 : 1)) return null;
        return (
          <g
            key={side}
            transform={`translate(${side * spread} ${311 + 38 * wrap}) scale(${0.86 + 0.09 * wrap})`}
          >
            <Cup left={side === -1} />
          </g>
        );
      })}
      <g transform={`translate(0 ${418 - 23 * wrap})`}>
        <Sleeve wrap={wrap} locked={locked} />
      </g>
    </g>
  );
}

function WarehouseShot({ scene, frame }: SceneProps<Shelves>) {
  const { shot } = scene.data;
  const [westCue] = actionFrames(scene, 'west');
  const [pool] = actionFrames(scene, 'pool');
  const [estimate] = actionFrames(scene, 'estimate');
  const [target] = actionFrames(scene, 'target');
  const [missing] = actionFrames(scene, 'missing');
  const [predict] = actionFrames(scene, 'predict');
  const [send] = actionFrames(scene, 'send');
  const [receive] = actionFrames(scene, 'receive');
  const [route] = actionFrames(scene, 'route');
  const [block] = actionFrames(scene, 'block');
  const count = shot === 'count';
  const pack = shot === 'pack';
  const transfer = shot === 'transfer';
  const rewind = shot === 'rewind';

  // Rewind follows the same path in reverse before changing West's policy.
  const leave = rewind
    ? 1 - progress(frame, 18, 33)
    : transfer
      ? progress(frame, send, send + 35)
      : 0;
  const arrive = rewind
    ? 1 - progress(frame, 6, 18)
    : transfer
      ? progress(frame, receive + 6, receive + 36)
      : 0;
  const reset = rewind && leave === 0;
  const stage = arrive === 1 ? 'received' : leave > 0 ? 'incoming' : 'before';
  const stock = kitStock(reset ? 2 : 1, stage);
  const inAisle = stock.incoming > 0;
  const received = stage === 'received';
  const assembly = count ? 0 : pack ? progress(frame, 5, 36) : 1;
  const eastWrap = rewind
    ? 1 - progress(frame, 0, 6)
    : received
      ? progress(frame, receive + 36, receive + 56)
      : 0;
  const westWrap = rewind
    ? progress(frame, 33, 48)
    : transfer
      ? 1 - progress(frame, send - 16, send)
      : assembly;
  const highlightWest =
    (count && frame >= westCue && frame < pool) ||
    (pack && frame >= predict) ||
    (transfer && stage === 'before') ||
    reset;
  const highlightEast =
    (count && frame < westCue) ||
    (pack && frame >= target && frame < predict) ||
    (transfer && received);

  let title = scene.heading;
  let subtitle = '';
  if (count) {
    subtitle = 'Fictional shop · 2 cups + 1 sleeve per kit';
    if (frame >= pool) {
      title =
        frame < estimate
          ? `${pooled.cups} cups + ${pooled.sleeves} sleeves`
          : `${kitCount(pooled)} kits pooled`;
      subtitle =
        frame < estimate
          ? `Pooled stock · ${pooled.cups} cups make ${Math.floor(pooled.cups / 2)} pairs`
          : `${Math.floor(pooled.cups / 2)} pairs and ${pooled.sleeves} sleeves`;
    }
  } else if (pack) {
    if (frame >= 48) {
      const limit = Math.max(kitCount(stock.east), kitCount(stock.west));
      subtitle = `One warehouse can make at most ${limit}`;
    }
    if (frame >= target) subtitle = `East needs ${order.cups} cups and ${order.sleeves} sleeves`;
    if (frame >= missing) subtitle = `East is ${order.cups - stock.east.cups} cup short`;
    if (frame >= predict) title = 'Can West spare a cup?';
  } else if (transfer) {
    if (frame > 33) subtitle = `West can spare ${stock.spareCups} cups · Send 1`;
    if (inAisle) {
      title = `${stock.incoming} cup Incoming`;
      subtitle = `Only ${stock.east.cups} cups are Available at East`;
    }
    if (received) {
      title = `${stock.east.cups} cups Available at East`;
      subtitle = `East can make ${kitCount(stock.east)} kits · West can make ${kitCount(stock.west)}`;
    }
    if (frame >= route) {
      title = 'Before promising all 3';
      subtitle = 'Check shipping to the address and routing to East';
    }
  } else {
    if (!reset) title = 'Rewind the transfer';
    if (frame >= block && !stock.allowed) {
      title = 'Transfer blocked';
      subtitle = `West needs all ${stock.protectedStock.cups} cups for 2 kits`;
    }
  }

  // Move from the open West sleeve, wait in the aisle, then fill East's gap.
  const from = westSlot - 34 + 3 * westWrap;
  const to = eastSlot + 34 - 3 * eastWrap;
  const x = from + (640 - from) * leave + (to - 640) * arrive;
  const y = 311 + 38 * (westWrap + eastWrap) - 30 * (leave - arrive);
  const combine = count ? progress(frame, pool, pool + 18) : 0;
  return (
    <>
      <Label display x={640} y={81} align="middle" size={77} color="white" weight={650}>
        {title}
      </Label>
      <Label x={640} y={140} align="middle" size={44} color="#ffda86" weight={600}>
        {subtitle}
      </Label>

      {count && frame >= pool && (
        <g transform={`translate(640 350) scale(${0.4 + 0.6 * combine})`} opacity={combine}>
          <circle r="55" fill={gold} />
          <path
            d="M-26 0H26M0 -26V26"
            fill="none"
            stroke={navy}
            strokeWidth="12"
            strokeLinecap="round"
          />
        </g>
      )}
      <Rack
        x={east}
        name="East"
        stock={stock.east}
        showKits={assembly === 1}
        focus={highlightEast}
      />
      <Rack
        x={west}
        name="West"
        stock={stock.west}
        showKits={assembly === 1}
        focus={highlightWest}
      />
      <Pair x={east - 156} wrap={assembly} />
      <Pair x={east} wrap={assembly} />
      <Pair x={west + 108} wrap={assembly} locked={(transfer && frame >= 20) || rewind} />
      <g
        transform={`translate(${x} ${y}) scale(${0.86 + 0.09 * (westWrap + eastWrap) + 0.46 * (leave - arrive)})`}
      >
        {inAisle && <circle r="47" fill={gold} stroke={navy} strokeWidth="3" />}
        <Cup handle={1 - 2 * progress(x, 646, 726)} />
      </g>
      <Pair x={westSlot} wrap={westWrap} single donor locked={reset && westWrap === 1} />
      <Pair
        x={eastSlot}
        wrap={eastWrap}
        single
        missing={!received && arrive === 0 && ((pack && frame >= missing) || transfer || reset)}
      />

      {inAisle && !rewind && (
        <g>
          <path
            d="M699 373H582L603 352M582 373L603 394"
            fill="none"
            stroke={gold}
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Label x={640} y={445} align="middle" size={36} color="white">
            1 cup
          </Label>
        </g>
      )}
      {pack && frame >= predict && (
        <Label display x={640} y={392} size={128} weight={700} color={gold} align="middle">
          ?
        </Label>
      )}
      {rewind && frame >= block && !stock.allowed && (
        <g
          transform="translate(640 353)"
          stroke={gold}
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
        >
          <circle r="53" />
          <path d="M-35-35L35 35" />
        </g>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: WarehouseShot,
  background: 'grid',
  validate(scene) {
    const actions = {
      count: 'west pool estimate',
      pack: 'target missing predict',
      transfer: 'send receive route',
      rewind: 'block',
    }[scene.data.shot];
    if (
      scene.cues
        .map((cue) => cue.action)
        .filter(Boolean)
        .join(' ') !== actions
    ) {
      throw new Error(`Expected shelf cues: ${actions}`);
    }
  },
} satisfies SceneRenderer<Shelves>;
