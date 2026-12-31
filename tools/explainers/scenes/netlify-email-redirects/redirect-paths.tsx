import { actionFrames, type CustomScene } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const actions = {
  letter: ['link'],
  remove: ['first', 'remove', 'again'],
  mark: ['restore', 'marked', 'bookmark'],
  check: ['verify', 'hold'],
} as const;

type Action = (typeof actions)[keyof typeof actions][number];
type Routes = CustomScene<{ view: keyof typeof actions }, Action>;

const ink = '#101a34';
const blue = '#154dd3';
const gold = '#ffbb3e';

function Pot() {
  return (
    <g>
      <path
        d="M-49 -89 H49 Q17 -59 59 -31 C114 6 75 69 39 89 H-39 C-75 69 -114 6 -59 -31 Q-17 -59 -49 -89"
        fill={gold}
      />
      <ellipse cy="-89" rx="51" ry="10" fill={ink} stroke={gold} strokeWidth="8" />
      <path
        d="M-74 -12 Q0 17 74 -12 M-78 12 Q0 41 78 12"
        fill="none"
        stroke={ink}
        strokeWidth="9"
      />
    </g>
  );
}

function Ticket({ reveal }: { reveal: number }) {
  return (
    <g>
      <rect x="122" y="166" width="1036" height="345" rx="32" fill={ink} />
      <rect x="122" y="155" width="1036" height="345" rx="32" fill="white" />
      <path
        d="M388 170 V485"
        stroke={blue}
        strokeOpacity="0.45"
        strokeWidth="4"
        strokeDasharray="10 12"
      />
      <g transform="translate(254 328)">
        <Pot />
      </g>
      <Label x={447} y={237} size={38} color={blue}>
        Studio newsletter
      </Label>
      <Label x={443} y={333} size={86} display>
        Book Pottery
      </Label>
      <g opacity={reveal} transform={`translate(0 ${(1 - reveal) * 16})`}>
        <rect x="440" y="378" width="173" height="75" rx="17" fill={blue} />
        <Label x={526} y={430} size={43} align="middle" color="white">
          id=14
        </Label>
        <Label x={653} y={430} size={43} align="middle">
          +
        </Label>
        <rect x="696" y="378" width="413" height="75" rx="17" fill={ink} />
        <Label x={902} y={428} size={40} align="middle" color="white">
          utm_source=news
        </Label>
      </g>
    </g>
  );
}

function Rule({
  y,
  name,
  detail,
  active,
  marked = false,
}: {
  y: number;
  name: string;
  detail: string;
  active: number;
  marked?: boolean;
}) {
  return (
    <g transform={`translate(90 ${y})`}>
      <rect width="501" height="120" rx="23" fill={marked ? gold : 'white'} />
      <Label x={28} y={49} size={39} weight={700}>
        {name}
      </Label>
      <Label x={28} y={94} size={34}>
        {detail}
      </Label>
      <path
        d="M501 60 H648"
        pathLength="1"
        stroke="white"
        strokeWidth="8"
        strokeDasharray="1"
        strokeDashoffset={1 - active}
      />
      <path
        d="M624 42 L648 60 L624 78"
        fill="none"
        stroke="white"
        strokeWidth="8"
        opacity={active}
      />
    </g>
  );
}

