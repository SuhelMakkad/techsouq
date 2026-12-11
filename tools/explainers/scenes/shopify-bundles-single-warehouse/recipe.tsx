import type { Recipe } from '../../../../src/modules/blog/explainers/shopify-bundles-single-warehouse';
import { actionFrames } from '../../../../src/modules/blog/utils/explainer';
import { Cup, Sleeve } from '../../components/gift-kit';
import { Label } from '../../components/label';
import { progress } from '../../progress';
import type { SceneProps, SceneRenderer } from '../../scene-renderer';

function Sample({ wrap }: { wrap: number }) {
  return (
    <>
      <circle
        r="233"
        fill="#9fcaff"
        fillOpacity=".15"
        stroke="#fff"
        strokeOpacity=".3"
        strokeWidth="2"
      />
      <circle
        r="256"
        fill="none"
        stroke="white"
        strokeDasharray="2 14"
        strokeWidth="4"
        strokeOpacity=".5"
      />
      <ellipse cy="159" rx="189" ry="19" fill="#051b64" fillOpacity=".44" />
      <g transform="translate(0 -56) scale(2.98)">
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(${side * (49 - 19 * wrap)} ${-10 * (1 - wrap)})`}>
            <Cup left={side < 0} />
          </g>
        ))}
        <g transform={`translate(0 ${56 - 10 * wrap})`}>
          <Sleeve wrap={wrap} />
        </g>
      </g>
      {[
        [-218, -193, 1],
        [224, -162, 0.65],
        [215, 139, 0.85],
      ].map(([x, y, scale]) => (
        <path
          key={x}
          transform={`translate(${x} ${y}) scale(${scale})`}
          d="M0-30Q3-3 27 0Q3 3 0 30Q-3 3-27 0Q-3-3 0-30"
          fill="#ffcc68"
        />
      ))}
    </>
  );
}

function RecipeShot({ scene, frame }: SceneProps<Recipe>) {
  if (scene.data.shot === 'check') {
    const [stock] = actionFrames(scene, 'stock');
    const [limits] = actionFrames(scene, 'limits');
    const prompts = [
      [stock, 'Check Available stock\nat each location.'],
      [limits, 'Which part runs out first?'],
      [limits + 30, 'What must the other\nwarehouse keep?'],
    ] as const;
    return (
      <>
        <g transform="translate(290 300) scale(.8)">
          <Sample wrap={1} />
        </g>
        <Label display x={531} y={125} size={77} weight={650} color="white">
          {scene.heading}
        </Label>
        {prompts.map(([start, prompt], i) => {
          const show = progress(frame, start, start + 12);
          return (
            <g
              key={prompt}
              transform={`translate(560 ${[220, 356, 459][i] + 12 * (1 - show)})`}
              opacity={show}
            >
              <circle cy="-15" r="26" fill="#ffcc68" />
              <Label x={0} y={-3} size={34} weight={700} align="middle">
                {String(i + 1)}
              </Label>
              <Label x={50} y={0} size={46} color="white">
                {prompt}
              </Label>
            </g>
          );
        })}
      </>
    );
  }

  const [ask] = actionFrames(scene, 'ask');
  const [wrap] = actionFrames(scene, 'wrap');
  const recipe = frame >= wrap;
  const question = frame >= ask;
  const start = recipe ? wrap : question ? ask : 0;
  const enter = progress(frame, start, start + 14);
  const packed = 1 - progress(frame, wrap, wrap + 16) + progress(frame, wrap + 38, wrap + 64);
  return (
    <>
      <g transform={`translate(950 296) scale(${0.93 + progress(frame, 0, 19) * 0.07})`}>
        <Sample wrap={packed} />
      </g>
      <Label x={76} y={109} size={36} color="#ffda87" weight={650}>
        {recipe ? 'One gift kit' : 'Shopify Bundles · Fictional shop'}
      </Label>
      <g transform={`translate(0 ${18 * (1 - enter)})`} opacity={0.3 + 0.7 * enter}>
        <Label
          display
          x={70}
          y={recipe ? 269 : 239}
          size={question && !recipe ? 100 : 123}
          color="white"
          weight={650}
        >
          {recipe ? '2 cups\n+ 1 sleeve' : question ? scene.heading : 'Parts for\n4 gift kits'}
        </Label>
      </g>
    </>
  );
}

export default {
  kind: 'custom',
  background: 'grid',
  Component: RecipeShot,
  validate(scene) {
    const actions = scene.data.shot === 'opening' ? 'ask wrap' : 'stock limits';
    if (
      scene.cues
        .map((cue) => cue.action)
        .filter(Boolean)
        .join(' ') !== actions
    ) {
      throw new Error(`Expected recipe cues: ${actions}`);
    }
  },
} satisfies SceneRenderer<Recipe>;
