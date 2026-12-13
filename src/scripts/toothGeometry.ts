import {
  type BufferGeometry,
  CatmullRomCurve3,
  LatheGeometry,
  SphereGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three';

/**
 * Procedural 3D tooth crown + tapered helical titanium implant screw.
 * Original geometry authored for Future Rays Diagnostics and Dentistry.
 * Keeps total 3D payload minimal (no external multi-megabyte GLB files).
 */
export function createCrownGeometry(): BufferGeometry {
  const geom = new SphereGeometry(0.76, 40, 32);
  const pos = geom.attributes.position;
  const v = new Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    // Flatten slightly vertically and square off rounded molar silhouette
    const yNorm = v.y / 0.76; // -1..1
    const angle = Math.atan2(v.z, v.x);
    const radial = Math.hypot(v.x, v.z);

    // Gentle 4-lobe rounded molar profile in XZ
    const squircle = 1 + 0.085 * Math.cos(4 * angle);
    v.x *= squircle;
    v.z *= squircle;

    // Taper smoothly toward cervical neck (bottom of crown)
    if (yNorm < 0) {
      const neckTaper = 1 - Math.pow(Math.abs(yNorm), 1.4) * 0.36;
      v.x *= neckTaper;
      v.z *= neckTaper;
      v.y *= 0.96;
    } else {
      // Sculpt 4 gentle occlusal cusps and central fossa on top
      const cuspBump = 0.12 * Math.cos(2 * angle) * Math.sin(2 * angle) * Math.min(1, radial / 0.45);
      const cuspRing = Math.sin(Math.min(1, radial / 0.65) * Math.PI) * 0.13;
      const fossaDip = Math.exp(-radial * radial * 7.5) * 0.15;
      v.y = v.y * 0.98 + (cuspRing + Math.abs(cuspBump) - fossaDip) * Math.pow(yNorm, 1.15);
    }

    pos.setXYZ(i, v.x * 0.92, v.y + 0.6, v.z * 0.92);
  }

  geom.computeVertexNormals();
  return geom;
}

export function createImplantShaftGeometry(): BufferGeometry {
  // Smooth tapered abutment collar + titanium core
  const points: Vector2[] = [
    new Vector2(0.0, -1.32),
    new Vector2(0.14, -1.29),
    new Vector2(0.22, -1.16),
    new Vector2(0.30, -0.34),
    new Vector2(0.36, -0.14),
    new Vector2(0.42, -0.05),
    new Vector2(0.44, 0.04),
    new Vector2(0.0, 0.04),
  ];
  return new LatheGeometry(points, 36);
}

export function createImplantThreadGeometry(): BufferGeometry {
  const turns = 7.5;
  const segments = 220;
  const curvePoints: Vector3[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const angle = t * turns * Math.PI * 2;
    const y = -0.32 - t * 0.86;
    const radius = 0.305 - t * 0.115;
    curvePoints.push(new Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
  }

  const curve = new CatmullRomCurve3(curvePoints);
  return new TubeGeometry(curve, segments, 0.026, 8, false);
}

export function createPulpCoreGeometry(): BufferGeometry {
  // Internal anatomical highlight for the Diagnostics X-ray reveal
  const points: Vector2[] = [
    new Vector2(0.0, -0.15),
    new Vector2(0.09, 0.08),
    new Vector2(0.26, 0.42),
    new Vector2(0.22, 0.68),
    new Vector2(0.0, 0.74),
  ];
  return new LatheGeometry(points, 24);
}
