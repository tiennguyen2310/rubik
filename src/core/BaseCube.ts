import type { CubeState } from './types';

export abstract class BaseCube {
  // Stores history of moves for Undo functionality
  protected history: string[] = []; 

  // Abstract methods: The specific cube (3x3, 4x4) MUST implement these
  abstract applyMove(moveStr: string): void;
  abstract isSolved(): boolean;
  abstract getState(): CubeState;
  
  // Protected means only the child class needs to see this
  protected abstract initializeSolvedState(): void;

  // Common logic for all cubes
  reset(): void {
    this.history = [];
    this.initializeSolvedState();
  }

  getHistory(): string[] {
    return this.history;
  }
  
  // Scramble is just applying random moves
  scramble(moves: string[]): void {
      moves.forEach(move => this.applyMove(move));
  }
}