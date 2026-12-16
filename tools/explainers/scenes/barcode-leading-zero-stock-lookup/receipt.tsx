import type { Receipt } from '../../../../src/modules/blog/explainers/barcode-leading-zero-stock-lookup';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const ink = '#101a34';
const blue = '#154dd3';
const gold = '#ffbb3e';

function Soap() {
  return (
    <g transform="rotate(-9)">
      <rect x="-76" y="-35" width="152" height="91" rx="31" fill="#81afee" />
      <rect x="-76" y="-48" width="152" height="86" rx="31" fill="#c5e6ff" />
      <rect x="-60" y="-35" width="120" height="60" rx="22" fill="#e8f7ff" />
      <path
        d="M-24 9Q-27-22 20-23Q19 16-24 9M-26 11L-4-4"
        fill={blue}
        stroke={blue}
        strokeWidth="5"
        strokeLinecap="round"
      />

      <g fill="white" stroke={blue} strokeWidth="4">
        <circle cx="52" cy="-40" r="12" />
        <circle cx="77" cy="-15" r="8" />
        <circle cx="83" cy="-53" r="15" />
      </g>
    </g>
  );
}

function Dish() {
  return (
    <g>
      <path d="M-91-7Q-85 53-42 53H42Q85 53 91-7" fill={blue} />
      <ellipse cy="-7" rx="92" ry="40" fill="#90b9ff" />
      <ellipse cy="-7" rx="76" ry="29" fill="#dceaff" />

      {[-34, 0, 34].map((x) => (
        <path key={x} d={`M${x} -18v23`} stroke={blue} strokeWidth="9" strokeLinecap="round" />
      ))}
    </g>
  );
}

interface ItemProps {
  dish?: boolean;
  zero: number;
  highlight?: boolean;
  replacement?: boolean;
  tag: string;
  reveal: number;
}

function Item({ dish, zero, highlight, replacement, tag, reveal }: ItemProps) {
  return (
    <g transform={`translate(${dish ? 940 : 340} ${145 + (1 - reveal) * 36})`} opacity={reveal}>
      <rect x="-277" width="554" height="284" rx="30" fill="white" />
      <g transform="translate(-143 88)">{dish ? <Dish /> : <Soap />}</g>

      <Label x={86} y={98} align="middle" display size={62}>
        {dish ? 'Dish' : 'Soap'}
      </Label>
      <Label x={86} y={147} align="middle" size={38} color={blue}>
        {tag}
      </Label>

      <path d="M-245 176H245" stroke="#cbd9f4" strokeWidth="3" />
      {replacement ? (
        <Label x={0} y={249} size={56} align="middle" color={blue}>
          DISH-7
        </Label>
      ) : (
        <g transform={`translate(${17 + zero * 17} 0)`}>
          <g opacity={zero} transform={`translate(0 ${(zero - 1) * 30})`}>
            {highlight && <rect x="-226" y="193" width="44" height="68" fill={gold} rx="10" />}
            <Label x={-204} y={246} size={51} align="middle">
              0
            </Label>
          </g>

          <Label x={-181} y={246} size={51}>
            012345000058
          </Label>
        </g>
      )}
    </g>
  );
}

function ReceiptView({ scene, frame, id }: SceneProps<Receipt>) {
  const { stage } = scene.data;
  const field = `${id}-receipt-${stage}`;

  const show = (action: NonNullable<Receipt['cues'][number]['action']>) => {
    const [from] = actionFrames(scene, action);
    return from === undefined ? 0 : progress(frame, from, from + 15);
  };

  let heading = scene.heading;
  let message = '';
  let warning = false;

  let soapTag = '';
  let dishTag = '';
  let soapZero = 1;

  const strip = show('strip');
  const old = show('old');
  const hold = show('hold');

  if (stage === 'labels') {
    soapZero = 0;
    if (show('question')) heading = 'Why two dishes?';
    message = show('extra') ? 'One extra zero on the dish' : 'Simulated stock receipt';
  }

  if (stage === 'digits') {
    soapZero = show('read') - strip;
    message = show('match') ? 'Same digits' : 'Image test';

    if (show('post')) {
      message = 'Booked 0 soap and 2 dishes';
      warning = true;
    }

    if (strip) {
      heading = 'Remove one zero from each.';
      message = show('equal') ? 'Still identical' : 'Any difference?';
    }
  }

  if (stage === 'formats') {
    if (show('soapType')) soapTag = 'EAN-13';
    if (show('dishType')) dishTag = 'Code 128';
    message = show('correct') ? '1 soap and 1 dish in stock' : 'Same digits, different formats';
  }

  if (stage === 'return') {
    soapTag = 'Digits only';
    dishTag = old ? 'Old sticker' : 'New sticker';
    message = show('assign') ? 'Shared digits now mean soap' : 'New dish code';

    if (old) {
      heading = 'An old sticker comes back.';
      message = hold ? 'Hold the shared digits' : 'Old dish adds 1 soap';
      warning = true;
    }
  }

  return (
    <>
      <defs>
        <linearGradient id={field} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#0c328f" />
          <stop offset="1" stopColor="#3276ff" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${field}) ${blue}`} />

      <Label x={640} y={100} size={82} align="middle" display color="white">
        {heading}
      </Label>

      <Item zero={soapZero} highlight={stage === 'digits'} tag={soapTag} reveal={1} />
      <Item
        dish
        zero={1 - strip}
        tag={dishTag}
        highlight={!!show('extra') || stage === 'digits'}
        replacement={stage === 'return' && !old}
        reveal={stage === 'labels' ? show('dish') : 1}
      />

      <g transform={`translate(640 502) scale(${1 + 0.04 * Math.sin(hold * Math.PI)})`}>
        <rect x="-490" y="-43" width="980" height="86" rx="43" fill={warning ? gold : ink} />
        <Label x={0} y={18} size={50} weight={630} align="middle" color={warning ? ink : 'white'}>
          {message}
        </Label>
      </g>
    </>
  );
}

export default {
  kind: 'custom',
  Component: ReceiptView,
  validate(scene) {
    const required = {
      labels: ['dish', 'question', 'extra'],
      digits: ['read', 'match', 'post', 'strip', 'equal'],
      formats: ['soapType', 'dishType', 'correct'],
      return: ['assign', 'old', 'hold'],
    };

    const actions = scene.cues.flatMap(({ action }) => (action ? [action] : []));
    if (actions.join() !== required[scene.data.stage].join()) {
      throw new Error('Receipt actions must follow the order of the two-label replay.');
    }
  },
} satisfies SceneRenderer<Receipt>;
