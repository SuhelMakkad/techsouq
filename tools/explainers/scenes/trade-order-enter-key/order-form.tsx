import { actionFrames, type CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const cues = {
  hidden: ['press', 'result', 'point', 'copy', 'highlight'],
  disabled: ['result', 'silent'],
  removed: ['press', 'result', 'empty'],
  deliberate: ['focus', 'result', 'check', 'basket', 'dispatch'],
} as const;

type Mode = keyof typeof cues;
type Action = (typeof cues)[Mode][number];
type OrderScene = CustomScene<{ mode: Mode }, Action>;

const blue = '#154dd3';
const ink = '#101a34';
const gold = '#ffbb3e';

function Basket({ frame, scene }: SceneProps<OrderScene>) {
  const { mode } = scene.data;
  const [focus] = actionFrames(scene, 'focus');
  const [press] = actionFrames(scene, 'press');

  const [point] = actionFrames(scene, 'point');
  const [copy] = actionFrames(scene, 'copy');
  const move = mode === 'deliberate' ? progress(frame, focus, focus + 24) : 0;

  const strike = mode === 'deliberate' ? focus + 52 : mode === 'disabled' ? 46 : press + 8;
  const push = progress(frame, strike, strike + 5) - progress(frame, strike + 5, strike + 12);
  const pointAtUpdate =
    mode === 'hidden' ? progress(frame, point, point + 10) - progress(frame, copy, copy + 10) : 0;

  const added = mode === 'hidden' ? progress(frame, 35, 43) : 1;
  const focusY = 210 + move * 238;

  return (
    <g>
      <rect x="62" y="152" width="606" height="390" rx="34" fill={ink} opacity=".38" />
      <rect x="62" y="142" width="606" height="390" rx="34" fill="white" />
      <Label x={103} y={225} size={46}>
        Cases
      </Label>

      <rect
        x="298"
        y="172"
        width="128"
        height="76"
        rx="12"
        fill="#edf3ff"
        stroke={blue}
        strokeWidth={5 - 4 * move}
      />
      <Label x={362 - 14 * added} y={228} size={52} align="middle" color={ink}>
        {added < 0.5 ? '2' : '12'}
      </Label>
      <path d="M389 186v49" stroke={blue} strokeWidth={4} opacity={1 - move} />

      <rect x="96" y="280" width="536" height="92" rx="16" fill="#edf3ff" />
      <Label x={124} y={342} size={44} color={blue}>
        Update basket
      </Label>

      <g opacity={pointAtUpdate} transform={`translate(${16 * (1 - pointAtUpdate)} 0)`}>
        <path
          d="M559 326h-61m20-20-20 20 20 20"
          fill="none"
          stroke={blue}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <rect x="96" y="402" width="536" height="92" rx="16" fill={ink} />
      <Label x={124} y={464} size={44} color="white">
        Place order
      </Label>

      <g transform={`translate(455 ${focusY})`}>
        <rect y="-34" width="155" height="74" rx="15" fill="#8492b3" />
        <g transform={`translate(0 ${7 * push})`}>
          <rect
            y="-38"
            width="155"
            height="70"
            rx="15"
            fill="white"
            stroke={blue}
            strokeWidth="4"
          />
          <Label x={77} y={11} size={38} color={blue} weight={680} align="middle">
            Enter
          </Label>
        </g>
      </g>
    </g>
  );
}

function Receipt({ frame, scene }: SceneProps<OrderScene>) {
  const { mode } = scene.data;
  const [copy] = actionFrames(scene, 'copy');
  const [highlight] = actionFrames(scene, 'highlight');

  const [result] = actionFrames(scene, 'result');
  const [extra] = actionFrames(scene, mode === 'disabled' ? 'silent' : 'empty');
  const reveal = progress(frame, result, result + 15);

  const showCopy = mode === 'hidden' ? progress(frame, copy, copy + 14) : 1;
  const emphasis = mode === 'hidden' ? progress(frame, highlight, highlight + 12) : 0;
  const detail = extra === undefined ? reveal : progress(frame, extra, extra + 12);

  const [label, first, headline, note] = {
    hidden: ['First in form', 'Hidden Place order', 'Order for 12', '1 test order'],
    disabled: ['First in form', 'Disabled copy', 'No order', 'No update in 800 ms'],
    removed: ['First in form', 'Update basket', 'Update to 12', 'Zero orders'],
    deliberate: ['Selected button', 'Place order', 'Order for 12', '1 test order'],
  }[mode];

  const selected = mode === 'deliberate' && frame < actionFrames(scene, 'focus')[0] + 20;
  const warning = mode === 'hidden' || mode === 'disabled';

  return (
    <g>
      {showCopy < 1 && (
        <g opacity={1 - showCopy}>
          <Label display x={966} y={213} size={64} align="middle" color="white">
            Test server
          </Label>
          <Label x={966} y={276} size={40} align="middle" color="white">
            What arrived?
          </Label>
        </g>
      )}
      <g opacity={showCopy}>
        <Label x={966} y={193} size={36} align="middle" color="white">
          {selected ? 'Fresh form' : label}
        </Label>
        <Label display x={966} y={262} size={51} align="middle" color="white">
          {selected ? '12 cases' : first}
        </Label>
        <path
          d="M780 285H1152"
          stroke={gold}
          strokeWidth="6"
          strokeDasharray="372"
          strokeDashoffset={372 * (1 - emphasis)}
        />
      </g>

      <g transform={`translate(0 ${(1 - reveal) * -12})`}>
        <path
          d="M718 330H1214V507l-31 16-31-16-31 16-31-16-31 16-31-16-31 16-31-16-31 16-31-16-31 16-31-16-31 16-31-16-31 16-31-16Z"
          fill={warning && reveal > 0 ? gold : 'white'}
        />
        <path
          d="M744 352H1188"
          stroke={ink}
          strokeOpacity=".45"
          strokeWidth="3"
          strokeDasharray="10 9"
        />
        {reveal < 1 && (
          <g opacity={1 - reveal}>
            <Label display x={966} y={460} size={98} align="middle">
              ?
            </Label>
          </g>
        )}

        <g opacity={reveal}>
          <Label display x={966} y={427} size={64} align="middle">
            {headline}
          </Label>
        </g>
        <g opacity={detail}>
          <Label x={966} y={483} size={38} align="middle">
            {note}
          </Label>
        </g>
      </g>
    </g>
  );
}

function Comparison(props: SceneProps<OrderScene>) {
  const { frame, scene } = props;
  const [check] = actionFrames(scene, 'check');

  if (check !== undefined && frame >= check) {
    return (
      <>
        <Label x={640} y={139} size={86} display align="middle" color="white">
          Before you sign off
        </Label>
        {(['basket', 'dispatch'] as const).map((action, i) => {
          const [cue] = actionFrames(scene, action);
          const show = progress(frame, cue, cue + 12);

          return (
            <g key={action} transform={`translate(150 ${200 + 160 * i})`}>
              <rect width="980" height="132" rx="26" fill="white" />
              <circle cx="81" cy="66" r="38" fill="#edf3ff" />
              <Label display x={81} y={86} size={56} align="middle" color={blue}>
                ?
              </Label>
              {show < 1 && (
                <g opacity={1 - show}>
                  <Label x={158} y={86} size={56}>
                    {i === 0 ? 'Saved basket' : 'Dispatch queue'}
                  </Label>
                </g>
              )}
              <g opacity={show} transform={`translate(${18 * (1 - show)} 0)`}>
                <Label x={158} y={86} size={56}>
                  {i === 0 ? 'Did the basket change?' : 'Did dispatch wait?'}
                </Label>
              </g>
            </g>
          );
        })}
      </>
    );
  }

  return (
    <>
      <Label x={62} y={99} size={76} display color="white">
        {scene.heading}
      </Label>
      <Label x={1214} y={87} size={37} align="end" color="white">
        Local test
      </Label>
      <Basket {...props} />
      <Receipt {...props} />
    </>
  );
}

// Studio can mount neighboring chapters together even for a cut.
function OrderForm(props: SceneProps<OrderScene>) {
  const prefix = props.id + '-' + props.scene.data.mode;

  return (
    <>
      <defs>
        <radialGradient id={prefix + '-light'} cx="70%" cy="25%" r="90%">
          <stop stopColor="#2868ef" />
          <stop offset="0.6" stopColor={blue} />
          <stop offset="1" stopColor="#0c328f" />
        </radialGradient>
        <pattern id={prefix + '-dots'} width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="18" cy="18" r="2" fill="white" opacity=".14" />
        </pattern>
      </defs>
      <rect width="1280" height="720" fill={`url(#${prefix}-light)`} />
      <rect width="1280" height="720" fill={`url(#${prefix}-dots)`} />
      <Comparison {...props} />
    </>
  );
}

export default {
  kind: 'custom',
  Component: OrderForm,
  validate(scene) {
    const sequence = scene.cues.flatMap((cue) => (cue.action ? [cue.action] : []));
    const required = cues[scene.data.mode];

    if (!required || required.join() !== sequence.join()) {
      throw new Error('Check the button state and cue order for the trade form.');
    }
  },
} satisfies SceneRenderer<OrderScene>;
