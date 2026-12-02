import * as THREE from 'three';
import type { Direction } from '../config/world';

function roundedShape(width: number, height: number, radius: number) {
  const x = -width / 2, y = -height / 2;
  const shape = new THREE.Shape();
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

// The orthographic camera maps 900×650 stage coordinates directly onto the DOM
// screen. Fixed camera and view box keep pixels and pointer hit areas aligned.
export function createConsole(host: HTMLElement, onFailure: () => void) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-450, 450, 325, -325, 1, 2000);
  camera.position.set(0, 0, 1100);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x68745b, 2.6));
  const light = new THREE.DirectionalLight(0xfff6df, 4);
  light.position.set(-350, 450, 650); scene.add(light);
  const fill = new THREE.DirectionalLight(0xe3eddd, 1.2);
  fill.position.set(500, -200, 250); scene.add(fill);

  const allGeometries: THREE.BufferGeometry[] = [];
  const allMaterials: THREE.Material[] = [];
  function material(color: string, roughness = 0.7, metalness = 0.03) {
    const result = new THREE.MeshStandardMaterial({ color, roughness, metalness });
    allMaterials.push(result); return result;
  }
  const shellMaterial = material('#e8e6d9', .54);
  const sideMaterial = material('#9ca78f', .74);
  const dark = material('#273c30', .55);
  const bezel = material('#35483a', .6);
  function slab(width: number, height: number, radius: number, depth: number, mat: THREE.Material, x = 0, y = 0, z = 0, bevel = 5) {
    const geometry = new THREE.ExtrudeGeometry(roundedShape(width, height, radius), { depth, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: bevel, bevelThickness: bevel, curveSegments: 8 });
    allGeometries.push(geometry);
    const mesh = new THREE.Mesh(geometry, mat);
    mesh.position.set(x, y, z); scene.add(mesh); return mesh;
  }
  slab(814, 584, 38, 16, sideMaterial, 7, -12, -30, 7);
  slab(814, 584, 38, 28, shellMaterial, 0, 0, -4, 8);
  slab(665, 409, 22, 12, bezel, 0, 65, 27, 5);
  slab(626, 378, 8, 3, dark, 0, 65, 42, 2);
  const keys: Partial<Record<Direction | 'confirm', THREE.Mesh>> = {};
  const dpadMat = material('#304638', .49);
  slab(138, 138, 30, 3, material('#d8ddcb'), -235, -218, 29, 3);
  keys.up = slab(39, 42, 4, 12, dpadMat, -235, -172, 34, 3);
  keys.down = slab(39, 42, 4, 12, dpadMat, -235, -264, 34, 3);
  keys.left = slab(42, 39, 4, 12, dpadMat, -281, -218, 34, 3);
  keys.right = slab(42, 39, 4, 12, dpadMat, -189, -218, 34, 3);
  slab(39, 39, 2, 12, dpadMat, -235, -218, 34, 3);

  function button(x: number, y: number, color: string, radius = 28) {
    const geometry = new THREE.CylinderGeometry(radius, radius + 2, 16, 36);
    geometry.rotateX(Math.PI / 2); allGeometries.push(geometry);
    const mesh = new THREE.Mesh(geometry, material(color, .4)); mesh.position.set(x, y, 47);scene.add(mesh);return mesh;
  }
  slab(152, 75, 35, 4, material('#c9d2bd'), 233, -215, 29, 4).rotation.z = .25;
  button(196, -228, '#789f69');
  keys.confirm = button(269, -205, '#b7734a');
  slab(41, 9, 4, 5, sideMaterial, -24, -225, 34, 2);
  slab(41, 9, 4, 5, sideMaterial, 36, -225, 34, 2);
  for (let i = 0; i < 6; i++) slab(5, 25, 2, 1, sideMaterial, 338 + i * 9, -260 + i * 3, 29, 1);
  const indicatorGeometry = new THREE.CircleGeometry(3.3, 12); allGeometries.push(indicatorGeometry);
  const indicator = new THREE.Mesh(indicatorGeometry, material('#9dcc8d')); indicator.position.set(-334, 280, 34); scene.add(indicator);

  let disposed = false;
  const render = () => { if (!disposed && !document.hidden) renderer.render(scene, camera); };
  const resize = () => {
    const width = host.clientWidth;
    if (width > 0) { renderer.setSize(width, width * 650 / 900, false); render(); }
  };
  const observer = new ResizeObserver(resize); observer.observe(host);resize();
  const visible = () => { if (!document.hidden) render(); };
  document.addEventListener('visibilitychange', visible);
  const lost = (event: Event) => { event.preventDefault(); onFailure(); };
  renderer.domElement.addEventListener('webglcontextlost', lost);
  return {
    press(directions: ReadonlySet<Direction>, confirm: boolean) {
      for (const [name, mesh] of Object.entries(keys)) mesh!.position.z = name === 'confirm' ? (confirm ? 42 : 47) : directions.has(name as Direction) ? 30 : 34;
      render();
    },
    dispose() {
      if (disposed) return;disposed = true;
      observer.disconnect();document.removeEventListener('visibilitychange', visible);
      renderer.domElement.removeEventListener('webglcontextlost', lost);
      allGeometries.forEach(geometry => geometry.dispose());allMaterials.forEach(mat => mat.dispose());
      renderer.dispose();renderer.domElement.remove();
    },
  };
}
