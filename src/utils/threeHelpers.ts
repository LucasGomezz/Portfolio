// src/utils/threeHelpers.ts
import * as THREE from "three";

export function getTextureAspect(tex: THREE.Texture): number {
  const img = tex.image;
  if (img && typeof img === "object" && "width" in img && "height" in img) {
    const w = (img as { width: number }).width;
    const h = (img as { height: number }).height;
    if (w > 0 && h > 0) return w / h;
  }
  return 1;
}

export function configurePixelTexture(t: THREE.Texture) {
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.needsUpdate = true;
}

export function quadraticBezier(
  out: THREE.Vector3,
  a: THREE.Vector3,
  b: THREE.Vector3,
  c: THREE.Vector3,
  t: number
) {
  const it = 1 - t;
  out
    .copy(a)
    .multiplyScalar(it * it)
    .add(b.clone().multiplyScalar(2 * it * t))
    .add(c.clone().multiplyScalar(t * t));
  return out;
}
