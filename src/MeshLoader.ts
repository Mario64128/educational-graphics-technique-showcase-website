import * as THREE from "three";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js";

export function loadMesh(scene: THREE.Scene) {
  const loader = new OBJLoader();

  // The returned object is a group, so you have to look through the children
  // of the group to grab the mesh
  loader.setPath("../assets/");
  loader.load("cube.obj", (group: THREE.Group) => onLoad(group, scene));
}

function onLoad(group: THREE.Group, scene: THREE.Scene) {
  let edges = null;
  group.traverse((child: THREE.Mesh) => {
    if (child.isMesh) {
      child.material = new THREE.MeshBasicMaterial({ color: "lightblue" });
      edges = new THREE.EdgesGeometry(child.geometry);
    }
  });

  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color: "darkgreen", linewidth: 10 }),
  );
  scene.add(group);
  scene.add(line);
}
