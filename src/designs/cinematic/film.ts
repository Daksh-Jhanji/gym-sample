/** Shared numbers between the scroll timelines and the 3D scene. Mutated by GSAP, read once per frame. */
export interface Pose {
  z: number; x: number; y: number;
  rx: number; ry: number; rz: number;
  /** 0 is assembled, 1 is fully apart */
  gap: number;
  /** studio light level */
  env: number;
  /** position of the travelling line of light, -1 to 1 */
  beam: number;
  beamOn: number;
}

export const openPose: Pose = { z: 1.55, x: 0, y: 0, rx: 0.1, ry: 0.18, rz: 0.06, gap: 0, env: 0.05, beam: -1.1, beamOn: 1 };
export const lastPose: Pose = { z: 13, x: 0, y: 3.4, rx: 0.5, ry: -2.4, rz: 0.4, gap: 0, env: 0.9, beam: -1.2, beamOn: 0 };

export const film: { scene: "open" | "last"; labels: (HTMLElement | null)[]; vertical: boolean } = { scene: "open", labels: [], vertical: false };
