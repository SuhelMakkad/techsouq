# Blog video explainers

Make a short explainer video for every new blog post. Start with the question the reader brought to the page. Give them enough information to predict an answer, show exactly why it works, then give them a way to test it.

[Watch the booking example](../public/videos/blog/online-booking-availability-requirements/explainer.mp4) · [Read the storyboard](../src/modules/blog/explainers/online-booking-availability-requirements.ts) · [See the article and planner](../src/content/blog/online-booking-availability-requirements.mdx)

## Plan the lesson

Write the final test before recording. For the bicycle studio, a viewer should be able to pick a start, explain why a free work bay alone is insufficient, and predict what changes if cleanup takes zero minutes.

| Time | What the viewer sees | What it establishes |
| --- | --- | --- |
| 0:00 | A dial runs to 40, pauses, then adds 10 minutes in gold. | The rider leaves after 40 minutes. The mechanic and bay are occupied for 50. |
| 0:09 | A 09:00 visit ends at 09:40. Cleanup reaches the reservation at 09:50. | Two bookings can meet at the same instant. |
| 0:17 | The same visit slides to 09:15. The reservation stays put. | The last five minutes of fitting and ten minutes of cleanup overlap the reservation. |
| 0:27 | A 10:30 fitting ends at 11:10. The mechanic’s break starts at 11:15. Pause before revealing cleanup. | The fitting fits. Cleanup alone rules out the slot because it ends at 11:20. |
| 0:39 | A booking screen offers a choice of all three starts. It keeps 09:00. | Recheck both calendars at confirmation. The result applies to these three candidates. |

The third example matters. Removing cleanup still leaves 09:15 in conflict, so that case alone cannot demonstrate why a buffer changes availability. In the planner, reset the example, change only cleanup to zero and check available starts. **10:30 and 11:45 appear** alongside 09:00 and 11:30. The first now clears the break. The second now clears closing time.

Before starting another story, fill in these four lines.

- **Question** — What can the viewer decide in under a minute?
- **Visible change** — Which value moves, and what stays fixed for comparison?
- **Prediction** — Which plausible case would be wrong if the viewer forgot the key rule?
- **Follow-through** — What one input can the reader change, and what result should they see?

