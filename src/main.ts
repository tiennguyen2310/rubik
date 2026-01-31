import './style.css';
import { Cube3x3 } from './core/Cube3x3';
import { renderCube } from './ui/renderer';

const cube = new Cube3x3();
const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
  <div style="position: absolute; top: 20px; left: 20px; z-index: 10;">
    <h1>3D Rubik's</h1>
    <p>Drag background to rotate view</p>
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; width: 150px;">
      <button id="btn-L">L</button> <button id="btn-U">U</button> <button id="btn-R">R</button>
      <button id="btn-F">F</button> <button id="btn-D">D</button> <button id="btn-B">B</button>
    </div>
    <br>
    <button id="resetBtn">Reset</button>
  </div>
  <div id="cube-container" style="width: 100vw; height: 100vh; display: flex; align-items: center; justify-content: center;"></div>
`;

const container = document.querySelector<HTMLElement>('#cube-container')!;
renderCube(cube.getState(), container);

// 3D ROTATION LOGIC
let rotX = -30;
let rotY = -45;
let isDragging = false;
let startX = 0;
let startY = 0;

document.addEventListener('mousedown', (e) => {
  if ((e.target as HTMLElement).tagName !== 'BUTTON') {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
  }
});

document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  const deltaX = e.clientX - startX;
  const deltaY = e.clientY - startY;
  
  rotY += deltaX * 0.5;
  rotX -= deltaY * 0.5;
  
  const cubeEl = document.querySelector<HTMLElement>('.cube');
  if (cubeEl) {
    cubeEl.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  }
  
  startX = e.clientX;
  startY = e.clientY;
});

document.addEventListener('mouseup', () => isDragging = false);

// BUTTON LOGIC
const moves = ['L', 'R', 'U', 'D', 'F', 'B'];
moves.forEach(m => {
  document.getElementById(`btn-${m}`)?.addEventListener('click', () => {
    cube.applyMove(m);
    renderCube(cube.getState(), container);
    // Re-apply rotation because re-render might wipe inline styles
    const cubeEl = document.querySelector<HTMLElement>('.cube');
    if (cubeEl) cubeEl.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  });
});

document.getElementById('resetBtn')?.addEventListener('click', () => {
  cube.reset();
  renderCube(cube.getState(), container);
});