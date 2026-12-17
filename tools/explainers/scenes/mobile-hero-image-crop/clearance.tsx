import type { Clearance } from '../../../../src/modules/blog/explainers/mobile-hero-image-crop';
import { Label } from '../../components/label';
import { beats, blue, gold, ink } from '../../components/workflow-automation-checklist';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

type Action = NonNullable<Clearance['cues'][number]['action']>;

const actions: Record<Clearance['data']['view'], Action[]> = {
  square: ['lift', 'gap', 'overlay'],
  zoom: ['wide', 'lost'],
  separate: ['below', 'brief'],
};

function timing(scene: Clearance) {
  const order = actions[scene.data.view];
  const starts = beats(scene, ...order);

  return (action: Action) => starts[order.indexOf(action)];
}

// In the square crop, the wheels reach x = 30 and 330, and touch the road at y = 300.
function Wheels({ outline }: { outline?: string }) {
  return [88, 272].map((x) => (
    <g key={x} transform={`translate(${x} 242)`} fill="none">
      {outline ? (
        <circle r="56" stroke={outline} strokeWidth="4" strokeDasharray="8 6" />
      ) : (
        <>
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              d="M0 -54V54"
              transform={`rotate(${i * 22.5})`}
              stroke="#7791ac"
              strokeWidth="1.4"
            />
          ))}
          <circle r="54" stroke={ink} strokeWidth="8" />
          <circle r="51" stroke="#f3cb89" strokeWidth="2" />
          <circle r="6" fill={ink} />
        </>
      )}
    </g>
  ));
}

function Bike() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <Wheels />

      <path d="M141 167L133 143M244 175L234 134H260" stroke={ink} strokeWidth="7" />
      <path d="M112 137Q129 142 156 139L151 145H136L126 149Q112 150 112 137" fill={ink} />
      <path d="M258 134H266C286 134 285 160 266 160H259" stroke={ink} strokeWidth="8" />

      <path
        d="M88 242L140 164L163 253ZM140 164L241 159L247 181L163 253"
        stroke={blue}
        strokeWidth="9"
      />
      <path d="M247 181Q257 225 272 242M201 161L217 160" stroke={blue} strokeWidth="7" />
      <path d="M188 162L203 161M208 161L211 161" stroke="white" strokeWidth="6" />

      <path
        d="M90 235L164 239A14 14 0 1 1 161 267L87 249A7 7 0 0 1 90 235"
        stroke={ink}
        strokeWidth="2.5"
      />
      <circle cx="163" cy="253" r="13" stroke={ink} strokeWidth="5" />
      <path d="M146 231H159M153 231L173 275M167 275H181" stroke={ink} strokeWidth="5" />
    </g>
  );
}

function Streetscape() {
  return (
    <>
      <rect width="360" height="360" fill="#b7dfff" />
      <circle cx="260" cy="77" r="43" fill="#fff2bc" />
      <path d="M-10 77H136Q130 60 112 62Q91 19 57 55Q33 48 27 70H-10Z" fill="white" opacity=".8" />
      <path
        d="M0 112H31V94H67V152H92V120H117V183H194V115H213V85H235V151H285V121H307V96H350V132H360V264H0Z"
        fill="#92bae1"
      />
      <path d="M0 184Q86 153 177 196T360 160V255H0Z" fill="#dcedff" />
      <path d="M0 251H360V360H0Z" fill="#f9f4e8" />
      <path d="M0 300H360V390H0Z" fill="#e9e0cf" />
      <path d="M0 336H360" stroke="white" strokeWidth="5" strokeDasharray="71 30" />
      <Bike />
    </>
  );
}

interface BannerProps {
  id: string;
  zoom: number;
  lift: number;
  gap: number;
  brief: number;
  below: number;
  reveal: number;
  cut: number;
}

