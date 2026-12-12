# /// script
# requires-python = ">=3.11"
# dependencies = ["websockets==15.0.1"]
# ///
"""Record one continuous Realtime audition. Keep takes outside the repository."""

import argparse
import base64
import json
import os
import wave
from pathlib import Path

from websockets.sync.client import connect

MODEL = "gpt-realtime-2.1-mini"
RATE = 24000


def record(voice, script, direction):
    key = os.environ.get("OPENAI_API_KEY")
    if not key:
        raise SystemExit("Set OPENAI_API_KEY in the environment.")

    instructions = (
        "You are recording the English voiceover for an educational video. "
        "Perform the supplied script verbatim, from the very first word through the last. "
        "Speak only the script. No introduction, commentary, music or effects. "
        "Address one person with the warmth and presence of an experienced YouTube educator. "
        "Vary your pitch, stress, pace and pauses naturally. Avoid a sales or announcer voice.\n"
        + direction
    )

    headers = {"Authorization": f"Bearer {key}"}
    url = f"wss://api.openai.com/v1/realtime?model={MODEL}"
    output = {"voice": voice, "format": {"type": "audio/pcm", "rate": RATE}}

    with connect(url, additional_headers=headers, max_size=None) as socket:
        session = {"type": "realtime", "instructions": instructions, "audio": {"output": output}}
        socket.send(json.dumps({"type": "session.update", "session": session}))

        pcm = bytearray()
        transcript = []

        while True:
            event = json.loads(socket.recv(timeout=90))
            match event["type"]:
                case "session.updated":
                    content = [{"type": "input_text", "text": script}]
                    message = {"type": "message", "role": "user", "content": content}
                    response = {"output_modalities": ["audio"], "input": [message]}

                    socket.send(json.dumps({"type": "response.create", "response": response}))
                case "response.output_audio.delta":
                    pcm.extend(base64.b64decode(event["delta"], validate=True))
                case "response.output_audio_transcript.delta":
                    transcript.append(event["delta"])
                case "error":
                    raise RuntimeError(event["error"]["message"])
                case "response.done":
                    result = event["response"]
                    if result["status"] != "completed" or not pcm:
                        raise RuntimeError(f"Recording failed: {result.get('status_details')}")

                    return pcm, "".join(transcript)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("voice", choices=["marin", "cedar"])
    parser.add_argument("script", type=Path)
    parser.add_argument("direction", type=Path)
    parser.add_argument("output", type=Path, help="New .wav file for this take")
    args = parser.parse_args()

    if args.output.suffix != ".wav" or args.output.exists():
        parser.error("Choose an unused .wav filename.")

    pcm, transcript = record(args.voice, args.script.read_text(), args.direction.read_text())

    with args.output.open("xb") as file, wave.open(file, "wb") as take:
        take.setparams((1, 2, RATE, 0, "NONE", "NONE"))
        take.writeframes(pcm)

    print(f"{args.voice} • {len(pcm) / (2 * RATE):.2f}s")
    print(transcript)


if __name__ == "__main__":
    main()
