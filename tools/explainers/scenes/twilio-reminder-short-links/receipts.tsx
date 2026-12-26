import { actionFrames, type CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

type Receipts = CustomScene<{ mode: 'parts' | 'fees' | 'quotes' }>;
type Props = SceneProps<Receipts>;

const ink = '#101a34';
const blue = '#154dd3';
const gold = '#ffbb3e';

function cue(scene: Receipts, action: string) {
  const [start] = actionFrames(scene, action);
  return start ?? Infinity;
}

function Receipt({ scene, frame, app }: Props & { app: boolean }) {
  const fees = scene.data.mode === 'fees';
  const arrived = fees || frame >= cue(scene, app ? 'next' : 'first');
  const shorter = fees ? 1 : progress(frame, cue(scene, 'short') + 48, cue(scene, 'short') + 76);
  const saved = fees || frame >= cue(scene, 'saving');

  const counted = frame >= cue(scene, 'counted');
  const added = frame >= cue(scene, 'added');
  const total = frame >= cue(scene, 'cost');

  const printed = progress(frame, 0, 18);
  const height = 214 + (fees ? 154 : 0) * printed;
  const edge = 'l-10 10 -10 -10 '.repeat(25);

  return (
    <g transform={`translate(${app ? 684 : 96} 172)`}>
      <rect x="-14" y="-12" width="528" height="30" rx="15" fill={ink} />
      <path d={`M0 0H500V${height}${edge}Z`} fill="white" />
      <rect y="0" width="500" height="14" fill="#d9e4fc" />
      <circle cx="52" cy="64" r="26" fill="none" stroke={blue} strokeWidth="5" />
      <path d="M52 47V64L65 72" stroke={blue} strokeWidth="5" strokeLinecap="round" fill="none" />
      <Label x={98} y={79} size={45} display>
        {app ? 'App timer' : 'Twilio timer'}
      </Label>
      <path d="M26 105H474" stroke="#a5b6d5" strokeWidth="3" strokeDasharray="10 8" />
      <Label x={250} y={166} size={44} align="middle" weight={650}>
        {arrived ? '5,000 texts / month' : 'Booking reminders'}
      </Label>

      {!fees && (
        <g transform="translate(0 264)">
          <rect x="0" y="0" width="500" height="86" rx="20" fill={ink} />
          <Label x={250} y={57} size={42} align="middle" color="white">
            {saved
              ? '$59 less in segments'
              : shorter > 0.5
                ? '1 part per text'
                : '2 parts per text'}
          </Label>
          <rect width={500 - 250 * shorter} y="-19" rx="6" height="12" fill="white" />
        </g>
      )}

      {fees && (
        <g opacity={printed}>
          <Label x={30} y={227} size={38} color={blue}>
            Segments
          </Label>
          <Label x={470} y={227} size={38} align="end" color={blue}>
            Save $59
          </Label>
          <Label x={30} y={282} size={36}>
            New fee
          </Label>
          <Label x={470} y={282} size={36} align="end">
            {app ? (added ? '$75' : '?') : counted ? '$0' : '?'}
          </Label>

          {((!app && counted) || (app && total)) && (
            <g>
              <rect x="18" y="300" width="464" height="64" rx="12" fill={app ? gold : ink} />
              <Label
                x={250}
                y={345}
                size={40}
                weight={700}
                align="middle"
                color={app ? ink : 'white'}
              >
                {app ? 'Costs $16 more' : 'Save $59'}
              </Label>
            </g>
          )}
        </g>
      )}
    </g>
  );
}

function Quotes({ frame, scene }: Props) {
  const shows = (action: string) => frame >= cue(scene, action);
  const move = cue(scene, 'second') + 47;
  const position = progress(frame, move, move + 24);
  const second = frame >= move;

  return (
    <g>
      <rect x="76" y="156" width="1128" height="388" rx="30" fill="white" />
      <Label x={640} y={228} size={51} align="middle" display>
        {shows('limit') ? 'Long app links save $192 a year' : 'Long app links save $16 a month'}
      </Label>
      {shows('base') && (
        <Label x={640} y={292} size={39} color={blue} align="middle">
          Shorten both for $500. Pay how much more?
        </Label>
      )}

      {!shows('offer') && (
        <g>
          {Array.from({ length: 12 }, (_, month) => {
            const x = 160 + 81 * month;
            const printed = progress(frame, month * 4, month * 4 + 12);
            return (
              <g
                key={month}
                transform={`translate(${x} ${351 + 24 * (1 - printed)})`}
                opacity={printed}
              >
                <rect width="69" height="91" rx="9" fill="#e2ecff" />
                <rect width="69" height="19" rx="7" fill={blue} />
                <Label x={34} y={66} size={32} align="middle">
                  $16
                </Label>
              </g>
            );
          })}
          <Label x={640} y={506} size={42} align="middle">
            {shows('limit') ? '12 × $16 = $192' : 'One year of reminders'}
          </Label>
        </g>
      )}

      {shows('offer') && (
        <g>
          <rect x="160" y="358" width="960" height="16" rx="8" fill="#d9e4fc" />
          <rect x="160" y="358" width={400 + 400 * position} height="16" rx="8" fill={blue} />
          <path d="M928 337V391" stroke={ink} strokeWidth="5" strokeDasharray="8 5" />
          <circle
            cx={560 + 400 * position}
            cy="366"
            r="16"
            fill={second ? gold : blue}
            stroke={ink}
            strokeWidth="4"
          />
          <Label x={160} y={420} size={33} align="middle">
            $0
          </Label>
          <Label x={928} y={420} size={33} align="middle">
            $192 tie
          </Label>
          <Label x={1120} y={420} size={33} align="middle">
            $240
          </Label>

          <rect x="124" y="448" width="1032" height="76" rx="18" fill={second ? gold : ink} />
          <Label x={640} y={501} size={45} color={second ? ink : 'white'} align="middle">
            {shows('result')
              ? '$200 extra? Choose both for $500'
              : second
                ? '$200 extra for Twilio only?'
                : shows('second')
                  ? 'Pay $100 extra for Twilio only'
                  : '$100 extra for Twilio only?'}
          </Label>
        </g>
      )}
    </g>
  );
}

function Lesson(props: Props) {
  const { scene, frame, id } = props;
  const backdrop = id + '-' + scene.data.mode;
  const quotes = scene.data.mode === 'quotes';
  const fees = scene.data.mode === 'fees';
  const note = fees
    ? frame >= cue(scene, 'used')
      ? 'Monthly allowance used up'
      : frame >= cue(scene, 'counted')
        ? 'Scheduling already counts'
        : 'US example · monthly change'
    : frame >= cue(scene, 'short')
      ? 'US example · switch to short links'
      : frame >= cue(scene, 'fixed')
        ? 'US example · fixed wording'
        : 'US example · booking reminders';

  return (
    <>
      <defs>
        <radialGradient id={backdrop} cx="70%" cy="30%" r="80%">
          <stop stopColor="#3276ff" />
          <stop offset="0.58" stopColor={blue} />
          <stop offset="1" stopColor="#0c328f" />
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${backdrop})`} />

      <Label display x={640} y={quotes ? 105 : 85} size={80} color="white" align="middle">
        {scene.heading}
      </Label>
      {quotes ? (
        <Quotes {...props} />
      ) : (
        <>
          <Label x={640} y={136} size={36} color="white" align="middle">
            {note}
          </Label>
          <Receipt {...props} app={false} />
          <Receipt {...props} app />
        </>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: Lesson,
  validate(scene) {
    const actions = {
      parts: 'ask fixed first next short saving',
      fees: 'fee counted used predict added cost',
      quotes: 'leave limit base offer second result',
    };

    if (scene.cues.map((item) => item.action).join(' ') !== actions[scene.data.mode]) {
      throw new Error('Check the receipt animation cues for ' + scene.heading);
    }
  },
} satisfies SceneRenderer<Receipts>;
