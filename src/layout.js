// Shared dimensions for the rainy convenience-store corner diorama.
export const HALF = 9;
export const ROAD_Y = 0;
export const WALK_Y = 0.14;

export const CORNER = { x: 2.9, z: 2.9, r: 1.38 };

export const STORE = {
  x0: -4.6, x1: 1.72, z0: -6.4, z1: 0.97,
  ix0: -4.46, ix1: 1.58, iz0: -6.25, iz1: 0.85,
  floor: 0.30, ceil: 2.88, roof: 3.45,
  glassY0: 0.62, glassY1: 2.5,
};

export const NEIGHBOR = { x0: -9.0, x1: -5.8, z0: -6.6, z1: 0.97, top: 2.9, ridge: 3.72 };

export const ALLEY = { x0: -5.8, x1: -4.6, z0: -6.4, z1: 0.97 };

export const DOOR = { x0: -0.36, x1: 1.14, cx: 0.39, z: 1.02, top: 2.46 };

// Puddles: [x, z, halfSizeX, halfSizeZ, rotationY]
export const PUDDLES = [
  [-2.55, 4.25, 1.45, 0.58, 0.10],
  [0.55, 6.10, 0.95, 0.42, -0.16],
  [-6.60, 7.45, 1.50, 0.68, 0.10],
  [4.05, 6.75, 1.15, 0.50, 0.05],
  [-0.50, 7.62, 0.85, 0.34, -0.10],
  [5.30, 4.08, 0.88, 0.38, 0.22],
  [4.65, -0.60, 0.70, 1.10, 0.06],
  [6.95, -5.35, 0.76, 1.35, 0.10],
  [4.95, -4.00, 0.62, 0.78, -0.10],
  [7.15, 0.05, 0.68, 0.55, 0.20],
  [-0.95, 2.28, 0.55, 0.19, 0.05],
  [1.55, 2.36, 0.36, 0.16, 0.35],
  [-3.25, 2.28, 0.60, 0.20, -0.06],
  [-5.20, 1.95, 0.36, 0.20, 0.0],
  [-1.15, 1.93, 0.42, 0.16, 0.04],
];

// Area of the raised corner block (world coordinates)
export function onSidewalk(x, z) {
  return x <= CORNER.x && z <= CORNER.z;
}

export function inStore(x, z) {
  return x > STORE.x0 && x < STORE.x1 && z > STORE.z0 && z < STORE.z1;
}

export function inNeighbor(x, z) {
  return x > NEIGHBOR.x0 && x < NEIGHBOR.x1 && z < NEIGHBOR.z1 && z > NEIGHBOR.z0;
}
