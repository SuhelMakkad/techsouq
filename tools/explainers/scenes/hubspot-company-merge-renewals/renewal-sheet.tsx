import type { RenewalScene } from '../../../../src/modules/blog/explainers/hubspot-company-merge-renewals';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

const ink = '#101a34';
const blue = '#164dd3';
const saffron = '#ffbb3e';
const paleBlue = '#dfeaff';
const columns = [109, 345, 653, 916];

function RenewalSheet({ scene, frame }: SceneProps<RenewalScene>) {
  const { stage, rows } = scene.data;
  const isStored = stage === 'stored';
  const isRefresh = stage === 'refresh';
  const isMap = stage === 'map';
  const isCheck = stage === 'check';

  const cue = (action: RenewalScene['cues'][number]['action']) => {
    if (!action) return Infinity;

    return actionFrames(scene, action)[0] ?? Infinity;
  };

  const matchesShown = frame >= cue('matches');
  const keptPrimary = frame >= cue('primary');
  const mapped = frame >= cue('map');
  const separate = frame >= cue('separate');
  const wrong = frame >= cue('wrong');
  const hold = frame >= cue('hold');
  const corrected = frame >= cue('correct');
  const release = frame >= cue('release');

  let columnsForStage = ['Renewal', 'Customer', 'Stored ID', ''];
  let subtitle = 'Fictional renewal sheet';
  let result = 'Keep both Harbor Lift renewals.';
  let caution = false;

  if (isRefresh) {
    columnsForStage = ['Renewal', 'Customer', 'Stored ID', 'Lookup'];
    subtitle = `Current export: Harbor ${keptPrimary ? '101' : '303'} · Canal 404`;
    result = matchesShown
      ? `${keptPrimary ? '2' : '1'} of 3 rows match`
      : 'Which renewals match this export?';
  }

  if (isMap) {
    columnsForStage = ['Renewal', 'Customer', 'Stored ID', 'Current ID'];
    subtitle = 'Verified map for the new-ID example';
    result = mapped
      ? 'Both Harbor Lift renewals stay.'
      : 'Point the old IDs to the current company.';
  }

  if (isCheck) {
    columnsForStage = ['Renewal', 'Approved ID', 'Lookup ID', 'Row check'];
    subtitle = 'Compare with the contract register';
    caution = wrong && !corrected;
    result = 'Three rows match. Is each customer right?';

    if (hold && caution) result = 'Hold reminders. R-22 has the wrong customer.';
    if (corrected) result = 'R-22 points to Harbor Lift again.';
    if (release) result = 'One row per renewal. Check company and date.';
  }

  const storedCues = [cue('first'), cue('second'), cue('third')];
  const firstRowY = 306;

  return (
    <>
      <Label display x={76} y={112} size={76} color="white">
        {scene.heading}
      </Label>
      <Label x={80} y={173} size={37} color="white">
        {subtitle}
      </Label>
      <rect x="75" y="221" width="1130" height="253" rx="24" fill="white" />
      {columnsForStage.map((label, index) => (
        <Label key={index} x={columns[index]} y={264} size={31} color={blue} weight={650}>
          {label}
        </Label>
      ))}

      {rows.map((row, index) => {
        const y = firstRowY + index * 61;
        const inMerge = row.stored !== row.approved;
        const showsWrong = row.renewal === 'R-22' && caution;
        const isExactMatch = row.stored === (keptPrimary ? '101' : '303') || !inMerge;
        const activeCue = isStored ? storedCues[index] : isMap && inMerge ? cue('map') : -18;
        const reveal = progress(frame, activeCue, activeCue + 16);

        const values = [row.renewal, row.customer, row.stored, ''];
        let rowColor = index % 2 === 1 ? '#f3f7ff' : 'white';

        if (isRefresh && matchesShown) {
          values[3] = isExactMatch ? 'Match' : 'Missing';
          if (!isExactMatch) rowColor = '#fff1d0';
        }

        if (isMap) {
          values[3] = mapped ? row.approved : '—';
          if (inMerge && mapped) rowColor = paleBlue;
        }

        if (isCheck) {
          values[1] = row.approved;
          values[2] = showsWrong ? '404' : row.approved;
          values[3] = wrong ? (showsWrong ? 'Wrong' : 'Pass') : '';
          if (showsWrong) rowColor = '#fff1d0';
        }

        return (
          <g key={row.renewal}>
            <rect x="94" y={y - 26} width="1092" height="57" rx="11" fill={rowColor} />
            <g opacity={isStored ? 0.35 + 0.65 * reveal : 1}>
              {values.map((value, column) => (
                <Label
                  key={column}
                  x={columns[column]}
                  y={y + 14}
                  size={36}
                  weight={column === 0 ? 700 : 550}
                >
                  {value}
                </Label>
              ))}
            </g>
            {isMap && separate && inMerge && (
              <rect
                x="94"
                y={y - 26}
                width="1092"
                height="57"
                rx="11"
                fill="none"
                stroke={blue}
                strokeWidth="3"
              />
            )}
          </g>
        );
      })}

      <rect x="75" y="491" width="1130" height="67" rx="19" fill={caution ? saffron : ink} />
      <Label x={109} y={537} size={40} color={caution ? ink : 'white'} weight={650}>
        {result}
      </Label>
    </>
  );
}

export default {
  kind: 'custom',
  Component: RenewalSheet,
  background: 'grid',
  validate({ data }) {
    if (data.rows.length !== 3 || new Set(data.rows.map((row) => row.renewal)).size !== 3) {
      throw new Error('The merge example needs three distinct renewal rows.');
    }
  },
} satisfies SceneRenderer<RenewalScene>;