function Demo({ scene, frame, id }: SceneProps<Routes>) {
  const { view } = scene.data;
  const field = `${id}-${view}-field`;
  const grid = `${id}-${view}-grid`;

  function cue(action: Action, frames = 15) {
    const [start] = actionFrames(scene, action);
    return start === undefined ? 0 : progress(frame, start, start + frames);
  }

  const removed = view === 'remove' ? cue('remove') : 1 - cue('restore');
  const showMark = view === 'mark' && removed < 1;
  const original = cue('first') * (1 - removed);
  const again = view === 'mark' ? removed : cue('again');
  const marked = cue('marked');
  const bookmark = cue('bookmark');

  return (
    <>
      <defs>
        <radialGradient id={field} cx="76%" cy="35%" r="84%">
          <stop stopColor="#3276ff" />
          <stop offset="0.58" stopColor={blue} />
          <stop offset="1" stopColor="#0c328f" />
        </radialGradient>
        <pattern id={grid} width="46" height="46" patternUnits="userSpaceOnUse">
          <path d="M0 46 V0 H46" stroke="white" strokeOpacity=".09" fill="none" />
          <circle r="2" fill="white" fillOpacity=".24" />
        </pattern>
      </defs>
      <rect width="1280" height="720" fill={`url(#${field})`} />
      <rect width="1280" height="720" fill={`url(#${grid})`} />
      <Label display x={640} y={108} size={86} align="middle" color="white">
        {scene.heading}
      </Label>
      {view === 'letter' ? (
        <Ticket reveal={cue('link', 22)} />
      ) : view === 'check' ? (
        <>
          <Label x={640} y={195} size={46} color="white" align="middle">
            Direct link • Keep the ID and tag rule
          </Label>
          <g>
            <rect x="105" y="240" width="1070" height="174" rx="26" fill="white" />
            <g transform="translate(215 332) scale(.64)">
              <Pot />
            </g>
            <Label x={317} y={303} size={36} color={blue}>
              Expect on site
            </Label>
            <Label x={315} y={376} size={65} display>
              Pottery
            </Label>
            <g opacity={1 - cue('verify', 8)}>
              <Label x={900} y={344} size={44} align="middle" color={blue}>
                14 + newsletter
              </Label>
            </g>
            <g opacity={cue('verify', 20)}>
              <rect x="666" y="272" width="467" height="110" rx="55" fill={blue} />
              <Label x={899} y={344} size={50} color="white" align="middle">
                Book class 14
              </Label>
            </g>
          </g>
          <g opacity={cue('hold')}>
            <rect x="216" y="452" width="848" height="94" rx="24" fill={gold} />
            <Label x={640} y={516} size={50} weight={700} align="middle">
              Wrong class? Hold the switch.
            </Label>
          </g>
        </>
      ) : (
        <>
          <Label x={640} y={191} size={43} align="middle" color="white">
            {bookmark > 0
              ? 'Compare the email and bookmark'
              : 'Newsletter link • id=14 + utm_source=news'}
          </Label>
          <rect x="92" y="240" width="497" height="116" rx="23" fill={ink} fillOpacity=".42" />
          {removed > 0.8 && (
            <Label x={340} y={312} size={40} align="middle" color="white">
              Email rule deleted
            </Label>
          )}
          <g opacity={1 - removed} transform={`translate(0 ${-removed * 24})`}>
            <Rule
              y={238}
              name="Email rule"
              detail={showMark ? 'ID + tag to /marked/14' : 'ID + tag'}
              active={marked}
              marked={showMark}
            />
          </g>
          <Rule
            y={411}
            name="Number rule"
            detail={bookmark > 0 ? 'Bookmark • ID only' : 'ID'}
            active={again + bookmark}
          />
          {original > 0 && (
            <g opacity={original}>
              <path
                d="M591 298 H632 V471 H591 M632 385 H738 M718 367 L738 385 L718 403"
                stroke="white"
                fill="none"
                strokeWidth="7"
              />
            </g>
          )}
          <g transform={`translate(769 ${325 + (again + bookmark) * 86})`}>
            {original + again + marked === 0 && (
              <Label x={214} y={76} size={52} align="middle" color="white">
                First path?
              </Label>
            )}
            <g opacity={original + again + bookmark}>
              <rect width="430" height="120" rx="23" fill={ink} />
              <Label x={215} y={79} size={54} color="white" align="middle">
                /classes/14
              </Label>
            </g>
          </g>
          <g opacity={marked}>
            <rect x="769" y="238" width="430" height="120" rx="23" fill={gold} />
            <Label x={984} y={317} size={54} align="middle">
              /marked/14
            </Label>
          </g>
        </>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: Demo,
  validate(scene) {
    const expected = actions[scene.data.view];
    const actual = scene.cues.flatMap((cue) => (cue.action ? [cue.action] : []));

    if (!expected || expected.join() !== actual.join()) {
      throw new Error('Check the redirect demonstration and the order of its cues.');
    }
  },
} satisfies SceneRenderer<Routes>;
