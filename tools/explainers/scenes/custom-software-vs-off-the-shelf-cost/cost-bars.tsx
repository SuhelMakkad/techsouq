import type { CostScene } from '../../../../src/modules/blog/explainers/custom-software-vs-off-the-shelf-cost';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const blue = '#164fd6';
const ink = '#101a34';
const gold = '#ffbf48';
const width = 1104;
const ceiling = 96000;
const scale = (dollars: number) => (dollars / ceiling) * width;
const money = (amount: number) => '$' + Math.round(amount).toLocaleString('en-US');

type Action = NonNullable<CostScene['cues'][number]['action']>;

function Question({ scene, frame }: SceneProps<CostScene>) {
  const { saas, custom } = scene.data;
  const [premium] = actionFrames(scene, 'premium');
  const figures = [
    { amount: saas.combined - custom.combined, label: 'less overall', start: 34 },
    { amount: custom.cash - saas.cash, label: 'more cash?', start: premium + 8 },
  ];

  return (
    <>
      <path d="M640 180v305" stroke="#d8e2f4" strokeWidth="3" />
      {figures.map(({ amount, label, start }, i) => {
        const spread = progress(frame, start - 10, start + 8);
        const show = progress(frame, start, start + 14);
        const iconY = 286 - 49 * spread;
        return (
          <g key={label} transform={`translate(${350 + 580 * i} 0)`}>
            <circle cy={iconY} r="61" fill={i ? blue : ink} />
            <path
              transform={`translate(0 ${iconY}) scale(1 ${i ? -1 : 1})`}
              d="M0 -29V29M-25 5L0 30L25 5"
              fill="none"
              stroke="white"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Label display x={0} y={403 + 70 * spread} size={61} align="middle">
              {label}
            </Label>
            <g opacity={show} transform={`translate(0 ${(1 - show) * 12})`}>
              <Label display x={0} y={405} size={117} weight={690} align="middle">
                {money(amount)}
              </Label>
            </g>
          </g>
        );
      })}
    </>
  );
}

interface RowProps {
  name: string;
  y: number;
  cash: number;
  time: number;
  hours: number;
  showHours: number;
  highlight: boolean;
  stripe: string;
  cashDraw: number;
  timeDraw: number;
  gap: number;
}

function Row({
  name,
  y,
  cash,
  time,
  hours,
  showHours,
  highlight,
  stripe,
  cashDraw,
  timeDraw,
  gap,
}: RowProps) {
  const split = scale(cash);
  const extra = scale(time);
  const outside = extra < 180;
  return (
    <g transform={`translate(88 ${y})`}>
      <Label display x={0} y={0} size={49} weight={640}>
        {name}
      </Label>
      <g opacity={showHours} transform="translate(389 -44)">
        <rect
          width="253"
          height="57"
          rx="12"
          fill={highlight ? gold : '#edf2fb'}
          stroke={highlight ? ink : '#cad6ed'}
          strokeWidth={highlight ? 3 : 2}
        />
        <Label x={126} y={41} size={36} weight={650} align="middle">{`${hours} h/month`}</Label>
      </g>
      <g opacity={progress(timeDraw, 0.83, 1)}>
        <Label x={843} y={-2} size={34} color="#425473" align="end">
          Total
        </Label>
        <Label display x={width} y={2} size={60} weight={690} align="end">
          {money(cash + time)}
        </Label>
      </g>
      <rect y="26" width={width} height="72" fill="#e9effa" rx="8" opacity={1 - timeDraw} />
      <rect y="26" width={split * cashDraw} height="72" fill={blue} />
      <g opacity={progress(cashDraw, 0.65, 1)}>
        <Label x={split / 2} y={76} size={39} color="white" align="middle" weight={660}>
          {money(cash)}
        </Label>
      </g>
      {gap > 0 && (
        <g transform={`translate(${split} 62)`}>
          <path d={`M0 -26v52 M0 0H${gap}m0 -26v52`} stroke={ink} strokeWidth="3" fill="none" />
        </g>
      )}
      <rect x={split} y="26" width={extra * timeDraw} height="72" fill={stripe} />
      <g opacity={progress(timeDraw, 0.75, 1)}>
        <Label
          x={split + (outside ? extra + 12 : extra / 2)}
          y={76}
          size={outside ? 34 : 39}
          align={outside ? 'start' : 'middle'}
          weight={680}
        >
          {money(time)}
        </Label>
      </g>
    </g>
  );
}

