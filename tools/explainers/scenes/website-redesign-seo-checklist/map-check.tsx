import type { PlannerScene } from '../../../../src/modules/blog/explainers/website-redesign-seo-checklist';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const blue = '#164dd0';
const gold = '#ffb938';
const decisions = [
  { label: 'Keep', mark: 'M-26 -10 H26 M-26 10 H26', at: 0 },
  { label: 'Move', mark: 'M-30 0 H29 M9 -19 L29 0 L9 19', at: 14 },
  {
    label: 'Merge',
    mark: 'M-30 -19 C-6 -19 -17 0 3 0 H30 M-30 19 C-6 19 -17 0 3 0 M16 -14 L30 0 L16 14',
    at: 29,
  },
  { label: 'Remove', mark: 'M-20 -20 L20 20 M-20 20 L20 -20', at: 44 },
];
const order = ['plan', 'limits', 'clear', 'check', 'error', 'restore', 'recheck'] as const;

function MapCheck({ scene, frame }: SceneProps<PlannerScene>) {
  const { source, destination, row, error, count } = scene.data;
  const [plan, limits, clear, check, invalid, restore, recheck] = order.map(
    (action) => actionFrames(scene, action)[0],
  );
  const compact = progress(frame, plan, plan + 25);
  const form = progress(frame, clear - 20, clear);
  const blank = frame >= clear + 32 && frame < restore + 12;
  const problem = frame >= invalid && blank;
  const done = frame >= recheck + 20;
  const pressAt = frame < recheck ? check + 8 : recheck + 3;
  const press = Math.sin(Math.PI * progress(frame, pressAt, pressAt + 17));

  return (
    <>
      {decisions.map(({ label, mark, at }, i) => {
        const reveal = progress(frame, at, at + 13);
        const x = 190 + i * 300;
        const active = label === 'Move' && form > 0.5;
        return (
          <g
            key={label}
            transform={`translate(${x} ${220 - 146 * compact + 18 * (1 - reveal)})`}
            opacity={reveal}
          >
            <circle r={60 - 21 * compact} fill={label === 'Remove' ? gold : 'white'} />
            <path
              d={mark}
              transform={`scale(${1 - 0.32 * compact})`}
              fill="none"
              stroke={label === 'Remove' ? '#101a34' : blue}
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Label
              display
              x={0}
              y={151 - 61 * compact}
              size={70 - 22 * compact}
              align="middle"
              weight={640}
              color="white"
            >
              {label}
            </Label>
            {active && (
              <path d="M-56 108 H56" stroke="white" strokeLinecap="round" strokeWidth="7" />
            )}
          </g>
        );
      })}

      <g transform={`translate(0 ${(1 - compact) * 35})`} opacity={Math.max(0, 2 * compact - 1)}>
        <rect x="46" y="208" width="1188" height="340" rx="28" fill="#fff" />
        {form < 1 && (
          <g opacity={1 - form}>
            <Label display x={640} y={333} size={80} weight={640} align="middle">
              {scene.heading}
            </Label>
            <g opacity={progress(frame, limits, limits + 15)}>
              <Label x={640} y={417} size={42} align="middle">
                {'Test live pages separately.\nRankings can change.'}
              </Label>
            </g>
          </g>
        )}

        <g opacity={form}>
          <Label display x={86} y={285} size={51} weight={650}>{`URL ${row} · ${source}`}</Label>
          <Label x={85} y={348} size={32} color="#455576">
            Destination path
          </Label>
          <rect
            x="84"
            y="366"
            width="683"
            height="88"
            rx="14"
            fill="#f7f9ff"
            stroke={problem ? '#9c5200' : blue}
            strokeWidth="4"
          />
          {frame >= clear && frame < clear + 32 && (
            <rect x="106" y="379" width="358" height="62" rx="5" fill="#c2d7ff" />
          )}
          {blank ? (
            <path d="M114 386 V434" stroke={blue} strokeWidth="4" />
          ) : (
            <Label x={112} y={425} size={45}>
              {destination}
            </Label>
          )}
          <g transform={`translate(999 410) scale(${1 - 0.06 * press})`}>
            <rect x="-192" y="-45" width="384" height="90" rx="45" fill={blue} />
            <Label x={0} y={13} size={40} color="white" align="middle" weight={640}>
              Check my map
            </Label>
          </g>
          {(problem || done) && (
            <g transform="translate(110 501)">
              <circle r="24" fill={problem ? gold : blue} />
              {problem ? (
                <Label x={0} y={13} size={37} align="middle" weight={750}>
                  !
                </Label>
              ) : (
                <path
                  d="M-11 0 L-3 8 L11 -9"
                  stroke="white"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              )}
              <Label x={45} y={12} size={36} weight={600}>
                {problem ? error : `${count} URLs checked. No mapping issues found.`}
              </Label>
            </g>
          )}
        </g>
      </g>
    </>
  );
}

export default {
  kind: 'custom',
  Component: MapCheck,
  background: 'grid',
  validate(scene) {
    const actions = scene.cues.flatMap((cue) => (cue.action ? [cue.action] : []));
    if (!scene.data.error || actions.join() !== order.join()) {
      throw new Error(
        'Show the missing destination error before restoring and rechecking the map.',
      );
    }
  },
} satisfies SceneRenderer<PlannerScene>;
