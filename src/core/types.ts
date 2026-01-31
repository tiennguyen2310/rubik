export type FaceName = 'U' | 'D' | 'L' | 'R' | 'F' | 'B';
export type Color = 'white' | 'yellow' | 'orange' | 'red' | 'green' | 'blue';

export interface CubeState {
  // Mapping each face to a 2D grid of colors [row][col]
  faces: Record<FaceName, Color[][]>;
}