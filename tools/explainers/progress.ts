import { Easing, interpolate } from 'remotion';

export function progress(frame: number, from: number, to: number) {
  return interpolate(frame, [from, to], [0, 1], {
    easing: Easing.bezier(0.3, 0, 0.12, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}
