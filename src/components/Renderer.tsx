import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

// Indexed by triples (should be every three entries)
// Positions
const p = Float32Array.from([
  -1,
  -1,
  1, // 0/13
  1,
  -1,
  1, // 1/4
  1,
  1,
  1, // 2/7
  -1,
  1,
  1, // 3/14          front face

  1,
  -1,
  1, // 4/1
  1,
  -1,
  -1, // 5/8
  1,
  1,
  -1, // 6/11
  1,
  1,
  1, // 7/2          right face

  1,
  -1,
  -1, // 8/5
  -1,
  -1,
  -1, // 9/12
  -1,
  1,
  -1, // 10/15
  1,
  1,
  -1, // 11/6         back face

  -1,
  -1,
  -1, // 12/9
  -1,
  -1,
  1, // 13/0
  -1,
  1,
  1, // 14/3
  -1,
  1,
  -1, // 15/10       left face

  -1,
  1,
  1, // 16/3
  1,
  1,
  1, // 17/2
  -1,
  1,
  -1, // 18/10
  1,
  1,
  -1, // 19/11         top face

  -1,
  -1,
  1, // 20/ negative y of 16
  1,
  -1,
  1, // 21/ negative y of 17
  -1,
  -1,
  -1, // 22/ negative y of 18
  1,
  -1,
  -1, // 23// negative y of 19            bottom face
]);

const idx = [
  // looking at face, ccw from bottom left point
  0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14,
  15, 16, 17, 19, 16, 19, 18, 20, 22, 23, 20, 23, 21,
];

function Renderer({ size }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let canvas: HTMLCanvasElement | null = canvasRef.current;

    if (!canvas) return;

    let renderer: THREE.WebGLRenderer = new THREE.WebGLRenderer({ canvas });
    let scene = new THREE.Scene();
    let camera = new THREE.PerspectiveCamera(
      45.0,
      canvas.width / canvas.height,
      0.5,
      2000,
    );
    camera.position.z = 8.0;

    const controls = new OrbitControls(camera, canvas);
    controls.enablePan = true;

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(p, 3));
    geom.setIndex(idx);

    const material = new THREE.MeshBasicMaterial({ color: 0xffff00 });
    const mesh = new THREE.Mesh(geom, material);

    scene.add(mesh);

    function draw(time: number): void {
      renderer.render(scene, camera);
      window.requestAnimationFrame(draw);
    }

    window.requestAnimationFrame(draw);
  }, [canvasRef]);

  return (
    <canvas ref={canvasRef} width={size.width} height={size.height}>
      {" "}
    </canvas>
  );
}

export default Renderer;
