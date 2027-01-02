import type { AlbumScene } from '../../../../src/modules/blog/explainers/album-proofing-photo-swaps';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

type Shot = 'Pier' | 'Boat' | 'Moon' | 'Cove';
const original: Shot[] = ['Pier', 'Boat', 'Moon'];
const alternate: Shot[] = ['Boat', 'Moon', 'Pier'];

const ink = '#101a34';
const gold = '#ffbb3e';
const paper = '#fffdf5';

function Print({ shot }: { shot: Shot }) {
  if (shot === 'Pier') {
    return (
      <>
        <rect width="328" height="184" fill="#ffbf8c" />
        <circle cx="237" cy="63" r="42" fill="#fff5bd" />
        <path d="M0 76L56 53L145 86L222 70L281 79L328 67V106H0Z" fill="#a45766" />
        <path d="M0 90H328V184H0Z" fill="#b55551" />
        <path
          d="M181 98h105m-73 12h45m-33 13h53m-80 14h48m-18 17h44M18 112h51"
          stroke="#ffc48a"
          strokeWidth="5"
        />
        <path d="M47 184L129 102H183L241 184Z" fill="#462437" />
        <path
          d="M123 112h65m-78 12h86m-99 14h109M81 155h137m-157 20h170"
          stroke="#d17c63"
          strokeWidth="6"
        />
        <path
          d="M51 177v-68m47 24V84m24 26V77m119 100v-68m-39 24V84m-19 26V77"
          stroke="#301e34"
          strokeWidth="11"
        />
        <path
          d="M51 115Q79 132 98 88Q113 104 122 80M241 115Q221 133 202 88Q195 101 183 80"
          fill="none"
          stroke="#301e34"
          strokeWidth="4"
        />
      </>
    );
  }

  if (shot === 'Boat') {
    return (
      <>
        <rect width="328" height="184" fill="#8ddae6" />
        <path d="M0 54H96l-52-19L0 41m224 37h104V51l-37 13Z" fill="#d3f8fb" />
        <path d="M0 105L43 84L113 110L254 109L328 83V143H0Z" fill="#136684" />
        <path d="M0 117H328V184H0Z" fill="#0092a6" />
        <path d="M0 159Q35 138 98 157T227 156T328 150V184H0Z" fill="#07516a" />
        <path d="M175 13V123" stroke={ink} strokeWidth="5" />
        <path d="M168 20L70 108H168Z" fill="white" />
        <path d="M182 39L235 108H182Z" fill="#fa6239" />
        <path d="M53 117H264L229 142H92Z" fill={ink} />
        <path d="M88 152H213M223 162h47M23 134h45" stroke="#bff7f4" strokeWidth="5" />
      </>
    );
  }

  if (shot === 'Moon') {
    return (
      <>
        <rect width="328" height="184" fill="#28295c" />
        <circle cx="214" cy="61" r="40" fill="#fffbdc" />
        <path d="M0 105L69 49L109 99L136 83L182 113L273 103L328 71V144H0Z" fill="#686ab4" />
        <path d="M0 111H328V184H0Z" fill="#403d8b" />
        <path
          d="M171 119h84m-58 12h47m-61 12h49m-33 13h51m-43 14h18"
          stroke="#e2d8ff"
          strokeWidth="5"
        />
        <path d="M0 69L121 144L177 184H0Zm328 32l-60 83h60Z" fill={ink} />
        <path d="M55 23h10m63 17h8m147-9h8M79 17h6m19 38h7" stroke="white" strokeWidth="5" />
      </>
    );
  }

  return (
    <>
      <rect width="328" height="184" fill="#f9dd90" />
      <path d="M0 53Q115 31 173 64L328 51V184H0Z" fill="#26c4ba" />
      <path
        d="M0 10L128 56L90 88L24 119L0 143ZM328 15L246 45L218 84L290 111L328 147Z"
        fill="#156154"
      />
      <path d="M0 184V84L82 66L37 119Q166 219 285 115L244 72L328 94V184Z" fill="#ffedbc" />
      <path d="M0 184V136L73 157L108 184ZM328 184V122L281 148L246 184Z" fill="#103d45" />
      <path
        d="M61 119Q174 186 263 115M130 99h65M176 118h41"
        fill="none"
        stroke="white"
        strokeWidth="5"
      />
    </>
  );
}

function Spread({ shot, id }: { shot: Shot; id: string }) {
  return (
    <g transform="translate(-164 188)">
      <rect x="-17" y="-9" width="362" height="225" rx="8" fill={ink} opacity=".48" />
      <rect x="-13" y="-14" width="354" height="223" rx="6" fill="#c6c9d8" />
      <path
        d="M-14 -17Q65 -28 164 -14Q263 -28 342 -17V202Q250 192 164 205Q78 192 -14 202Z"
        fill={paper}
      />
      <Print shot={shot} />
      <rect x="137" y="-14" width="54" height="217" fill={`url(#${id})`} />
    </g>
  );
}