Reuse the article’s worked example, including its [assumptions and limits](blog-generation-guide.md#the-quality-bar). Introduce one constraint at a time. Keep the longer explanation and sources in the article. If a single diagram explains the answer, walk the viewer through it one step at a time.

## Design the scene around the question

When generating an explainer, **design the clearest visual for each step before looking at the available layouts**. This applies equally to a human author and an AI coding agent. Write down the object the reader needs to follow, the change they need to notice and the evidence that resolves their question. Sketch the first and last frame in words. Then decide which parts to reuse.

- **Reuse a component** for a familiar element such as a label, a scale or a check mark. Put shared drawing primitives in [components](../tools/explainers/components/) and use [progress](../tools/explainers/progress.ts) for frame-based easing.
- **Reuse a whole scene** when the existing visual already makes the comparison obvious. A schedule works for overlapping bookings because the reader can see two activities competing for the same time.
- **Create a new scene** whenever the lesson calls for another view. For a duplicate import, follow one record through two attempts and show whether a second row appears. For a cancelled order, trace a held item back into sellable stock. Build the specific interface, illustration or animation that explains the cause.

Compare the plan with recent explainers. If the opening, sequence or closing looks familiar, check whether the same structure helps this reader. A single continuous demonstration can be enough. The booking video's dial, timelines and ticket are one possible sequence. Preserve the brand and let the subject determine the composition, number of scenes and duration.

### Motion design

| Decision | Direction |
| --- | --- |
| Focus | Give the eye one change to follow at a time. Keep reference points steady during comparisons. Reveal a result after the viewer has seen its cause. |
| Timing | Start the movement on the spoken cue. At 30 fps, try 10–16 frames for emphasis and 20–36 for movement across a diagram. Hold a settled result for a couple of seconds or longer if the reader needs to compare numbers. |
| Continuity | Set the incoming scene’s `transition` to `'cut'` for a continuous comparison. The default `'rise'` introduces a new layout over 16 frames. Use `{ iris: [cx, cy, radius] }` only when a point of interest motivates the reveal. Choose a radius that reaches the farthest corner. |
| Type | Use `Label` with `display` for Roobert headings, which fall back to Figtree. Use Inter for supporting text. Start around 80–104 px for the main question and 36–48 px for important labels at 1280 × 720. Shorten copy before reducing the size. |
| Color | Use Techsouq blue for the primary action, ink for reference values and saffron for an exception or added quantity. Pair color with a label, shape, pattern or mark. Keep each color's meaning stable through the example. |
| Composition | Keep essential information above y = 560 and leave the poster’s lower left clear for Play. Check the full picture at phone width. Avoid flashing, decorative camera moves and motion behind text being read. |

### Choose the medium

- Use Remotion for diagrams or changing values that need to stay in sync with the article and its calculator.
- Record the real interface when a reader needs to reproduce a vendor’s click sequence. Include the product version in the notes so the recording can be checked after an update.
- Consider [Motion Canvas](https://motioncanvas.io/docs/) for a bespoke vector sequence that needs its own animation model. Its [export workflow](https://motioncanvas.io/docs/rendering/) is separate from the commands below.

## Preview and render

Astro serves checked-in media with a native video player. The separate Remotion project is only needed for authoring. See the [rendering guide](https://www.remotion.dev/docs/render) and check the [applicable license](https://www.remotion.dev/pricing) before a rollout.

From the repository root, install both sets of dependencies. The renderer uses the same Chrome discovery as the cover generator. Set `CHROME_PATH` to choose a specific local Chromium executable.

```sh
pnpm install --frozen-lockfile
pnpm --dir tools/explainers install --frozen-lockfile
pnpm video:studio
```

Choose the article slug in Studio. Scrub the pauses and the frames either side of each cut. In a second terminal, run the following commands with the actual slug.

```sh
pnpm exec tsc --noEmit
pnpm exec tsc --noEmit -p tools/explainers/tsconfig.json
pnpm video:render online-booking-availability-requirements
pnpm test
pnpm lint
pnpm build
```

The pilot runs for 1,571 frames (52.37 seconds) at 1280 × 720 and 30 fps. The renderer stages `explainer.mp4`, `poster.jpg` and `captions.vtt` together in a temporary directory before replacing the files in `public/videos/blog/<slug>/`. The site build does not render videos. Rerender after a change to visuals, fonts, audio or timing, even when the captions still pass.

## Build a storyboard

Create a storyboard at `src/modules/blog/explainers/<article-slug>.ts` using the exact slug of an existing post. The player replaces the cover on that article. The listing, social preview and articles without a storyboard keep their artwork.

1. Write a specific `title` for the player. Give each scene a short `chapter` for navigation and a `heading` for the frame. The chapter defaults to the heading. Keep the answer out of the chapter label when you want the viewer to guess.
2. Choose the diagram that shows the change. The [scene types](../src/modules/blog/utils/explainer.ts) define the inputs. The [renderers](../tools/explainers/scenes/) draw the results.
3. Read the script aloud. Keep a single thought per cue and describe important visual changes so someone listening can follow the reasoning. [Record the voiceover](#record-the-voiceover) before setting the animation timing.
4. Mark each cue’s end on the recording, including pauses. Multiply the cumulative seconds by 30, round to a whole frame and subtract the preceding cut frame to get `frames`. Set `action` on the spoken line that triggers a reveal. Adding a caption between two actions then leaves their meaning intact.
5. Pick a settled `posterFrame` that makes sense before playback. If the article has an interactive tool, use `toolPrompt` to propose one small experiment. The player links it to the existing `#interactive-tool` anchor.

### Record the voiceover

Use **GPT-Realtime 2.1 Mini** (`gpt-realtime-2.1-mini`) through the [OpenAI Realtime API](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) for every new or re-recorded voiceover. Choose **Marin** (`marin`) or **Cedar** (`cedar`) and keep the same voice throughout the video.

Record related lines together. Ask the narrator to speak to one person and give specific directions for changes in tone, pace and emphasis. For example, ask “Is that enough time?” with genuine curiosity, pause so the viewer can predict the answer, then slow down and stress “five minutes” when revealing the overlap.

Check each take against the script, especially the numbers and the final sentence. Save the chosen recording in `tools/explainers/public/`, set `audio` to its filename and identify the AI voice in `narrationCredit`.

Once the narration is in place, consider [subtle background audio or sound effects from Openverse](#background-audio-and-sound-effects). Keep the voiceover on its own when the extra sound would distract from the lesson.

### Record and mix locally

Use [record.py](../tools/explainers/record.py) with `uv` and an `OPENAI_API_KEY` in your environment. Write the spoken words in one file and the scene directions in another. Spell out identifiers the way they should sound, such as “R twenty-two” and “three oh three”. Record into a scratch directory outside the checkout. Each invocation records one paid take.

```sh
work=$(mktemp -d)
uv run tools/explainers/record.py marin script.txt direction.txt "$work/marin.wav"
```

Listen to the entire WAV. The Realtime transcript can include words missing from the audio. Once you choose a take, [prepare-audio.py](../tools/explainers/prepare-audio.py) uses FFmpeg to level the voice, place pauses and duck the music under speech. For the [renewal example](../src/modules/blog/explainers/hubspot-company-merge-renewals.ts), the first pause leaves room for a piano chord. The next two let the viewer predict a match and trace the wrong ID.

```sh
python3 tools/explainers/prepare-audio.py voice "$work/marin.wav" "$work/voice.mp3" --pause 0:0.433 --pause 28.55:0.6 --pause 55.5:0.7

python3 tools/explainers/prepare-audio.py music loop.mp3 "$work/voice.mp3" "$work/piano.mp3" --cue 0:24 --cue 30.2:24 --cue 62.6:13.8
```

Each pair gives a start and duration in seconds. Measure pauses at quiet points on the original take. Measure music cues on the edited narration. Each cue restarts the [downloaded piano loop](https://freesound.org/people/holizna/sounds/629170/), repeats it if needed and fades out. Choose new times for each performance. Keep only the approved voice, prepared music and effects in `tools/explainers/public/` so a normal render needs neither API access nor the scratch files.

### Time the picture to the words

| Scene | Inputs | When to reveal |
| --- | --- | --- |
| `dial` | One to three positive parts with a total no larger than `capacity`. Use a short unit. | The first part draws on entry. Put `add` on each subsequent part’s cue. |
| `schedule` | Use minutes from midnight. Keep the entire visit, buffer and busy block inside `window`. | The activity and reservation appear on entry unless delayed with `activity` or `busy`. Mark `buffer` and then `result`. The overlap is calculated from the intervals. |
| Moving schedule | Set `previousStart` to the preceding start. Reuse the same window, lanes, durations and busy block. | The whole visit slides. `busy` and `buffer` highlight the relevant times. Use a fresh schedule when changing resources or scale. |
| `decision` | Give up to three short choices, with at least one available. Include the final check. | Show the question, wait, mark `answer` to filter the choices and `confirm` to reveal the final check. Allow about two seconds for the filter to finish. |

Here is the pause in the 10:30 scene. The break is already visible. The extra time appears only when the narration mentions it.

```ts
{ frames: 77, text: 'Enough time?' },
{ frames: 74, action: 'buffer', text: 'Wait. Cleanup takes us to 11:20.' },
{ frames: 59, action: 'result', text: 'That’s five minutes into the break!' },
```

## Add a renderer

The [registry](../src/modules/blog/utils/scene-registry.ts) discovers scene files through Remotion’s bundle. Use a kebab-case filename and a default export matching [SceneRenderer](../tools/explainers/scene-renderer.ts). New scenes need no edits to the film, player or central type union.

| Storyboard setting | File under `tools/explainers/` | Use |
| --- | --- | --- |
| `kind: 'dial'` with no renderer | `scenes/dial.tsx` | Default shared view for an existing kind |
| `renderer: 'shared/stock-hold'` | `scenes/stock-hold.tsx` | A view several articles can use |
| `renderer: 'article/stock-hold'` | `scenes/<article-slug>/stock-hold.tsx` | A view for this article only |

The storyboard filename supplies the slug. An article reference looks only in its own folder. To promote a view to shared use, move its file to the top level of `scenes/`, update relative imports and change its references to `shared/<name>`. Keep helpers outside the scene directory.

### Reuse existing inputs with a different design

Keep the original `kind` and specify a `renderer`. The [booking ticket](../tools/explainers/scenes/online-booking-availability-requirements/booking-ticket.tsx) uses `kind: 'decision'` and `renderer: 'article/booking-ticket'`. The article supplies a ticket shape and calendar illustration. The [shared decision scene](../tools/explainers/scenes/decision.tsx) handles the animated choices and confirmation. Other articles get a plain card by default.

### Give a scene its own inputs and actions

Use `kind: 'custom'` for a new visual model. For example, a shop has five units on a shelf. Holding one order reduces the number for sale even though every unit is still physically present. Add this object to the storyboard’s `scenes` array and import `CustomScene` as a type from `../utils/explainer.ts`. Match the frame counts to the recording.

```ts
{
  kind: 'custom',
  renderer: 'shared/stock-hold',
  heading: 'How many can we sell?',
  data: { units: 5 },
  cues: [
    { frames: 75, text: 'Five units are on the shelf.' },
    { frames: 105, action: 'hold', text: 'One is held. Four are for sale.' },
  ],
} satisfies CustomScene<{ units: number }, 'hold'>
```

Create `tools/explainers/scenes/stock-hold.tsx` with the following code.

```tsx
import { actionFrames, type CustomScene } from '../../../src/modules/blog/utils/explainer';
import { Label } from '../components/label';
import { progress } from '../progress';
import type { SceneProps, SceneRenderer } from '../scene-renderer';

type Stock = CustomScene<{ units: number }, 'hold'>;

function StockHold({ scene, frame }: SceneProps<Stock>) {
  const { units } = scene.data;
  const [start] = actionFrames(scene, 'hold');
  const hold = progress(frame, start, start + 18);

  return (
    <>
      <Label display x={640} y={150} size={86} align="middle" color="white">
        {scene.heading}
      </Label>
      {Array.from({ length: units }, (_, i) => {
        const held = i === units - 1 && frame >= start;
        const x = 640 + (i - (units - 1) / 2) * 180;
        return (
          <g key={i} transform={`translate(${x} ${300 - (held ? 24 * hold : 0)})`}>
            <rect
              x="-78"
              y="-66"
              width="156"
              height="132"
              rx="16"
              fill={held ? '#ffbb3e' : 'white'}
            />
            <Label x={0} y={14} size={40} align="middle">
              {held ? 'Held' : String(i + 1)}
            </Label>
          </g>
        );
      })}
      <Label x={640} y={490} size={56} align="middle" color="white">
        {`${units - Number(frame >= start)} for sale`}
      </Label>
    </>
  );
}

export default {
  kind: 'custom',
  Component: StockHold,
  background: 'grid',
  validate(scene) {
    const { units } = scene.data;
    if (
      !Number.isInteger(units) ||
      units < 1 ||
      units > 6 ||
      actionFrames(scene, 'hold').length !== 1
    ) {
      throw new Error('StockHold needs one to six units and one hold cue.');
    }
  },
} satisfies SceneRenderer<Stock>;
```

Keep the storyboard serializable. Put React code and asset imports in the renderer. The component receives `scene`, a local `frame` starting at zero and an `id` to prefix SVG gradients, clips and masks during transitions. Return SVG elements in the 1280 × 720 view box. Use `background: 'grid'` for the blue background or draw your own opaque backdrop. For an HTML interface, wrap the markup in an SVG `foreignObject` covering the frame.

Drive animation from `frame` so the outgoing image holds still during a transition. Use `actionFrames` to find the start of each matching cue. Custom actions may repeat. Put layout-specific constraints in `validate`, and test any calculation that decides the answer in `src/modules/blog/utils/__test__/`. The CLI and tests check filenames without Chrome. Studio and the renderer check the component kind and run `validate` when opening the composition.

## Review the exported article

- **At phone size**, review the 16:9 picture in a player about 350 pixels wide. Pause with the native controls and English captions showing. The player reserves space below the diagram based on whether any cue uses two lines. Check the smallest times, narrowest bars and longest labels. Place deliberate breaks with `\n` in display copy. Leave the bottom 160 pixels of the 720p frame clear for captions and the poster’s lower left clear for Play.
- **With the sound muted**, follow the example once without captions. Identify the decision by text, shape or position as well as color. Then enable English captions. Use one or two lines of up to 42 characters each, split at a natural pause. Shorten the script if reading the captions leaves no time to see what moved.
- **With the screen hidden**, listen to the exported video for the numbers, the reason and the final action. Check how a generated voice pronounces clock times. Lower or remove any music or effect that masks a word, and check that the ending sounds natural. A separate listen on a phone speaker is optional.
- **With a keyboard**, start playback, jump to a chapter before and after loading the MP4, seek backwards, pause and expand the transcript. Confirm the active chapter follows playback. On a narrow screen open Chapters first. With JavaScript disabled, check native playback, captions and the transcript.
- **With the planner**, reproduce the expected starts and change only the suggested input. Check the full article for contradictions. For the pilot, the [tests](../src/modules/blog/utils/__test__/explainer.test.ts) compare the three choices against the planner and exercise the zero-cleanup case.

Keep the storyboard, any new components and renderers, source audio, credits and three exported files together. Verify that playback waits for the reader to press Play and a neighboring article still displays its cover.

## Background audio and sound effects

Use the [Openverse API](https://api.openverse.org/v1/) for both background audio and sound effects. Both are optional.

- **Background audio** — Choose a quiet instrumental track or gentle ambience that fits the scene. Keep it low enough to hear every word. Leave room for the viewer to think during a prediction pause.
- **Sound effects** — Use a short, recognizable sound when it helps the viewer notice an action or understand the setting. Time it to the relevant frame and avoid giving away an answer before the reveal.

Search the audio endpoint for the sound you need. These examples look for CC0 recordings.

```sh
search_openverse_audio() {
  curl --fail --get 'https://api.openverse.org/v1/audio/' \
    --data-urlencode "q=$1" \
    --data 'license=cc0' \
    --data 'page_size=10'
}

search_openverse_audio 'soft piano loop'
search_openverse_audio 'bicycle bell'
```

1. Open the result’s `foreign_landing_url` to check the recording and license. Download the chosen audio from its `url` into `tools/explainers/public/`.
2. Trim the clip and add any fades or loops before rendering. The renderer plays each file once at a fixed volume, starting at frame `from`.
3. Keep `audio` for narration. Add each background track or effect to the storyboard’s `sounds` array with `file`, `from`, `volume`, `title`, `creator`, `source`, `openverseId`, `license` and `licenseUrl`. Check the credits alongside the transcript.

For example, the [booking storyboard](../src/modules/blog/explainers/online-booking-availability-requirements.ts) opens with gis_sweden’s 1.56-second bicycle bell at `volume: 0.118`. Adjust the level for each recording. [Openverse record](https://openverse.org/audio/c6e5438a-e933-46c8-9b4c-09d09d9dd851) · [Original recording](https://freesound.org/people/gis_sweden/sounds/536554/) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
