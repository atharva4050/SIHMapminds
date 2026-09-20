import * as THREE from "three";

/**
 * Creates a procedural 3D Quadcopter Survey Drone with spinning rotors,
 * navigation strobe LEDs, 4K camera gimbal, and dynamic LiDAR scanner cone.
 */
export function createDroneModel() {
  const root = new THREE.Group();
  root.name = "SurveyDrone";

  const propellers = [];
  const strobes = [];

  // Carbon fiber / titanium materials
  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.8,
    roughness: 0.3,
  });

  const accentMaterial = new THREE.MeshStandardMaterial({
    color: 0x06b6d4, // Neon cyan
    metalness: 0.5,
    roughness: 0.2,
    emissive: 0x0891b2,
    emissiveIntensity: 0.4,
  });

  const armMaterial = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.9,
    roughness: 0.4,
  });

  const motorMaterial = new THREE.MeshStandardMaterial({
    color: 0x475569,
    metalness: 0.9,
    roughness: 0.2,
  });

  const propMaterial = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.3,
    roughness: 0.4,
    transparent: true,
    opacity: 0.85,
  });

  // 1. Central Body Fuselage
  const bodyGeo = new THREE.BoxGeometry(1.6, 0.4, 2.0);
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMaterial);
  bodyMesh.castShadow = true;
  root.add(bodyMesh);

  // Top aerodynamic canopy
  const canopyGeo = new THREE.CylinderGeometry(0.5, 0.8, 0.3, 8);
  const canopyMesh = new THREE.Mesh(canopyGeo, accentMaterial);
  canopyMesh.position.y = 0.3;
  root.add(canopyMesh);

  // RTK GNSS Mast
  const mastGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.5, 8);
  const mastMesh = new THREE.Mesh(mastGeo, armMaterial);
  mastMesh.position.set(0, 0.55, -0.5);
  root.add(mastMesh);

  const rtkDomeGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.12, 12);
  const rtkDomeMesh = new THREE.Mesh(
    rtkDomeGeo,
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3 })
  );
  rtkDomeMesh.position.set(0, 0.8, -0.5);
  root.add(rtkDomeMesh);

  // 2. Rotor Arms & Motors
  const armPositions = [
    { angle: Math.PI / 4, length: 1.8, isFront: true },    // Front-Right
    { angle: (3 * Math.PI) / 4, length: 1.8, isFront: true }, // Front-Left
    { angle: (5 * Math.PI) / 4, length: 1.8, isFront: false },// Rear-Left
    { angle: (7 * Math.PI) / 4, length: 1.8, isFront: false },// Rear-Right
  ];

  armPositions.forEach((armCfg, i) => {
    const x = Math.cos(armCfg.angle) * armCfg.length;
    const z = Math.sin(armCfg.angle) * armCfg.length;

    // Diagonal Carbon Arm Tube
    const armGeo = new THREE.CylinderGeometry(0.06, 0.06, armCfg.length, 8);
    const armMesh = new THREE.Mesh(armGeo, armMaterial);
    armMesh.position.set(x / 2, 0, z / 2);
    armMesh.rotation.z = Math.PI / 2;
    armMesh.rotation.y = -armCfg.angle;
    root.add(armMesh);

    // Motor Pod
    const motorGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.3, 16);
    const motorMesh = new THREE.Mesh(motorGeo, motorMaterial);
    motorMesh.position.set(x, 0.15, z);
    root.add(motorMesh);

    // Propeller assembly
    const propGroup = new THREE.Group();
    propGroup.position.set(x, 0.34, z);

    // Two blades
    const bladeGeo = new THREE.BoxGeometry(1.6, 0.02, 0.14);
    const bladeMesh = new THREE.Mesh(bladeGeo, propMaterial);
    propGroup.add(bladeMesh);

    const spinnerGeo = new THREE.SphereGeometry(0.09, 8, 8);
    const spinnerMesh = new THREE.Mesh(spinnerGeo, accentMaterial);
    propGroup.add(spinnerMesh);

    root.add(propGroup);
    propellers.push({ group: propGroup, speed: i % 2 === 0 ? 1 : -1 });

    // Navigation LEDs
    const ledColor = armCfg.isFront ? 0x22c55e : 0xef4444; // Green front, Red rear
    const ledMat = new THREE.MeshBasicMaterial({ color: ledColor });
    const ledGeo = new THREE.SphereGeometry(0.08, 8, 8);
    const ledMesh = new THREE.Mesh(ledGeo, ledMat);
    ledMesh.position.set(x, 0.02, z);
    root.add(ledMesh);

    const ledLight = new THREE.PointLight(ledColor, 0.8, 4);
    ledLight.position.set(x, 0.02, z);
    root.add(ledLight);
    strobes.push(ledLight);
  });

  // 3. Camera Gimbal underneath
  const gimbalGroup = new THREE.Group();
  gimbalGroup.position.set(0, -0.3, 0.2);

  const gimbalMountGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.15, 8);
  const gimbalMount = new THREE.Mesh(gimbalMountGeo, armMaterial);
  gimbalGroup.add(gimbalMount);

  const cameraBodyGeo = new THREE.BoxGeometry(0.4, 0.3, 0.4);
  const cameraBody = new THREE.Mesh(cameraBodyGeo, bodyMaterial);
  cameraBody.position.y = -0.18;
  gimbalGroup.add(cameraBody);

  const lensGeo = new THREE.CylinderGeometry(0.12, 0.15, 0.18, 16);
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    metalness: 0.9,
    roughness: 0.1,
    emissive: 0x0284c7,
    emissiveIntensity: 0.3,
  });
  const lens = new THREE.Mesh(lensGeo, lensMat);
  lens.rotation.x = Math.PI / 2;
  lens.position.set(0, -0.18, 0.22);
  gimbalGroup.add(lens);

  root.add(gimbalGroup);

  // 4. Volumetric Dynamic LiDAR Scanning Frustum
  const scanConeHeight = 25;
  const scanConeRadius = 14;
  const coneGeo = new THREE.ConeGeometry(scanConeRadius, scanConeHeight, 24, 8, true);
  // Rotate so vertex is at origin and expands downward
  coneGeo.translate(0, -scanConeHeight / 2, 0);
  coneGeo.rotateX(Math.PI);

  const scanConeMat = new THREE.MeshBasicMaterial({
    color: 0x06b6d4,
    wireframe: true,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
  });

  const scanCone = new THREE.Mesh(coneGeo, scanConeMat);
  scanCone.position.set(0, -0.4, 0);
  root.add(scanCone);

  // Inner solid laser beam
  const beamGeo = new THREE.CylinderGeometry(0.05, 0.05, scanConeHeight, 6);
  beamGeo.translate(0, -scanConeHeight / 2, 0);
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.8,
  });
  const laserBeam = new THREE.Mesh(beamGeo, beamMat);
  laserBeam.position.set(0, -0.4, 0);
  root.add(laserBeam);

  // Scanner Ground Ring Wave
  const ringGeo = new THREE.RingGeometry(1, scanConeRadius, 32);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x06b6d4,
    transparent: true,
    opacity: 0.4,
    side: THREE.DoubleSide,
  });
  const scanRing = new THREE.Mesh(ringGeo, ringMat);
  scanRing.position.set(0, -scanConeHeight, 0);
  root.add(scanRing);

  // Searchlight
  const spotLight = new THREE.SpotLight(0x38bdf8, 3, 40, Math.PI / 4, 0.3, 1);
  spotLight.position.set(0, -0.3, 0);
  spotLight.target.position.set(0, -25, 0);
  root.add(spotLight);
  root.add(spotLight.target);

  // Drone Update Method
  let strobeTimer = 0;
  let ringScale = 0.1;

  root.update = (delta, isScanning = true, renderMode = "cadastral") => {
    // 1. High-speed propeller rotation
    propellers.forEach((p) => {
      p.group.rotation.y += delta * 45 * p.speed;
    });

    // 2. Strobe light blinking
    strobeTimer += delta;
    if (strobeTimer > 0.6) {
      strobeTimer = 0;
      strobes.forEach((s) => {
        s.intensity = s.intensity > 0.2 ? 0.05 : 1.2;
      });
    }

    // 3. Scan cone & laser animation
    if (isScanning) {
      scanCone.visible = true;
      laserBeam.visible = true;
      scanRing.visible = true;
      spotLight.visible = true;

      scanCone.rotation.y += delta * 0.8;

      // Pulse scan wave ring
      ringScale += delta * 1.2;
      if (ringScale > 1.0) ringScale = 0.1;
      scanRing.scale.set(ringScale, ringScale, ringScale);
      ringMat.opacity = (1.0 - ringScale) * 0.6;

      // Color adjustments based on renderMode
      if (renderMode === "lidar") {
        scanConeMat.color.setHex(0x10b981); // Emerald laser in LiDAR mode
        scanRing.material.color.setHex(0x10b981);
        beamMat.color.setHex(0x34d399);
      } else if (renderMode === "elevation") {
        scanConeMat.color.setHex(0xf59e0b); // Amber in elevation mode
        scanRing.material.color.setHex(0xf59e0b);
        beamMat.color.setHex(0xfbbf24);
      } else {
        scanConeMat.color.setHex(0x06b6d4); // Default Cyan
        scanRing.material.color.setHex(0x06b6d4);
        beamMat.color.setHex(0x38bdf8);
      }
    } else {
      scanCone.visible = false;
      laserBeam.visible = false;
      scanRing.visible = false;
    }
  };

  return root;
}