function Banner({ id, zoom, lift, gap, brief, below, reveal, cut }: BannerProps) {
  const height = 360 * zoom;
  // The alternate composition places 90 px of road under a 300 px bike.
  const transform = `translate(180 ${-30 * brief}) scale(${zoom}) translate(-180 0)`;
  const bottom = height + 90 * (below - brief);
  const panel = bottom - 90 + 90 * lift;

  return (
    <g transform={`translate(742 ${280 - bottom / 2})`}>
      <clipPath id={id}>
        <rect width="360" height={bottom} />
      </clipPath>

      <g clipPath={`url(#${id})`}>
        <g transform={transform}>
          <Streetscape />
        </g>

        <g transform={`translate(0 ${panel})`}>
          <rect width="360" height="90" fill={gold} />
          <Label display x={180} y={63} size={45} weight={730} align="middle">
            City bikes
          </Label>
        </g>
      </g>

      <clipPath id={`${id}-panel`}>
        <rect y={panel} width="360" height="90" />
      </clipPath>
      <clipPath id={`${id}-sides`}>
        <rect x="-45" width="45" height={height} />
        <rect x="360" width="45" height={height} />
      </clipPath>

      <g clipPath={`url(#${id}-panel)`} opacity={reveal}>
        <g transform={transform}>
          <Wheels outline={ink} />
        </g>
      </g>
      <g clipPath={`url(#${id}-sides)`} opacity={cut}>
        <g transform={transform}>
          <Wheels outline="white" />
        </g>
      </g>

      <rect
        x="-2"
        y="-2"
        width="364"
        height={bottom + 4}
        stroke="white"
        fill="none"
        strokeWidth="4"
      />
      <g opacity={cut}>
        <path
          d="M0 -65V65M360 -65V65"
          transform={`translate(0 ${242 * zoom})`}
          stroke={gold}
          strokeWidth="7"
        />
      </g>

      <g transform={`translate(385 ${bottom})`} opacity={1 - lift}>
        <path d="M-10 -90H10M0 -90V0M-10 0H10" stroke="white" strokeWidth="4" />
        <Label x={20} y={-32} size={36} weight={650} color="white">
          90 px
        </Label>
      </g>
      <g transform={`translate(385 ${bottom})`} opacity={lift * gap}>
        <path d="M-10 -60H10M0 -60V0M-10 0H10" stroke="white" strokeWidth="4" />
        <Label x={20} y={-17} size={36} weight={650} color="white">
          60 px
        </Label>
      </g>
    </g>
  );
}

function ClearanceView({ scene, frame, id }: SceneProps<Clearance>) {
  const start = timing(scene);
  const move = (action: Action) => {
    const from = start(action);
    return from === undefined ? 0 : progress(frame, from, from + 24);
  };

  const wide = move('wide');
  const lost = move('lost');
  const below = move('below');

  const lift = move('lift') - move('overlay');
  const brief = move('brief');
  const zoom = 1 + 0.2 * wide + 0.3 * lost;

  let heading = scene.heading;
  let bike = '360 px wide banner';
  let road = '90 px headline';
  let result = '';

  if (move('lift')) {
    bike = '300 px wide bike';
    road = move('gap') ? '60 px of road' : '';
    if (move('overlay') > 0.95) result = '30 px covered';
  }

  if (scene.data.view === 'zoom') {
    bike = '300 px wide bike';
    road = '60 px of road';
    if (wide > 0.95) {
      bike = '360 px wide bike';
      road = '72 px of road';
      result = '18 px covered';
    }

    if (lost > 0.95) {
      bike = '450 px wide bike';
      road = '90 px of road';
      result = 'Both ends cut off';
    }
  }

  if (scene.data.view === 'separate') {
    bike = '300 px wide bike';
    road = '60 px of road';
    if (below > 0.95) result = 'Headline below';

    if (brief) {
      heading = '90 px panel\non the photo?';
      road = 'At least 90 px of road';
      result = 'Ask for a new shot';
    }
  }

  return (
    <>
      <Label x={66} y={51} size={36} color="white">
        {below && !brief ? 'Text outside the photo' : 'Photo required behind the text'}
      </Label>

      <Label display x={62} y={133} size={78} weight={660} color="white">
        {heading}
      </Label>

      <Label x={66} y={317} size={51} color="white">
        {bike}
      </Label>
      <Label x={66} y={384} size={51} color="white">
        {road}
      </Label>

      {result && (
        <g transform="translate(62 431)">
          <rect width="565" height="90" rx="22" fill={below ? 'white' : gold} />
          <Label x={282} y={62} size={49} align="middle" weight={670}>
            {result}
          </Label>
        </g>
      )}

      <Banner
        id={`${id}-${scene.data.view}-banner`}
        zoom={zoom}
        lift={lift}
        gap={move('gap')}
        brief={brief}
        below={below}
        reveal={scene.data.view === 'zoom' ? 0.75 : move('overlay') * 0.75}
        cut={lost}
      />
    </>
  );
}

export default {
  kind: 'custom',
  Component: ClearanceView,
  background: 'grid',
  validate: timing,
} satisfies SceneRenderer<Clearance>;
