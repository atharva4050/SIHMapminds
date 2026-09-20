import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createDroneModel } from "./DroneModel";
import { PARCELS_DATA } from "./parcelData";

export default function ThreeCadastreScene({
  cameraMode = "orbit", // 'orbit' | 'drone_fpv' | 'ortho' | 'cinematic'
  renderMode = "cadastral", // 'cadastral' | 'lidar' | 'elevation' | 'night'
  activeStep = 1, // 1 to 5
  selectedParcelId = null,
  onSelectParcel = () => {},
  onHoverParcel = () => {},
  isScanning = true,
  droneSpeed = 1,
  className = "w-full h-full",
}) {
  const mountRef = useRef(null);

  // References to keep across re-renders without full canvas re-creation
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const droneRef = useRef(null);
  const buildingsGroupRef = useRef(null);
  const pointCloudRef = useRef(null);
  const flightPathLineRef = useRef(null);
  const selectionMarkerRef = useRef(null);
  const hoverOutlineRef = useRef(null);

  // Props refs for access inside requestAnimationFrame
  const propsRef = useRef({
    cameraMode,
    renderMode,
    activeStep,
    selectedParcelId,
    isScanning,
    droneSpeed,
  });

  useEffect(() => {
    propsRef.current = {
      cameraMode,
      renderMode,
      activeStep,
      selectedParcelId,
      isScanning,
      droneSpeed,
    };
  }, [cameraMode, renderMode, activeStep, selectedParcelId, isScanning, droneSpeed]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 800;
    let height = container.clientHeight || 600;

    // --- 1. Scene Setup ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0f1d); // Deep GIS slate/navy
    scene.fog = new THREE.FogExp2(0x0a0f1d, 0.008);
    sceneRef.current = scene;

    // --- 2. Camera ---
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(45, 48, 55);
    cameraRef.current = camera;

    // --- 3. Renderer ---
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    container.replaceChildren(renderer.domElement);
    rendererRef.current = renderer;

    // --- 4. Controls ---
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.04; // Don't dip beneath ground
    controls.minDistance = 12;
    controls.maxDistance = 220;
    controls.target.set(0, 4, 0);
    controlsRef.current = controls;

    // --- 5. Lighting ---
    const ambientLight = new THREE.AmbientLight(0x1e293b, 1.8);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x0f172a, 0.8);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.2);
    sunLight.position.set(60, 90, 40);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 250;
    const shadowD = 65;
    sunLight.shadow.camera.left = -shadowD;
    sunLight.shadow.camera.right = shadowD;
    sunLight.shadow.camera.top = shadowD;
    sunLight.shadow.camera.bottom = -shadowD;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    // Accent Cyberpunk Rim Lights
    const rimCyan = new THREE.PointLight(0x06b6d4, 2.5, 90);
    rimCyan.position.set(-45, 18, -40);
    scene.add(rimCyan);

    const rimAmber = new THREE.PointLight(0xf59e0b, 2.0, 90);
    rimAmber.position.set(45, 22, 40);
    scene.add(rimAmber);

    // --- 6. Environment & Terrain ---
    // Engineering GIS Coordinate Grid
    const gridHelper = new THREE.GridHelper(140, 70, 0x06b6d4, 0x1e293b);
    gridHelper.position.y = 0.02;
    scene.add(gridHelper);

    // Base Ground Plane
    const groundGeo = new THREE.PlaneGeometry(160, 160, 32, 32);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x070c18,
      roughness: 0.85,
      metalness: 0.1,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Cadastral Roadways Network
    const roadGroup = new THREE.Group();
    const roadMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.6,
    });

    // Horizontal main road
    const hRoadGeo = new THREE.PlaneGeometry(150, 7);
    const hRoad = new THREE.Mesh(hRoadGeo, roadMat);
    hRoad.rotation.x = -Math.PI / 2;
    hRoad.position.set(0, 0.04, 0);
    roadGroup.add(hRoad);

    // Vertical main road
    const vRoadGeo = new THREE.PlaneGeometry(7, 150);
    const vRoad = new THREE.Mesh(vRoadGeo, roadMat);
    vRoad.rotation.x = -Math.PI / 2;
    vRoad.position.set(0, 0.04, 0);
    roadGroup.add(vRoad);

    // Outer perimeter ring road
    const ringRoadGeo = new THREE.RingGeometry(52, 58, 48);
    const ringRoad = new THREE.Mesh(ringRoadGeo, roadMat);
    ringRoad.rotation.x = -Math.PI / 2;
    ringRoad.position.set(0, 0.03, 0);
    roadGroup.add(ringRoad);

    scene.add(roadGroup);

    // --- 7. Procedural Buildings & Plots ---
    const buildingsGroup = new THREE.Group();
    scene.add(buildingsGroup);
    buildingsGroupRef.current = buildingsGroup;

    const buildingMeshes = [];

    PARCELS_DATA.forEach((parcel) => {
      const [x, , z] = parcel.position;
      const [w, h, d] = parcel.size;

      const parcelGroup = new THREE.Group();
      parcelGroup.position.set(x, 0, z);

      // A) Cadastral Plot Boundary (Floor Slab)
      const plotPadding = 2.5;
      const plotGeo = new THREE.BoxGeometry(w + plotPadding, 0.1, d + plotPadding);
      const plotMat = new THREE.MeshStandardMaterial({
        color: 0x111e38,
        roughness: 0.9,
      });
      const plotMesh = new THREE.Mesh(plotGeo, plotMat);
      plotMesh.position.y = 0.05;
      plotMesh.receiveShadow = true;
      parcelGroup.add(plotMesh);

      // Boundary Line glow
      const boundaryEdgeGeo = new THREE.EdgesGeometry(plotGeo);
      const boundaryLineMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(parcel.zoneColor),
        linewidth: 2,
      });
      const boundaryLine = new THREE.LineSegments(boundaryEdgeGeo, boundaryLineMat);
      boundaryLine.position.y = 0.06;
      parcelGroup.add(boundaryLine);

      // B) 3D Extruded Building
      const bldgGeo = new THREE.BoxGeometry(w, h, d);
      bldgGeo.translate(0, h / 2, 0);

      // Custom vertex color for elevation shader mode
      const posAttr = bldgGeo.attributes.position;
      const colors = [];
      for (let i = 0; i < posAttr.count; i++) {
        const py = posAttr.getY(i);
        const ratio = py / 40.0; // Normalized height
        const c = new THREE.Color();
        c.setHSL(0.6 - ratio * 0.6, 0.9, 0.5); // Blue to yellow/red
        colors.push(c.r, c.g, c.b);
      }
      bldgGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

      const bldgMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.25,
        roughness: 0.4,
      });

      const bldgMesh = new THREE.Mesh(bldgGeo, bldgMat);
      bldgMesh.castShadow = true;
      bldgMesh.receiveShadow = true;
      bldgMesh.userData = { parcel, boundaryLine, bldgMat, originalColor: 0x1e293b };
      parcelGroup.add(bldgMesh);
      buildingMeshes.push(bldgMesh);

      // Edges wireframe highlight
      const edgesGeo = new THREE.EdgesGeometry(bldgGeo);
      const edgesMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(parcel.zoneColor),
        transparent: true,
        opacity: 0.6,
      });
      const edgesLine = new THREE.LineSegments(edgesGeo, edgesMat);
      parcelGroup.add(edgesLine);
      bldgMesh.userData.edgesLine = edgesLine;

      // C) Rooftop Elements (Parapet / HVAC / Solar)
      const roofTopY = h;
      if (h > 10) {
        // High rise HVAC unit
        const hvacGeo = new THREE.BoxGeometry(w * 0.35, 1.2, d * 0.35);
        const hvacMesh = new THREE.Mesh(
          hvacGeo,
          new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8 })
        );
        hvacMesh.position.set(0, roofTopY + 0.6, 0);
        parcelGroup.add(hvacMesh);

        // Rooftop communication antenna
        const antGeo = new THREE.CylinderGeometry(0.04, 0.08, 4.0, 6);
        const antMesh = new THREE.Mesh(
          antGeo,
          new THREE.MeshStandardMaterial({ color: 0x94a3b8 })
        );
        antMesh.position.set(w * 0.25, roofTopY + 2.0, d * 0.25);
        parcelGroup.add(antMesh);

        // Blinking red warning beacon atop tall buildings
        const beaconLight = new THREE.PointLight(0xef4444, 1.2, 12);
        beaconLight.position.set(w * 0.25, roofTopY + 4.1, d * 0.25);
        parcelGroup.add(beaconLight);
      }

      // D) Floating Holographic Khasra Label Anchor
      const labelPoleGeo = new THREE.CylinderGeometry(0.02, 0.02, 3.0, 4);
      const labelPole = new THREE.Mesh(
        labelPoleGeo,
        new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.4 })
      );
      labelPole.position.set(0, roofTopY + 1.5, 0);
      parcelGroup.add(labelPole);

      buildingsGroup.add(parcelGroup);
    });

    // --- 8. Selection / Focus Marker ---
    const selGeo = new THREE.BoxGeometry(1, 1, 1);
    const selEdges = new THREE.EdgesGeometry(selGeo);
    const selLineMat = new THREE.LineBasicMaterial({
      color: 0x06b6d4,
      linewidth: 3,
    });
    const selectionMarker = new THREE.LineSegments(selEdges, selLineMat);
    selectionMarker.visible = false;
    scene.add(selectionMarker);
    selectionMarkerRef.current = selectionMarker;

    // Hover Outline Box
    const hoverGeo = new THREE.BoxGeometry(1, 1, 1);
    const hoverEdges = new THREE.EdgesGeometry(hoverGeo);
    const hoverMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
    const hoverOutline = new THREE.LineSegments(hoverEdges, hoverMat);
    hoverOutline.visible = false;
    scene.add(hoverOutline);
    hoverOutlineRef.current = hoverOutline;

    // --- 9. LiDAR Point Cloud Particle System ---
    const ptCount = 7500;
    const ptGeo = new THREE.BufferGeometry();
    const ptPositions = new Float32Array(ptCount * 3);
    const ptColors = new Float32Array(ptCount * 3);

    for (let i = 0; i < ptCount; i++) {
      const px = (Math.random() - 0.5) * 110;
      const pz = (Math.random() - 0.5) * 110;
      // Procedural height matching buildings or terrain
      let py = 0.2;
      PARCELS_DATA.forEach((p) => {
        const [bx, , bz] = p.position;
        const [bw, bh, bd] = p.size;
        if (Math.abs(px - bx) < bw / 2 + 1 && Math.abs(pz - bz) < bd / 2 + 1) {
          py = Math.random() * bh;
        }
      });

      ptPositions[i * 3] = px;
      ptPositions[i * 3 + 1] = py;
      ptPositions[i * 3 + 2] = pz;

      // LiDAR elevation coloring
      const hNorm = py / 38;
      const c = new THREE.Color();
      c.setHSL(0.48 - hNorm * 0.45, 1.0, 0.55); // Cyan-green to warm orange
      ptColors[i * 3] = c.r;
      ptColors[i * 3 + 1] = c.g;
      ptColors[i * 3 + 2] = c.b;
    }

    ptGeo.setAttribute("position", new THREE.BufferAttribute(ptPositions, 3));
    ptGeo.setAttribute("color", new THREE.BufferAttribute(ptColors, 3));

    const ptMat = new THREE.PointsMaterial({
      size: 0.65,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });

    const pointCloud = new THREE.Points(ptGeo, ptMat);
    pointCloud.visible = false; // toggled in lidar renderMode
    scene.add(pointCloud);
    pointCloudRef.current = pointCloud;

    // --- 10. Autonomous 3D Survey Drone ---
    const drone = createDroneModel();
    drone.position.set(0, 24, 0);
    drone.scale.set(1.4, 1.4, 1.4);
    scene.add(drone);
    droneRef.current = drone;

    // Flight Waypoint Path (Survey Lawnmower pattern)
    const waypoints = [
      new THREE.Vector3(-38, 24, -38),
      new THREE.Vector3(-38, 24, 38),
      new THREE.Vector3(-18, 24, 38),
      new THREE.Vector3(-18, 24, -38),
      new THREE.Vector3(0, 26, -38),
      new THREE.Vector3(0, 26, 38),
      new THREE.Vector3(18, 24, 38),
      new THREE.Vector3(18, 24, -38),
      new THREE.Vector3(38, 24, -38),
      new THREE.Vector3(38, 24, 38),
    ];
    const flightCurve = new THREE.CatmullRomCurve3(waypoints, true);

    const pathPoints = flightCurve.getPoints(200);
    const pathGeo = new THREE.BufferGeometry().setFromPoints(pathPoints);
    const pathMat = new THREE.LineDashedMaterial({
      color: 0x06b6d4,
      dashSize: 2,
      gapSize: 1.5,
      transparent: true,
      opacity: 0.7,
    });
    const flightLine = new THREE.Line(pathGeo, pathMat);
    flightLine.computeLineDistances();
    scene.add(flightLine);
    flightPathLineRef.current = flightLine;

    // Waypoint Marker Rings
    waypoints.forEach((wp, idx) => {
      const ringG = new THREE.RingGeometry(1.2, 1.5, 16);
      ringG.rotateX(-Math.PI / 2);
      const ringM = new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.5,
      });
      const ring = new THREE.Mesh(ringG, ringM);
      ring.position.copy(wp);
      scene.add(ring);
    });

    // --- 11. Raycasting for Hover & Click ---
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoveredMesh = null;

    const handlePointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(buildingMeshes, false);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        if (hoveredMesh !== hit) {
          if (hoveredMesh && hoveredMesh.userData.edgesLine) {
            hoveredMesh.userData.edgesLine.material.color.set(
              hoveredMesh.userData.parcel.zoneColor
            );
          }
          hoveredMesh = hit;
          if (hit.userData.edgesLine) {
            hit.userData.edgesLine.material.color.setHex(0xffffff);
          }
          container.style.cursor = "pointer";
          onHoverParcel(hit.userData.parcel);
        }
      } else {
        if (hoveredMesh) {
          if (hoveredMesh.userData.edgesLine) {
            hoveredMesh.userData.edgesLine.material.color.set(
              hoveredMesh.userData.parcel.zoneColor
            );
          }
          hoveredMesh = null;
          container.style.cursor = "default";
          onHoverParcel(null);
        }
      }
    };

    const handleClick = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(buildingMeshes, false);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        const parcel = hit.userData.parcel;
        onSelectParcel(parcel);

        // Focus camera closer to selected parcel smoothly
        const [px, , pz] = parcel.position;
        if (controlsRef.current && propsRef.current.cameraMode === "orbit") {
          controlsRef.current.target.set(px, parcel.size[1] / 2, pz);
        }
      }
    };

    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("click", handleClick);

    // --- 12. Animation Loop ---
    let animationFrameId;
    let clock = new THREE.Clock();
    let flightProgress = 0;
    let cinematicAngle = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();
      const currentProps = propsRef.current;

      // 1. Advance drone along spline
      flightProgress += (delta * 0.025 * currentProps.droneSpeed) % 1;
      const dronePos = flightCurve.getPoint(flightProgress % 1);
      const nextPos = flightCurve.getPoint((flightProgress + 0.005) % 1);

      drone.position.copy(dronePos);

      // Orient drone along flight path tangent
      const dir = new THREE.Vector3().subVectors(nextPos, dronePos).normalize();
      if (dir.length() > 0.001) {
        const targetRot = Math.atan2(dir.x, dir.z);
        drone.rotation.y = targetRot;
        // Natural slight bank angle during flight
        drone.rotation.z = -dir.x * 0.15;
      }

      // Update drone components (rotors, strobes, laser cone)
      drone.update(delta, currentProps.isScanning, currentProps.renderMode);

      // 2. Render Mode Shader Adaptations
      const isLidar = currentProps.renderMode === "lidar";
      const isElev = currentProps.renderMode === "elevation";
      const isNight = currentProps.renderMode === "night";

      if (pointCloudRef.current) {
        pointCloudRef.current.visible = isLidar || currentProps.activeStep === 2;
      }

      // Update building materials according to renderMode
      buildingMeshes.forEach((mesh) => {
        const p = mesh.userData.parcel;
        if (isLidar) {
          mesh.material.wireframe = true;
          mesh.material.color.setHex(0x10b981);
          mesh.material.vertexColors = false;
        } else if (isElev) {
          mesh.material.wireframe = false;
          mesh.material.vertexColors = true; // Chromatic height gradient
        } else if (isNight) {
          mesh.material.wireframe = false;
          mesh.material.vertexColors = false;
          mesh.material.color.setHex(0x0a101f);
          mesh.material.emissive.setHex(0x0369a1);
          mesh.material.emissiveIntensity = 0.25;
        } else {
          // Cadastral standard
          mesh.material.wireframe = false;
          mesh.material.vertexColors = false;
          mesh.material.color.setHex(0x1e293b);
          mesh.material.emissive.set(p.zoneColor);
          mesh.material.emissiveIntensity = 0.15;
        }
      });

      // 3. Highlight Selected Parcel with Marker
      if (currentProps.selectedParcelId) {
        const selectedObj = buildingMeshes.find(
          (m) => m.userData.parcel.id === currentProps.selectedParcelId
        );
        if (selectedObj) {
          const p = selectedObj.userData.parcel;
          const [px, , pz] = p.position;
          const [pw, ph, pd] = p.size;
          selectionMarker.visible = true;
          selectionMarker.position.set(px, ph / 2, pz);
          selectionMarker.scale.set(pw + 1.2, ph + 0.8, pd + 1.2);
          // Pulsing cyan outline
          selLineMat.color.setHSL(0.52, 1, 0.5 + Math.sin(time * 6) * 0.2);
        }
      } else {
        selectionMarker.visible = false;
      }

      // 4. Camera Modes
      if (currentProps.cameraMode === "drone_fpv") {
        controls.enabled = false;
        // Position camera right at drone gimbal looking forward and slightly down
        camera.position.copy(drone.position).add(new THREE.Vector3(0, -0.6, 0.4));
        const lookTarget = drone.position
          .clone()
          .add(dir.clone().multiplyScalar(22))
          .add(new THREE.Vector3(0, -14, 0));
        camera.lookAt(lookTarget);
      } else if (currentProps.cameraMode === "ortho") {
        controls.enabled = true;
        // Top-down Cadastral View
        controls.target.set(0, 0, 0);
        camera.position.lerp(new THREE.Vector3(0, 110, 0.001), 0.05);
        camera.lookAt(0, 0, 0);
      } else if (currentProps.cameraMode === "cinematic") {
        controls.enabled = false;
        cinematicAngle += delta * 0.18;
        const radius = 62;
        const camX = Math.cos(cinematicAngle) * radius;
        const camZ = Math.sin(cinematicAngle) * radius;
        camera.position.set(camX, 32 + Math.sin(time * 0.5) * 6, camZ);
        camera.lookAt(0, 8, 0);
      } else {
        // Free Orbit
        controls.enabled = true;
        controls.update();
      }

      renderer.render(scene, camera);
    };

    animate();

    // --- 13. Handle Window Resize ---
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 800;
      height = container.clientHeight || 600;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);
    window.addEventListener("resize", handleResize);

    // --- 14. Cleanup ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("click", handleClick);
      controls.dispose();
      renderer.dispose();
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`relative overflow-hidden select-none cursor-grab active:cursor-grabbing ${className}`}
    />
  );
}
