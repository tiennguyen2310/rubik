import { BaseCube } from './BaseCube';
import type { CubeState, FaceName, Color } from './types';

export class Cube3x3 extends BaseCube {
  private state!: CubeState;

  constructor() {
    super();
    this.initializeSolvedState();
  }

  protected initializeSolvedState() {
    const colors: Record<FaceName, Color> = {
      U: 'white', D: 'yellow', L: 'orange', 
      R: 'red', F: 'green', B: 'blue'
    };
    this.state = { faces: {} as any };
    (Object.keys(colors) as FaceName[]).forEach(f => {
      this.state.faces[f] = Array(3).fill(null).map(() => Array(3).fill(colors[f]));
    });
  }

  getState(): CubeState {
    return JSON.parse(JSON.stringify(this.state)); 
  }

  isSolved(): boolean {
    return (Object.keys(this.state.faces) as FaceName[]).every(face => {
      const grid = this.state.faces[face];
      return grid.every(row => row.every(col => col === grid[0][0]));
    });
  }

  applyMove(moveStr: string): void {
    // Handle notation (e.g., "R'", "R2") later. Now: basic single moves
    const baseMove = moveStr[0]; 
    switch(baseMove) {
      case 'R': this.moveR(); break;
      case 'L': this.moveL(); break;
      case 'U': this.moveU(); break;
      case 'D': this.moveD(); break;
      case 'F': this.moveF(); break;
      case 'B': this.moveB(); break;
    }
    this.history.push(moveStr);
  }

  private rotateFace(face: FaceName) {
    const old = this.state.faces[face];
    const newG = [
      [old[2][0], old[1][0], old[0][0]],
      [old[2][1], old[1][1], old[0][1]],
      [old[2][2], old[1][2], old[0][2]]
    ];
    this.state.faces[face] = newG as Color[][];
  }

  private moveR() {
    this.rotateFace('R');
    const { U, F, D, B } = this.state.faces;
    const temp = [U[0][2], U[1][2], U[2][2]];
    
    // F -> U
    U[0][2] = F[0][2]; U[1][2] = F[1][2]; U[2][2] = F[2][2];
    // D -> F
    F[0][2] = D[0][2]; F[1][2] = D[1][2]; F[2][2] = D[2][2];
    // B -> D (Inverted)
    D[0][2] = B[2][0]; D[1][2] = B[1][0]; D[2][2] = B[0][0];
    // U -> B (Inverted)
    B[2][0] = temp[0]; B[1][0] = temp[1]; B[0][0] = temp[2];
  }

  private moveL() {
    this.rotateFace('L');
    const { U, F, D, B } = this.state.faces;
    const temp = [U[0][0], U[1][0], U[2][0]];

    // B -> U (Inverted)
    U[0][0] = B[2][2]; U[1][0] = B[1][2]; U[2][0] = B[0][2];
    // D -> B (Inverted)
    B[2][2] = D[0][0]; B[1][2] = D[1][0]; B[0][2] = D[2][0];
    // F -> D
    D[0][0] = F[0][0]; D[1][0] = F[1][0]; D[2][0] = F[2][0];
    // U -> F
    F[0][0] = temp[0]; F[1][0] = temp[1]; F[2][0] = temp[2];
  }

  private moveU() {
    this.rotateFace('U');
    const { F, R, B, L } = this.state.faces;
    const temp = [...F[0]];
    F[0] = R[0];
    R[0] = B[0];
    B[0] = L[0];
    L[0] = temp;
  }

  private moveD() {
    this.rotateFace('D');
    const { F, R, B, L } = this.state.faces;
    const temp = [...F[2]];
    F[2] = L[2];
    L[2] = B[2];
    B[2] = R[2];
    R[2] = temp;
  }

  private moveF() {
    this.rotateFace('F');
    const { U, R, D, L } = this.state.faces;
    const temp = [U[2][0], U[2][1], U[2][2]];

    // L -> U
    U[2][0] = L[2][2]; U[2][1] = L[1][2]; U[2][2] = L[0][2];
    // D -> L
    L[0][2] = D[0][0]; L[1][2] = D[0][1]; L[2][2] = D[0][2];
    // R -> D
    D[0][0] = R[2][0]; D[0][1] = R[1][0]; D[0][2] = R[0][0];
    // U -> R
    R[0][0] = temp[0]; R[1][0] = temp[1]; R[2][0] = temp[2];
  }

  private moveB() {
    this.rotateFace('B');
    const { U, R, D, L } = this.state.faces;
    const temp = [U[0][0], U[0][1], U[0][2]];

    // R -> U
    U[0][0] = R[0][2]; U[0][1] = R[1][2]; U[0][2] = R[2][2];
    // D -> R
    R[0][2] = D[2][2]; R[1][2] = D[2][1]; R[2][2] = D[2][0];
    // L -> D
    D[2][0] = L[0][0]; D[2][1] = L[1][0]; D[2][2] = L[2][0];
    // U -> L
    L[0][0] = temp[2]; L[1][0] = temp[1]; L[2][0] = temp[0];
  }
}