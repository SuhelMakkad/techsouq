import type { ComponentType } from 'react';
import type { Scene } from '../../src/modules/blog/utils/explainer';

export interface SceneProps<S extends Scene = Scene> {
  scene: S;
  /** Local frame, starting at zero. Stays fixed for a scene under a transition. */
  frame: number;
  /** Prefix for SVG definitions so the two layers of a transition cannot collide. */
  id: string;
}

export interface SceneRenderer<S extends Scene = Scene> {
  kind: S['kind'];
  Component: ComponentType<SceneProps<S>>;
  background?: 'grid';
  validate?: (scene: S) => void;
}