function Album({ scene, frame, id }: SceneProps<AlbumScene>) {
  const { view } = scene.data;
  const crease = id + '-fold-' + view;
  const field = id + '-field-' + view;

  const at = (action: NonNullable<AlbumScene['cues'][number]['action']>) =>
    actionFrames(scene, action)[0] ?? Infinity;

  const rules = view === 'rules';
  const trying = view === 'attempts';
  const choosing = view === 'proofs';
  const ending = view === 'ending';

  const attempt = frame < at('moon') ? 0 : frame < at('pier') ? 1 : 2;
  const rejectAt = [at('blocked'), at('again'), at('pier') + 24][attempt];
  const rejected = trying && frame >= rejectAt;
  const cove = ending && frame >= at('cove');

  const starts = choosing
    ? original.map(() => at('switch') + 32)
    : [at('first'), at('middle'), at('last')];

  let heading = scene.heading;
  if (rules && frame >= at('single')) heading = 'One spread at a time';
  if (rules && frame >= at('filled')) heading = 'No gaps or repeats';

  if (trying) heading = rejected ? alternate[attempt] + ' repeats' : scene.heading;
  if (choosing && frame >= at('switch')) heading = 'Switch all three';
  if (ending && !cove) heading = 'Back to the start';

  if (ending && frame >= at('predict')) heading = 'Where would you start?';
  if (frame >= at('last')) heading = 'Cove goes last';
  if (frame >= at('middle')) heading = 'Moon is free';

  if (frame >= at('first')) heading = 'Boat goes first';
  if (frame >= at('reverse')) heading = 'Try the return trip';

  return (
    <>
      <defs>
        <radialGradient id={field} cx="44%" cy="14%" r="91%">
          <stop stopColor="#3276ff" />
          <stop offset=".64" stopColor="#154dd3" />
          <stop offset="1" stopColor="#0c328f" />
        </radialGradient>
        <linearGradient id={crease}>
          <stop stopColor={ink} stopOpacity="0" />
          <stop offset=".46" stopColor={ink} stopOpacity=".2" />
          <stop offset=".5" stopColor={ink} stopOpacity=".4" />
          <stop offset=".54" stopColor="white" stopOpacity=".24" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${field})`} />

      <Label display x={640} y={107} size={88} color="white" align="middle">
        {heading}
      </Label>
      {original.map((current, i) => {
        const option = cove && i === 2 ? 'Cove' : alternate[i];
        const start = starts[i];
        const changing = frame >= start;
        const move = changing ? progress(frame, start, start + 22) : 0;

        const shot = move < 0.5 ? current : option;
        const conflict = rejected && current === alternate[attempt];
        const picked = trying && attempt === i;

        const showOptions =
          (rules && frame >= at('options')) || trying || (ending && frame < at('last'));
        const lift = Math.sin(move * Math.PI) * 16;
        const signal = conflict ? progress(frame, rejectAt, rejectAt + 12) : 0;
        const optionAppears = rules ? progress(frame, at('options'), at('options') + 14) : 1;

        return (
          <g key={current} transform={`translate(${236 + 404 * i} 0)`}>
            {conflict && (
              <rect
                x="-192"
                y="147"
                width="384"
                height="265"
                rx="20"
                fill={gold}
                opacity={signal}
              />
            )}
            <g transform={`translate(0 ${-lift})`}>
              <Spread id={crease} shot={shot} />
              {changing && move < 1 && (
                <rect x="-165" y="188" width="330" height="184" fill={paper} opacity={lift / 16} />
              )}
            </g>

            <Label display x={0} y={462} size={58} color={conflict ? gold : 'white'} align="middle">
              {shot}
            </Label>
            {showOptions && (
              <g opacity={optionAppears}>
                {picked && (
                  <rect
                    x="-157"
                    y="485"
                    width="314"
                    height="66"
                    rx="33"
                    fill={rejected ? gold : paper}
                  />
                )}
                <Label x={0} y={532} size={40} color={picked ? ink : 'white'} align="middle">
                  {picked ? (rejected ? 'Blocked' : 'Try ' + option) : 'or ' + option}
                </Label>
              </g>
            )}
          </g>
        );
      })}

      {choosing && (
        <Label x={640} y={537} align="middle" size={44} color="white">
          {frame >= at('second')
            ? 'Design B'
            : frame < at('switch')
              ? 'Design A'
              : 'Instant preview'}
        </Label>
      )}
      {ending && frame >= at('last') && (
        <Label x={640} y={537} align="middle" size={40} color="white">
          {frame >= at('reverse') ? 'Opening, middle, closing' : 'One spread at a time'}
        </Label>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: Album,
  validate(scene) {
    const actions = {
      rules: 'options initial single filled',
      attempts: 'boat blocked moon again pier',
      proofs: 'switch second',
      ending: 'cove predict last middle first reverse',
    };

    const sequence = scene.cues.flatMap((cue) => cue.action ?? []);
    if (sequence.join(' ') !== actions[scene.data.view]) {
      throw new Error('Check the order of the album changes in ' + scene.heading);
    }
  },
} satisfies SceneRenderer<AlbumScene>;
