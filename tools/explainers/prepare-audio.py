"""Prepare independent narration and music tracks for Remotion using FFmpeg."""

import argparse
import json
import math
import subprocess
import wave
from pathlib import Path


def interval(value):
    try:
        start, duration = map(float, value.split(":"))
    except ValueError:
        raise argparse.ArgumentTypeError("Use start:duration in seconds.") from None

    if not (0 <= start < math.inf and 0 < duration < math.inf):
        raise argparse.ArgumentTypeError("Use a non-negative start and positive duration.")

    return start, duration


def gain(source, filters, target):
    """Measure before adjusting gain so a quiet take doesn't change the mix."""
    command = ["ffmpeg", "-hide_banner", "-nostats", "-i", source]
    command += ["-af", f"{filters},loudnorm=print_format=json", "-f", "null", "-"]
    result = subprocess.run(command, check=True, capture_output=True, text=True)

    report, _ = json.JSONDecoder().raw_decode(result.stderr[result.stderr.rindex("{") :])
    loudness = float(report["input_i"])
    if not math.isfinite(loudness):
        raise ValueError(f"Can't measure loudness for {source}.")

    return f"volume={target - loudness:.2f}dB"


def narration(args):
    dynamics = "highpass=f=75,acompressor=threshold=0.1:ratio=2.2:attack=10:release=110"
    level = gain(args.take, dynamics, -19)
    filters = [dynamics, level, "alimiter=limit=0.70:level=false:latency=true"]

    with wave.open(str(args.take), "rb") as take:
        if take.getnchannels() != 1 or take.getsampwidth() != 2:
            raise ValueError("Expected a mono, 16-bit PCM recording.")

        rate = take.getframerate()
        pcm = bytearray(take.readframes(take.getnframes()))

    # Work backwards so every pause is measured on the original take.
    for start, duration in sorted(args.pause, reverse=True):
        offset = round(start * rate) * 2
        if offset > len(pcm):
            raise ValueError(f"Pause at {start}s falls outside the recording.")

        pcm[offset:offset] = bytes(round(duration * rate) * 2)

    command = ["ffmpeg", "-v", "error", "-n", "-f", "s16le", "-ar", str(rate), "-i", "pipe:0"]
    command += ["-af", ",".join(filters), "-ar", "48000", "-b:a", "160k", args.output]
    subprocess.run(command, input=pcm, check=True)


def music(args):
    level = gain(args.loop, "anull", -31)
    sections = []

    for index, (start, duration) in enumerate(args.cue):
        fade = min(1.3, duration / 3)
        sections.append(
            f"[0:a]atrim=duration={duration},afade=t=in:d=0.025,"
            f"afade=t=out:st={duration - fade}:d={fade},"
            f"adelay={round(start * 1000)}:all=1[part{index}]"
        )

    parts = "".join(f"[part{i}]" for i in range(len(sections)))
    sections.append(f"{parts}amix=inputs={len(sections)}:normalize=0,{level}[bed]")

    # A long release keeps the music from swelling in every breath. Pad the key for the outro.
    sections.append("[1:a]apad[voice]")
    sections.append(
        "[bed][voice]sidechaincompress=threshold=0.027:ratio=1.55:attack=55:release=850"
    )

    command = ["ffmpeg", "-v", "error", "-n", "-stream_loop", "-1", "-i", args.loop]
    command += ["-i", args.voice, "-filter_complex", ";".join(sections)]
    command += ["-ar", "48000", "-b:a", "192k", args.output]

    subprocess.run(command, check=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(required=True)

    voice = commands.add_parser("voice", help="Level a mono Realtime take.")
    voice.set_defaults(prepare=narration)
    voice.add_argument("take", type=Path)
    voice.add_argument("output", type=Path)
    voice.add_argument("--pause", action="append", type=interval, default=[], metavar="AT:LENGTH")

    bed = commands.add_parser("music", help="Score an edited narration with a seamless loop.")
    bed.set_defaults(prepare=music)
    bed.add_argument("loop", type=Path)
    bed.add_argument("voice", type=Path)
    bed.add_argument("output", type=Path)
    bed.add_argument("--cue", action="append", type=interval, required=True, metavar="AT:LENGTH")

    args = parser.parse_args()
    args.prepare(args)


if __name__ == "__main__":
    main()