function Costs(props: SceneProps<CostScene>) {
  const { scene, frame, id } = props;
  const { step, saas, custom, reduced, months } = scene.data;
  const stripe = `url(#${id}-staff)`;
  const cashOnly = step === 'cash';
  const adding = step === 'time';
  const replay = step === 'calculator';
  const complete = step === 'change' || replay;
  const cue = (action: Action) => actionFrames(scene, action)[0] ?? Infinity;
  const after = (action: Action, delay = 0) => frame >= cue(action) + delay;
  const draw = (action: Action, duration = 28, delay = 0) => {
    const start = cue(action) + delay;
    return frame < start ? 0 : progress(frame, start, start + duration);
  };

  // Keep the original figures through the prediction. Only the saffron segment shrinks.
  const change = replay ? 1 : draw('reduce', 34, 4);
  const amount = saas.capacity + (reduced.capacity - saas.capacity) * change;
  let heading = scene.heading;
  if (cashOnly && after('compare'))
    heading = `Custom needs ${money(custom.cash - saas.cash)} more cash`;
  if (adding && after('compare'))
    heading = `Custom is ${money(saas.combined - custom.combined)} lower`;
  if (after('payroll')) heading = 'Payroll can stay the same';
  if (after('reduce', 43))
    heading = `Off-the-shelf is ${money(custom.combined - reduced.combined)} lower`;
  if (after('fixed')) heading = 'Cash stays the same';
  if (after('input')) heading = `Set “Staff hours / month” to ${reduced.hours}`;
  if (after('check')) heading = 'Which total is lower?';

  return (
    <>
      <defs>
        <pattern id={id + '-staff'} width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill={gold} />
          <path
            d="M-1 1L1 -1M0 18L18 0M17 19L19 17"
            stroke="#e39b17"
            strokeOpacity="0.47"
            strokeWidth="4"
          />
        </pattern>
      </defs>
      <Label display x={58} y={86} size={heading.length > 28 ? 55 : 67} weight={600} color="white">
        {heading}
      </Label>
      <Label
        x={1218}
        y={56}
        size={35}
        color="white"
        align="end"
        weight={670}
      >{`${months} months`}</Label>
      <Label x={1218} y={96} size={31} color="white" align="end">
        Fictional example
      </Label>
      <rect x="44" y="136" width="1192" height="423" rx="29" fill="#082771" opacity=".36" />
      <rect x="44" y="124" width="1192" height="423" rx="29" fill="white" />
      {step === 'question' ? (
        <Question {...props} />
      ) : (
        <>
          {[saas, custom].map((option, i) => {
            const action = i ? 'custom' : 'saas';
            const shown = complete ? 1 : draw(action);
            return (
              <Row
                key={option.name}
                name={replay ? option.name : i ? 'Custom' : 'Off-the-shelf'}
                y={193 + i * 162}
                stripe={stripe}
                cash={option.cash}
                time={i ? custom.capacity : amount}
                hours={!i && (replay || after('reduce')) ? reduced.hours : option.hours}
                highlight={!i && (step === 'change' || after('input'))}
                showHours={complete ? 1 : draw(i ? 'custom-hours' : 'saas-hours', 13)}
                cashDraw={cashOnly ? shown : 1}
                timeDraw={cashOnly ? 0 : shown}
                gap={cashOnly && !i ? scale(custom.cash - saas.cash) * draw('compare') : 0}
              />
            );
          })}
          <path d="M88 475h1104" stroke="#dbe3f3" strokeWidth="2" />
          <rect x="90" y="495" width="47" height="32" rx="4" fill={blue} />
          <Label x={153} y={525} size={37} weight={620}>
            Cash
          </Label>
          {cashOnly ? (
            <Label x={306} y={525} size={36} color="#425473">
              Setup + monthly costs + exit allowance
            </Label>
          ) : (
            <>
              <rect x="309" y="495" width="47" height="32" rx="4" fill={stripe} />
              <Label
                x={372}
                y={525}
                size={37}
                weight={620}
              >{`Staff time at ${money(saas.hourlyRate)}/hour`}</Label>
              <Label x={1192} y={525} size={34} color="#425473" align="end">
                Total = cash + time
              </Label>
            </>
          )}
        </>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: Costs,
  background: 'grid',
  validate({ data: { saas, reduced, custom } }) {
    if (
      saas.hourlyRate !== custom.hourlyRate ||
      saas.cash !== reduced.cash ||
      Math.max(saas.combined, custom.combined, reduced.combined) > ceiling
    ) {
      throw new Error('Check the chart scale, shared staff rate and fixed cash amounts.');
    }
  },
} satisfies SceneRenderer<CostScene>;
