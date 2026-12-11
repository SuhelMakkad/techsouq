import type { Trace } from '../../../../src/modules/blog/explainers/business-data-migration-checklist';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const amber = '#ffbf48';
const ink = '#101a34';
const blue = '#124bd2';

function ProjectOwners({ scene, frame }: SceneProps<Trace>) {
  const { project, source, expected, observed, projects, correct } = scene.data;
  const [map] = actionFrames(scene, 'source');
  const [imported] = actionFrames(scene, 'import');
  const [mismatch] = actionFrames(scene, 'mismatch');
  const [result] = actionFrames(scene, 'result');
  const [proposal] = actionFrames(scene, 'propose');
  const [count] = actionFrames(scene, 'count');
  const [retest] = actionFrames(scene, 'retest');
  const [workflow] = actionFrames(scene, 'workflow');
  const hold = proposal !== undefined;
  const opened = hold ? 1 : progress(frame, 0, 22);
  const proposed = hold && frame >= proposal;
  const pending = hold && frame >= retest;
  const highlight = hold
    ? progress(frame, count, count + 12) - progress(frame, count + 48, count + 64)
    : 0;
  const customer = hold ? 1 : progress(frame, map + 9, map + 22);
  const approved = hold ? 1 : progress(frame, map + 52, map + 82);
  const actual = hold ? 1 : progress(frame, imported + 28, imported + 60);
  const wrong = hold || frame >= mismatch;
  const expectedVisible = hold ? 1 : progress(frame, map + 40, map + 52);
  const importedVisible = hold ? 1 : progress(frame, imported + 16, imported + 28);
  const summary = proposed
    ? 'Proposed fix only  ·  Retest pending'
    : hold || frame >= result
      ? `${correct} of ${projects} links correct`
      : wrong
        ? 'Valid ID, wrong customer'
        : importedVisible > 0
          ? 'Rehearsal import'
          : expectedVisible > 0
            ? 'Approved customer mapping'
            : 'Original project';
  return (
    <>
      <g opacity={opened}>
        {hold && (
          <g>
            <circle cx={105} cy={67} r={38} fill={amber} />
            <path d="M96 51 V83 M114 51 V83" stroke={ink} strokeWidth={11} strokeLinecap="round" />
          </g>
        )}
        <Label display x={hold ? 170 : 67} y={91} size={73} weight={640} color="white">
          {scene.heading}
        </Label>
        <g transform={`translate(1060 66) scale(${1 + 0.075 * highlight})`}>
          <rect x={-148} y={-37} width={296} height={74} rx={37} fill="white" />
          <Label
            x={0}
            y={14}
            size={39}
            weight={640}
            align="middle"
            color={blue}
          >{`${projects} projects`}</Label>
        </g>
      </g>
      {pending ? (
        <g opacity={progress(frame, retest, retest + 10)}>
          <rect x={72} y={142} width={1136} height={384} rx={30} fill="white" />
          <path d="M499 169 V498" stroke="#dae4f6" strokeWidth={3} />
          <Label x={286} y={222} size={43} weight={640} align="middle">
            Before sign-off
          </Label>
          <Label display x={286} y={326} size={79} weight={640} align="middle" color={blue}>
            {project}
          </Label>
          <rect x={114} y={386} width={344} height={78} rx={17} fill={amber} />
          <Label x={286} y={438} size={39} weight={630} align="middle">
            Retest pending
          </Label>
          {[
            { label: `All ${projects} customer links`, at: retest + 17 },
            { label: 'Record IDs and counts', at: retest + 73 },
            { label: 'Staff workflow', at: workflow },
          ].map(({ label, at }, i) => (
            <g
              key={label}
              opacity={progress(frame, at, at + 11)}
              transform={`translate(558 ${224 + i * 109})`}
            >
              <rect
                x={0}
                y={-23}
                width={46}
                height={46}
                rx={10}
                fill="#f0f5ff"
                stroke={blue}
                strokeWidth={4}
              />
              <Label x={75} y={15} size={43} weight={560}>
                {label}
              </Label>
            </g>
          ))}
        </g>
      ) : (
        <>
          <g transform="translate(275 312)">
            <path
              d="M-180 -102 Q-180 -144 -138 -144 H-48 L0 -96 H138 Q180 -96 180 -54 V102 Q180 144 138 144 H-138 Q-180 144 -180 102Z"
              fill={blue}
              stroke="#dbebff"
              strokeWidth={6}
            />
            <rect
              x={-150}
              y={-66 - 57 * opened}
              width={300}
              height={126 + 59 * opened}
              rx={18}
              fill="#c8daff"
            />
            <rect
              x={-164}
              y={-57 - 83 * opened}
              width={328}
              height={165 + 59 * opened}
              rx={18}
              fill="white"
              opacity={opened}
            />
            <g opacity={opened}>
              <Label x={0} y={-79} size={37} align="middle">
                Project
              </Label>
              <Label display x={0} y={-1} size={81} align="middle" weight={665}>
                {project}
              </Label>
            </g>
            <rect
              x={-180}
              y={-36 + 58 * opened}
              width={360}
              height={180 - 58 * opened}
              rx={30}
              fill={customer > 0 ? '#0b2f8b' : '#3981ff'}
            />
            <g opacity={customer}>
              <Label x={0} y={65} size={32} align="middle" color="#d4e5ff">
                Source owner
              </Label>
              <Label display x={0} y={124} size={63} align="middle" weight={650} color="white">
                {source}
              </Label>
            </g>
          </g>
          {[
            {
              y: 205,
              amount: approved,
              visible: expectedVisible,
              label: proposed ? 'Required outcome' : 'Expected owner',
              value: expected,
            },
            {
              y: 388,
              amount: actual,
              visible: importedVisible,
              label: 'Imported owner',
              value: observed,
            },
          ].map(({ y, amount, visible, label, value }, index) => {
            const line = index ? amber : 'white';
            const route = `M455 395 C595 395 548 ${y} 686 ${y}`;
            const dashed = !index && importedVisible > 0;
            const length = index ? 232 : 321;
            return (
              <g key={value} opacity={visible}>
                <path
                  d={route}
                  opacity={Math.min(1, amount * 5)}
                  stroke={line}
                  strokeWidth={12}
                  strokeLinecap="round"
                  strokeDasharray={dashed ? '12 23' : length}
                  strokeDashoffset={dashed ? 0 : length * (1 - amount)}
                  fill="none"
                />
                <path
                  opacity={Math.max(0, amount * 4 - 3)}
                  d={`M673 ${y - 20} L696 ${y} L673 ${y + 20}`}
                  stroke={line}
                  strokeWidth={12}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x={737} y={y - 78} width={471} height={156} rx={25} fill={line} />
                <Label x={972} y={y - 21} size={39} align="middle">
                  {label}
                </Label>
                <Label
                  display
                  x={972}
                  y={y + 55}
                  size={81}
                  align="middle"
                  weight={680}
                  color={index ? ink : blue}
                >
                  {value}
                </Label>
                {index === 1 && wrong && (
                  <g transform={`translate(1148 ${y + 27})`}>
                    <circle r={26} fill={ink} />
                    <path
                      d="M-9 -9 L9 9 M-9 9 L9 -9"
                      stroke={amber}
                      strokeWidth={6}
                      strokeLinecap="round"
                    />
                  </g>
                )}
              </g>
            );
          })}
          <g opacity={opened}>
            <Label x={640} y={541} size={49} weight={610} color="white" align="middle">
              {summary}
            </Label>
          </g>
        </>
      )}
    </>
  );
}

export default {
  kind: 'custom',
  Component: ProjectOwners,
  background: 'grid',
  validate({ data }) {
    if (data.expected === data.observed || data.correct !== data.projects - 1) {
      throw new Error('The rehearsal must retain the single incorrect owner.');
    }
  },
} satisfies SceneRenderer<Trace>;
