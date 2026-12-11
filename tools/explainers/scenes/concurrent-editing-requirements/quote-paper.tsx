import type { PaperScene } from '../../../../src/modules/blog/explainers/concurrent-editing-requirements';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { q17 } from '../../../../src/modules/blog/utils/quote-review';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

function Pointer({
  name,
  x,
  y,
  fromRight = false,
}: {
  name: string;
  x: number;
  y: number;
  fromRight?: boolean;
}) {
  const color = fromRight ? '#ffb938' : '#101a34';
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        transform={fromRight ? 'scale(-1 1)' : 'scale(1 -1)'}
        d="M0 0 L-16 69 L-34 37 L-68 27 Z"
        strokeLinejoin="round"
        fill={color}
        stroke="white"
        strokeWidth="5"
      />
      <rect
        x={fromRight ? 36 : -178}
        y={fromRight ? 31 : -111}
        width="142"
        height="64"
        rx="32"
        fill={color}
      />
      <Label
        x={fromRight ? 107 : -107}
        y={fromRight ? 75 : -67}
        size={37}
        align="middle"
        color={fromRight ? '#101a34' : 'white'}
        weight={650}
      >
        {name}
      </Label>
    </g>
  );
}

function Paper({ scene, frame }: SceneProps<PaperScene>) {
  const worksheet = scene.data.sheet === 'worksheet';
  const [ask] = actionFrames(scene, 'question');
  const [price] = actionFrames(scene, 'recover');
  const [units] = actionFrames(scene, 'retain');
  const question = !worksheet && frame >= ask;
  const enter = progress(frame, 0, 26);
  const reveal = question ? progress(frame, ask, ask + 14) : 0;
  const prompts = [
    [`Recover $${q17.sam.price}`, price],
    [`Keep ${q17.alex.units} units`, units],
  ] as const;

  return (
    <>
      {question ? (
        <g transform={`translate(65 ${14 * (1 - reveal)})`} opacity={reveal}>
          <Label display x={0} y={245} size={88} color="white" weight={600}>
            How can a save
          </Label>
          <Label display x={0} y={367} size={111} color="white" weight={600}>
            erase
          </Label>
          <Label
            display
            x={274}
            y={367}
            size={111}
            color="#ffbf45"
            weight={700}
          >{`$${q17.difference}?`}</Label>
          <path
            d="M282 395 Q400 377 554 388"
            fill="none"
            stroke="#ffbf45"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="278"
            strokeDashoffset={278 * (1 - progress(frame, ask + 44, ask + 65))}
          />
        </g>
      ) : (
        <Label display x={65} y={236} size={worksheet ? 117 : 106} color="white" weight={620}>
          {scene.heading}
        </Label>
      )}
      {worksheet && (
        <g opacity={progress(frame, price, price + 15)}>
          <Label x={69} y={455} size={47} weight={550} color="white">
            Can you keep both edits?
          </Label>
        </g>
      )}
      <g
        transform={`translate(744 ${55 - 9 * (1 - enter)}) rotate(${worksheet ? 0 : 4 - 2 * enter} 204 226)`}
      >
        <rect
          x="-8"
          y="10"
          width="418"
          height="456"
          rx="30"
          transform="rotate(-7 205 230)"
          fill="#acc8ff"
        />
        <path
          d="M28 0 H332 L418 86 V424 Q418 452 390 452 H28 Q0 452 0 424 V28 Q0 0 28 0Z"
          fill="#fffefa"
        />
        <path d="M332 0 V60 Q332 86 358 86 H418Z" fill="#d6e4ff" />
        {worksheet ? (
          <>
            <Label display x={34} y={78} size={52} weight={650}>
              {'Acceptance\nworksheet'}
            </Label>
            <path d="M36 165 H382" stroke="#dfe4ee" strokeWidth="4" />
            {prompts.map(([label, start], i) => {
              const mark = progress(frame, start, start + 16);
              return (
                <g key={label} transform={`translate(36 ${206 + i * 91})`}>
                  <rect
                    width="46"
                    height="46"
                    rx="10"
                    stroke="#164dd0"
                    fill="#fff"
                    strokeWidth="4"
                  />
                  <path
                    d="M11 19 L24 33 L53 -4"
                    fill="none"
                    stroke="#164dd0"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="8"
                    strokeDasharray="70"
                    strokeDashoffset={70 * (1 - mark)}
                  />
                  <Label x={70} y={36} size={39} weight={620} color={mark ? '#164dd0' : '#101a34'}>
                    {label}
                  </Label>
                </g>
              );
            })}
            <path
              d="M40 398 H225 M248 398 H375"
              stroke="#dfe4ee"
              strokeLinecap="round"
              strokeWidth="11"
            />
          </>
        ) : (
          <>
            <Label x={38} y={72} size={36} color="#164dd0">
              Fictional draft
            </Label>
            <Label display x={34} y={150} size={68} weight={700}>
              Q17
            </Label>
            <path d="M38 187 H380 M38 295 H380" stroke="#dfe4ee" strokeWidth="4" />
            <Label x={38} y={253} size={38}>
              Units
            </Label>
            <Label x={38} y={361} size={38}>
              Unit price
            </Label>
            <Label x={378} y={257} align="end" weight={680} size={56}>
              {String(q17.opened.units)}
            </Label>
            <Label
              x={378}
              y={365}
              align="end"
              weight={680}
              size={56}
            >{`$${q17.opened.price}`}</Label>
            <Pointer name="Alex" x={368 + 15 * (1 - enter)} y={204 - 5 * (1 - enter)} />
            <Pointer name="Sam" x={303 + 18 * (1 - enter)} y={378 + 8 * (1 - enter)} fromRight />
          </>
        )}
      </g>
    </>
  );
}

export default {
  kind: 'custom',
  Component: Paper,
  background: 'grid',
} satisfies SceneRenderer<PaperScene>;
