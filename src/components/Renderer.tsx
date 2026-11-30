import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { loadMesh } from "../MeshLoader.ts";

function Renderer({ size }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas: HTMLCanvasElement | null = canvasRef.current;

    if (!canvas) return;

    const renderer: THREE.WebGLRenderer = new THREE.WebGLRenderer({ canvas });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45.0,
      canvas.width / canvas.height,
      0.5,
      2000,
    );
    camera.position.z = 8.0;

    const controls = new OrbitControls(camera, canvas);
    controls.enablePan = true;

    loadMesh(scene);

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
