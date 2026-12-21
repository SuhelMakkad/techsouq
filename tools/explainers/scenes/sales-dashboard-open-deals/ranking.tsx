import type { RankingScene } from '../../../../src/modules/blog/explainers/sales-dashboard-open-deals';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const blue = '#164bc6';
const ink = '#101a34';
const gold = '#ffbb3e';

function Quotes({ scene, frame }: SceneProps<RankingScene>) {
  const [group] = actionFrames(scene, 'group');

  return (
    <>
      <Label x={640} y={127} size={104} align="middle" display color="white">
        {scene.heading}
      </Label>
      {['Search', 'Search', 'Referral'].map((source, i) => {
        const enter = progress(frame, i * 5, i * 5 + 20);
        const sort = progress(frame, group + (i === 2 ? 33 : 0), group + (i === 2 ? 49 : 16));
        const x = 302 + i * 325 + (i === 2 ? 62 : -30) * sort;

        return (
          <g key={i} transform={`translate(${x} ${185 + 24 * (1 - enter)})`} opacity={enter}>
            <path
              d="M-139 14 Q-139 0 -125 0 H73 L139 66 V336 Q139 350 125 350 H-125 Q-139 350 -139 336 Z"
              fill="white"
            />
            <path d="M73 0 V52 Q73 66 87 66 H139" fill="#c5d7ff" />
            <path
              d="M-104 64 H36 M-104 100 H98 M-104 136 H6"
              stroke="#b5c9f0"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <rect x="-104" y="174" width="208" height="69" rx="34" fill={gold} />
            <Label x={0} y={223} align="middle" size={43}>
              Open
            </Label>
            <g opacity={sort}>
              <Label x={0} y={311} size={53} display align="middle" color={blue}>
                {source}
              </Label>
            </g>
          </g>
        );
      })}
    </>
  );
}

function axis(rate: number) {
  return 438 + (rate - 50) * 27;
}

function Scale() {
  return (
    <>
      <rect x="48" y="157" width="1184" height="397" rx="36" fill="white" />
      {[50, 55, 60, 65, 70, 75].map((rate) => (
        <g key={rate} transform={`translate(${axis(rate)} 0)`}>
          <path d="M0 233 V523" stroke="#d7e2fb" strokeDasharray="8 7" strokeWidth="3" />
          <Label x={0} y={216} size={38} align="middle">
            {rate + '%'}
          </Label>
        </g>
      ))}
    </>
  );
}

function Row({ y, title, detail }: { y: number; title: string; detail: string }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <Label x={96} y={-4} size={53} display>
        {title}
      </Label>
      <Label x={96} y={46} size={37}>
        {detail}
      </Label>
      <path d="M438 0 H1113" stroke="#c5d7ff" strokeWidth="6" />
    </g>
  );
}

function Marker({ x, y, value }: { x: number; y: number; value: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="26" fill={gold} stroke={ink} strokeWidth="6" />
      <Label x={0} y={72} size={39} align="middle">
        {value}
      </Label>
    </g>
  );
}

type Action = NonNullable<RankingScene['cues'][number]['action']>;

function Ranking(props: SceneProps<RankingScene>) {
  const gradient = props.id + '-' + props.scene.data.step;

  return (
    <>
      <defs>
        <radialGradient id={gradient} cx="72%" cy="32%" r="86%">
          <stop stopColor="#3276ff" />
          <stop offset="0.6" stopColor="#154dd3" />
          <stop offset="1" stopColor="#0c328f" />
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${gradient})`} />
      {props.scene.data.step === 'quotes' ? <Quotes {...props} /> : <Comparison {...props} />}
    </>
  );
}

function Comparison(props: SceneProps<RankingScene>) {
  const { scene, frame } = props;
  const { step } = scene.data;

  const start = (name: Action) => actionFrames(scene, name)[0] ?? Infinity;

  const first = step === 'range';
  const corrected = step === 'correction';
  const signed = corrected || frame >= start('signed');

  const move = corrected ? 1 : signed ? progress(frame, start('signed'), start('signed') + 26) : 0;

  let heading = scene.heading;
  let end = axis(70);
  let maximum = '14 of 20';

  if (first) {
    const extend = start('extend');
    end = axis(60) + progress(frame, extend, extend + 25) * (axis(70) - axis(60));
    if (frame >= start('compare')) heading = 'Search finishes at 60–70%';
  } else if (corrected) {
    const reveal = start('tie');
    const confirm = start('confirm');
    const extra = progress(frame, reveal, reveal + 15) - progress(frame, confirm, confirm + 21);

    end += extra * (axis(75) - axis(70));
    if (frame < confirm) maximum = '15 of 20';

    if (frame >= confirm) heading = 'One loss confirmed';
    else if (frame >= start('hold')) heading = 'Unsettled';
    else if (frame >= reveal) heading = 'A tie is possible';
    else if (frame >= start('predict')) heading = 'Still in first place?';
  } else {
    if (signed) heading = 'If the referral signs';
    else if (frame >= start('search')) heading = 'Search finishes first';
    else if (frame >= start('lost')) heading = 'If the referral is lost';
    else if (frame >= start('check')) heading = 'Check the referral first';
    else if (frame >= start('predict')) heading = 'Enough to decide?';
  }

  if (frame >= start('referrals')) heading = 'Referrals finish first';

  const threeOpen = corrected && frame < start('confirm');
  const pending = corrected && frame < start('tie');
  const showLimit = !first || frame >= start('extend') + 17;

  return (
    <>
      <Label display x={640} y={112} size={82} align="middle" color="white">
        {heading}
      </Label>
      <Scale />
      <Row y={304} title="Search" detail={threeOpen ? '12 won, 3 open' : '12 won, 2 open'} />
      <path
        d={`M${axis(60)} 304 H${end}`}
        stroke={blue}
        strokeWidth="27"
        opacity={pending ? 0 : 1}
        strokeLinecap="round"
      />
      <circle cx={axis(60)} cy={304} r="22" fill={blue} />
      <Label x={axis(60)} y={376} size={39} color={blue} align="middle">
        12 of 20
      </Label>
      {showLimit && !pending && (
        <>
          <circle cx={end} cy={304} r="21" stroke={blue} strokeWidth="8" fill="white" />
          <Label x={end} y={376} size={39} color={blue} align="middle">
            {maximum}
          </Label>
        </>
      )}
      {pending && (
        <Label x={axis(75)} y={319} size={54} align="middle">
          ?
        </Label>
      )}
      {first ? (
        <Label x={640} y={485} size={48} align="middle" color={blue}>
          {showLimit ? 'Two more wins add 10 percentage points' : 'Two deals still open'}
        </Label>
      ) : (
        <>
          <Row
            y={452}
            title="Referrals"
            detail={signed ? 'Signed' : frame >= start('lost') ? 'Lost' : '1 open'}
          />
          <Marker
            x={axis(50 + 25 * move)}
            y={452}
            value={move === 1 ? '3 of 4' : move === 0 ? '2 of 4' : ''}
          />
        </>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: Ranking,
  validate(scene) {
    const actions = {
      quotes: ['group'],
      range: ['extend', 'compare'],
      referral: ['predict', 'check', 'lost', 'search', 'signed', 'referrals'],
      correction: ['predict', 'tie', 'hold', 'confirm', 'referrals'],
    } as const;

    const cues = scene.cues.flatMap((cue) => (cue.action ? [cue.action] : []));
    if (cues.join() !== actions[scene.data.step].join()) {
      throw new Error('The ranking reveals must follow the spoken example.');
    }
  },
} satisfies SceneRenderer<RankingScene>;
