import * as THREE from 'three';
import { BrickPiece } from './brickData';

// Each grid cell = 1 stud = 0.8 units in Three.js space
export const STUD_SIZE = 0.8;
export const PLATE_HEIGHT = 0.32; // 1 plate height
export const BRICK_HEIGHT = PLATE_HEIGHT * 3; // 3 plates = 1 brick

export interface PlacedBrick {
  id: string;
  pieceId: string;
  piece: BrickPiece;
  gridX: number;
  gridY: number; // vertical layer
  gridZ: number;
  color: string;
  mesh?: THREE.Mesh | THREE.Group;
  uuid: string;
}

export function createBrickMesh(piece: BrickPiece, color: string): THREE.Group {
  const group = new THREE.Group();
  const brickColor = new THREE.Color(color);
  
  const mainMat = new THREE.MeshPhongMaterial({
    color: brickColor,
    shininess: 60,
    specular: new THREE.Color(0.3, 0.3, 0.3),
  });
  
  const studMat = new THREE.MeshPhongMaterial({
    color: new THREE.Color(color).multiplyScalar(0.85),
    shininess: 80,
    specular: new THREE.Color(0.4, 0.4, 0.4),
  });

  const w = piece.width * STUD_SIZE;
  const d = piece.depth * STUD_SIZE;
  const h = piece.height * PLATE_HEIGHT;

  let mainMesh: THREE.Mesh;

  switch (piece.shape) {
    case 'slope': {
      const geo = new THREE.BufferGeometry();
      // Custom slope geometry
      const hw = w / 2, hd = d / 2;
      const vertices = new Float32Array([
        // Bottom face
        -hw, 0, -hd,  hw, 0, -hd,  hw, 0, hd,  -hw, 0, hd,
        // Back face (tall)
        -hw, 0, -hd,  hw, 0, -hd,  hw, h, -hd,  -hw, h, -hd,
        // Front face (0 height)
        -hw, 0, hd,  hw, 0, hd,  hw, 0, hd,  -hw, 0, hd,
        // Top slope
        -hw, 0, hd,  hw, 0, hd,  hw, h, -hd,  -hw, h, -hd,
        // Left face
        -hw, 0, -hd,  -hw, 0, hd,  -hw, h, -hd,
        // Right face
        hw, 0, -hd,  hw, h, -hd,  hw, 0, hd,
      ]);
      const indices = [
        0,1,2, 0,2,3,    // bottom
        4,6,5, 4,7,6,    // back
        8,9,10, 8,10,11, // front (degenerate)
        12,14,13, 12,15,14, // slope top
        16,18,17,          // left
        19,21,20,          // right
      ];
      geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      mainMesh = new THREE.Mesh(geo, mainMat);
      break;
    }

    case 'cylinder': {
      const geo = new THREE.CylinderGeometry(
        Math.min(w, d) / 2 * 0.9,
        Math.min(w, d) / 2 * 0.9,
        h, 16
      );
      mainMesh = new THREE.Mesh(geo, mainMat);
      mainMesh.position.y = h / 2;
      break;
    }

    case 'cone': {
      const geo = new THREE.ConeGeometry(Math.min(w, d) / 2 * 0.9, h, 16);
      mainMesh = new THREE.Mesh(geo, mainMat);
      mainMesh.position.y = h / 2;
      break;
    }

    case 'round': {
      const geo = new THREE.SphereGeometry(Math.min(w, d) / 2 * 0.85, 16, 12);
      mainMesh = new THREE.Mesh(geo, mainMat);
      mainMesh.position.y = Math.min(w, d) / 2 * 0.85;
      group.add(mainMesh);
      return group;
    }

    case 'arch': {
      const shape = new THREE.Shape();
      const hw2 = w / 2;
      const archH = h;
      shape.moveTo(-hw2, 0);
      shape.lineTo(-hw2, archH * 0.4);
      shape.quadraticCurveTo(-hw2, archH, 0, archH);
      shape.quadraticCurveTo(hw2, archH, hw2, archH * 0.4);
      shape.lineTo(hw2, 0);
      shape.lineTo(hw2 - 0.15, 0);
      shape.lineTo(hw2 - 0.15, archH * 0.3);
      shape.quadraticCurveTo(hw2 - 0.15, archH - 0.15, 0, archH - 0.15);
      shape.quadraticCurveTo(-hw2 + 0.15, archH - 0.15, -hw2 + 0.15, archH * 0.3);
      shape.lineTo(-hw2 + 0.15, 0);
      shape.closePath();
      const extrudeSettings = { depth: d - 0.1, bevelEnabled: false };
      const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      mainMesh = new THREE.Mesh(geo, mainMat);
      mainMesh.position.z = -d / 2;
      break;
    }

    case 'wedge': {
      const geo = new THREE.BufferGeometry();
      const hw = w / 2, hd = d / 2;
      const vertices = new Float32Array([
        -hw, 0, -hd,  hw, 0, -hd,  hw, 0, hd,  -hw, 0, hd,
        -hw, h, -hd,  hw, h, -hd,
      ]);
      const indices = [0,1,2, 0,2,3, 0,4,1, 1,4,5, 2,1,5, 4,0,3, 4,3,5, 3,2,5];
      geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      mainMesh = new THREE.Mesh(geo, mainMat);
      break;
    }

    case 'stairStep': {
      const steps = 3;
      const stepW = w / steps;
      const stepH = h / steps;
      for (let i = 0; i < steps; i++) {
        const geo = new THREE.BoxGeometry(w - i * stepW, stepH * (i + 1), d);
        const mesh = new THREE.Mesh(geo, mainMat);
        mesh.position.set(-i * stepW / 2, stepH * (i + 1) / 2, 0);
        group.add(mesh);
      }
      return group;
    }

    default: {
      // box, plate, tile
      const geo = new THREE.BoxGeometry(w - 0.05, h, d - 0.05);
      mainMesh = new THREE.Mesh(geo, mainMat);
      mainMesh.position.y = h / 2;
    }
  }

  group.add(mainMesh);

  // Add studs on top for box/plate shapes
  if (piece.studs && (piece.shape === 'box' || piece.shape === 'plate' || piece.shape === 'cylinder')) {
    const studRadius = 0.2;
    const studHeight = 0.15;
    const studGeo = new THREE.CylinderGeometry(studRadius, studRadius, studHeight, 12);
    
    for (let sx = 0; sx < piece.width; sx++) {
      for (let sz = 0; sz < piece.depth; sz++) {
        const stud = new THREE.Mesh(studGeo, studMat);
        const xPos = (sx - (piece.width - 1) / 2) * STUD_SIZE;
        const zPos = (sz - (piece.depth - 1) / 2) * STUD_SIZE;
        stud.position.set(xPos, h + studHeight / 2, zPos);
        group.add(stud);
      }
    }
  }

  return group;
}

export function gridToWorld(gx: number, gy: number, gz: number, piece: BrickPiece): THREE.Vector3 {
  return new THREE.Vector3(
    gx * STUD_SIZE,
    gy * PLATE_HEIGHT * piece.height,
    gz * STUD_SIZE
  );
}

// Ghost preview mesh
export function createGhostMesh(piece: BrickPiece, color: string): THREE.Group {
  const group = createBrickMesh(piece, color);
  group.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      (child.material as THREE.MeshPhongMaterial).transparent = true;
      (child.material as THREE.MeshPhongMaterial).opacity = 0.4;
    }
  });
  return group;
}

// Highlight outline
export function createHighlight(piece: BrickPiece): THREE.LineSegments {
  const w = piece.width * STUD_SIZE;
  const d = piece.depth * STUD_SIZE;
  const h = piece.height * PLATE_HEIGHT;
  const geo = new THREE.BoxGeometry(w + 0.05, h + 0.05, d + 0.05);
  const edges = new THREE.EdgesGeometry(geo);
  const mat = new THREE.LineBasicMaterial({ color: 0xffdd00, linewidth: 2 });
  const lines = new THREE.LineSegments(edges, mat);
  lines.position.y = h / 2;
  return lines;
}
