import type { CubeState, FaceName, Color } from '../core/types';

const colorMap: Record<Color, string> = {
  white: '#ffffff', yellow: '#f4d03f', orange: '#e67e22',
  red: '#e74c3c', green: '#2ecc71', blue: '#3498db',
};

export function renderCube(state: CubeState, container: HTMLElement) {
  // If the cube structure doesn't exist, create it once
  let cubeDiv = container.querySelector('.cube');
  if (!cubeDiv) {
    container.innerHTML = `
      <div class="scene">
        <div class="cube">
          </div>
      </div>
    `;
    cubeDiv = container.querySelector('.cube');
  }

  if (!cubeDiv) return;

  // Render the 6 faces
  const faces: FaceName[] = ['F', 'B', 'R', 'L', 'U', 'D'];
  
  // Clear existing stickers but keep the cube div
  cubeDiv.innerHTML = '';

  faces.forEach(faceName => {
    const faceEl = document.createElement('div');
    faceEl.className = `rubik-face face-${faceName}`;
    
    // Fill the grid (3x3)
    state.faces[faceName].forEach(row => {
      row.forEach(color => {
        const sticker = document.createElement('div');
        sticker.className = 'sticker';
        sticker.style.backgroundColor = colorMap[color];
        faceEl.appendChild(sticker);
      });
    });
    cubeDiv.appendChild(faceEl);
  });
}