import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  createStudioBackground,
  createWoodFloorTextures,
  buildStudioRoom,
  createElegantGrid,
  setupStudioLighting,
  setupHDREnvironment,
  createPostPipeline,
  configureRenderer,
  applySelectionVisual,
  pulseSelectionVisuals
} from '../lib/studioViewport.js';
import { 
  Trash2, 
  RotateCw, 
  Maximize2, 
  Paintbrush, 
  Eye, 
  Video, 
  Move, 
  Grid,
  Volume2,
  VolumeX,
  Compass,
  AlertTriangle
} from 'lucide-react';

export default function ARCanvas({ 
  placedObjects, 
  setPlacedObjects, 
  selectedId, 
  setSelectedId, 
  lightIntensity, 
  setLightIntensity,
  lightColor, 
  setLightColor,
  lightTemp,
  setLightTemp,
  setSystemStats,
  arMode,
  setArMode
}) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const controlsRef = useRef(null);
  const objectsGroupRef = useRef(null);
  const gridHelperRef = useRef(null);
  const composerRef = useRef(null);
  const pmremRef = useRef(null);
  const floorTexturesRef = useRef(null);
  const clockRef = useRef(null);
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());
  const isDraggingObj = useRef(false);
  const dragPlaneRef = useRef(null);
  
  const [collisionDetected, setCollisionDetected] = useState(false);
  const [showGrid, setShowGrid] = useState(true);

  // Convert Kelvin temperature to RGB
  // Heuristic algorithm for color temp conversion
  const kelvinToRGB = (temp) => {
    let t = temp / 100;
    let r, g, b;

    if (t <= 66) {
      r = 255;
      g = Math.min(255, Math.max(0, 99.4708025861 * Math.log(t) - 161.1195681661));
      if (t <= 19) {
        b = 0;
      } else {
        b = Math.min(255, Math.max(0, 138.5177312231 * Math.log(t - 10) - 305.0447927307));
      }
    } else {
      r = Math.min(255, Math.max(0, 329.698727446 * Math.pow(t - 60, -0.1332047592)));
      g = Math.min(255, Math.max(0, 288.1221695283 * Math.pow(t - 60, -0.0755148492)));
      b = 255;
    }

    return new THREE.Color(r / 255, g / 255, b / 255);
  };

  // Build gorgeous procedural 3D models using Three.js primitives
  const createProceduralMesh = (type, colorHex) => {
    const group = new THREE.Group();
    const material = new THREE.MeshPhysicalMaterial({ 
      color: new THREE.Color(colorHex),
      roughness: 0.65,
      metalness: 0.05,
      clearcoat: 0.1,
      clearcoatRoughness: 0.3
    });
    
    const woodMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x6e4522, // Richer wood base tone
      roughness: 0.7,
      metalness: 0.05,
      clearcoat: 0.2,
      clearcoatRoughness: 0.4
    });

    const metalMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xeeeeee,
      roughness: 0.15,
      metalness: 0.95,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.9, // Real glass transmission 
      opacity: 1,
      metalness: 0.1,
      roughness: 0.05,
      ior: 1.5, // Index of refraction
      thickness: 0.2, // Simulate internal glass volume
      envMapIntensity: 1.5
    });

    switch (type) {
      case 'sofa': {
        // Main base seat
        const seat = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.25, 0.85), material);
        seat.position.y = 0.25;
        seat.castShadow = true;
        seat.receiveShadow = true;
        group.add(seat);

        // Backrest
        const back = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.6, 0.2), material);
        back.position.set(0, 0.65, -0.325);
        back.castShadow = true;
        group.add(back);

        // Armrests
        const armL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.5, 0.85), material);
        armL.position.set(-1.05, 0.4, 0);
        armL.castShadow = true;
        group.add(armL);

        const armR = armL.clone();
        armR.position.x = 1.05;
        group.add(armR);

        // Cushions
        const cushionMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(colorHex).multiplyScalar(0.9),
          roughness: 0.7
        });
        const cush1 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.15, 0.7), cushionMat);
        cush1.position.set(-0.48, 0.35, 0.05);
        cush1.castShadow = true;
        group.add(cush1);

        const cush2 = cush1.clone();
        cush2.position.x = 0.48;
        group.add(cush2);

        // Legs (Wood cylinders)
        const legGeom = new THREE.CylinderGeometry(0.04, 0.03, 0.15, 8);
        const leg1 = new THREE.Mesh(legGeom, woodMaterial);
        leg1.position.set(-0.95, 0.075, -0.35);
        leg1.castShadow = true;
        group.add(leg1);

        const leg2 = leg1.clone(); leg2.position.set(0.95, 0.075, -0.35); group.add(leg2);
        const leg3 = leg1.clone(); leg3.position.set(-0.95, 0.075, 0.35); group.add(leg3);
        const leg4 = leg1.clone(); leg4.position.set(0.95, 0.075, 0.35); group.add(leg4);
        break;
      }
      case 'armchair': {
        // Seat cushion
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.25, 0.8), material);
        seat.position.y = 0.25;
        seat.castShadow = true;
        seat.receiveShadow = true;
        group.add(seat);

        // Backrest
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.7, 0.15), material);
        back.position.set(0, 0.65, -0.325);
        back.castShadow = true;
        group.add(back);

        // Armrests
        const armL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.45, 0.8), material);
        armL.position.set(-0.4, 0.35, 0);
        armL.castShadow = true;
        group.add(armL);

        const armR = armL.clone();
        armR.position.x = 0.4;
        group.add(armR);

        // Wooden angled legs
        const legGeom = new THREE.CylinderGeometry(0.03, 0.02, 0.15, 8);
        const leg1 = new THREE.Mesh(legGeom, woodMaterial);
        leg1.position.set(-0.35, 0.075, -0.3);
        leg1.rotation.z = 0.1;
        leg1.castShadow = true;
        group.add(leg1);

        const leg2 = leg1.clone(); leg2.position.set(0.35, 0.075, -0.3); leg2.rotation.z = -0.1; group.add(leg2);
        const leg3 = leg1.clone(); leg3.position.set(-0.35, 0.075, 0.3); leg3.rotation.z = 0.1; group.add(leg3);
        const leg4 = leg1.clone(); leg4.position.set(0.35, 0.075, 0.3); leg4.rotation.z = -0.1; group.add(leg4);
        break;
      }
      case 'dining-table': {
        // Table top
        const top = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 0.9), woodMaterial);
        top.position.y = 0.75;
        top.castShadow = true;
        top.receiveShadow = true;
        group.add(top);

        // Metal base frame legs
        const baseGeom = new THREE.BoxGeometry(0.06, 0.72, 0.06);
        const leg1 = new THREE.Mesh(baseGeom, metalMaterial);
        leg1.position.set(-0.8, 0.36, -0.38);
        leg1.castShadow = true;
        group.add(leg1);

        const leg2 = leg1.clone(); leg2.position.set(0.8, 0.36, -0.38); group.add(leg2);
        const leg3 = leg1.clone(); leg3.position.set(-0.8, 0.36, 0.38); group.add(leg3);
        const leg4 = leg1.clone(); leg4.position.set(0.8, 0.36, 0.38); group.add(leg4);
        
        // Stretchers
        const stretchGeom = new THREE.BoxGeometry(1.6, 0.04, 0.04);
        const stretch = new THREE.Mesh(stretchGeom, metalMaterial);
        stretch.position.set(0, 0.1, 0);
        stretch.castShadow = true;
        group.add(stretch);
        break;
      }
      case 'coffee-table': {
        // Brass frames
        const frameMat = new THREE.MeshStandardMaterial({ color: 0xD4AF37, roughness: 0.1, metalness: 0.9 });
        const ringGeom = new THREE.CylinderGeometry(0.55, 0.55, 0.04, 32, 1, true);
        const topRing = new THREE.Mesh(ringGeom, frameMat);
        topRing.position.y = 0.42;
        group.add(topRing);

        const bottomRing = topRing.clone();
        bottomRing.position.y = 0.02;
        group.add(bottomRing);

        // Glass top
        const glassGeom = new THREE.CylinderGeometry(0.53, 0.53, 0.015, 32);
        const glassTop = new THREE.Mesh(glassGeom, glassMaterial);
        glassTop.position.y = 0.42;
        glassTop.castShadow = true;
        group.add(glassTop);

        // Support bars
        const barGeom = new THREE.CylinderGeometry(0.015, 0.015, 0.4, 8);
        const bar1 = new THREE.Mesh(barGeom, frameMat);
        bar1.position.set(0.5, 0.22, 0);
        bar1.castShadow = true;
        group.add(bar1);

        const bar2 = bar1.clone(); bar2.position.set(-0.5, 0.22, 0); group.add(bar2);
        const bar3 = bar1.clone(); bar3.position.set(0, 0.22, 0.5); group.add(bar3);
        const bar4 = bar1.clone(); bar4.position.set(0, 0.22, -0.5); group.add(bar4);
        break;
      }
      case 'bookshelf': {
        // Wood framework
        const back = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.8, 0.04), woodMaterial);
        back.position.set(0, 0.9, -0.17);
        back.castShadow = true;
        group.add(back);

        const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.8, 0.34), woodMaterial);
        sideL.position.set(-0.58, 0.9, 0);
        sideL.castShadow = true;
        group.add(sideL);

        const sideR = sideL.clone();
        sideR.position.x = 0.58;
        group.add(sideR);

        // Shelves
        const shelfGeom = new THREE.BoxGeometry(1.12, 0.03, 0.32);
        for (let i = 1; i <= 4; i++) {
          const shelf = new THREE.Mesh(shelfGeom, woodMaterial);
          shelf.position.y = i * 0.38;
          shelf.castShadow = true;
          group.add(shelf);
          
          // Add some colored block objects as books on each shelf
          const bookCount = Math.floor(Math.random() * 8) + 4;
          for (let j = 0; j < bookCount; j++) {
            const bookH = 0.14 + Math.random() * 0.08;
            const bookW = 0.03 + Math.random() * 0.02;
            const bookD = 0.18;
            const bookMat = new THREE.MeshStandardMaterial({
              color: Math.random() > 0.5 ? 0xcc2222 : (Math.random() > 0.5 ? 0x2266cc : 0xeebb22),
              roughness: 0.7
            });
            const book = new THREE.Mesh(new THREE.BoxGeometry(bookW, bookH, bookD), bookMat);
            book.position.set(
              -0.45 + (j * 0.09) + (Math.random() * 0.02), 
              shelf.position.y + bookH/2 + 0.015,
              -0.05 + (Math.random() * 0.05)
            );
            // Slight tilt randomly
            if (Math.random() > 0.8) book.rotation.z = 0.2;
            book.castShadow = true;
            group.add(book);
          }
        }
        break;
      }
      case 'bed': {
        // Headboard
        const head = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.0, 0.1), woodMaterial);
        head.position.set(0, 0.5, -1.025);
        head.castShadow = true;
        group.add(head);

        // Bed frame sides
        const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.35, 2.05), woodMaterial);
        frameL.position.set(-0.81, 0.175, 0);
        frameL.castShadow = true;
        group.add(frameL);

        const frameR = frameL.clone();
        frameR.position.x = 0.81;
        group.add(frameR);

        const foot = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.35, 0.08), woodMaterial);
        foot.position.set(0, 0.175, 1.025);
        foot.castShadow = true;
        group.add(foot);

        // Mattress
        const mattMat = new THREE.MeshStandardMaterial({ color: 0xF5F5F5, roughness: 0.9 });
        const matt = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.3, 1.95), mattMat);
        matt.position.set(0, 0.3, 0);
        matt.castShadow = true;
        matt.receiveShadow = true;
        group.add(matt);

        // Pillows
        const pillowGeom = new THREE.BoxGeometry(0.65, 0.1, 0.4);
        const pillow1 = new THREE.Mesh(pillowGeom, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }));
        pillow1.position.set(-0.38, 0.48, -0.7);
        pillow1.rotation.x = 0.1;
        pillow1.castShadow = true;
        group.add(pillow1);

        const pillow2 = pillow1.clone();
        pillow2.position.x = 0.38;
        group.add(pillow2);
        break;
      }
      case 'floor-lamp': {
        // Base
        const marbleBase = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.18, 0.05, 16),
          new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.5 })
        );
        marbleBase.position.y = 0.025;
        marbleBase.castShadow = true;
        group.add(marbleBase);

        // Stem
        const pole = new THREE.Mesh(
          new THREE.CylinderGeometry(0.015, 0.015, 1.5, 8),
          metalMaterial
        );
        pole.position.set(0, 0.775, 0);
        pole.castShadow = true;
        group.add(pole);

        // Curve arm
        const arm = new THREE.Mesh(
          new THREE.CylinderGeometry(0.012, 0.012, 0.4, 8),
          metalMaterial
        );
        arm.position.set(0.15, 1.52, 0);
        arm.rotation.z = -Math.PI / 3;
        arm.castShadow = true;
        group.add(arm);

        // Shade
        const shadeMat = new THREE.MeshStandardMaterial({
          color: 0xFAF9F6,
          roughness: 0.9,
          emissive: new THREE.Color(colorHex),
          emissiveIntensity: 0.6
        });
        const shade = new THREE.Mesh(
          new THREE.CylinderGeometry(0.12, 0.2, 0.22, 16),
          shadeMat
        );
        shade.position.set(0.3, 1.45, 0);
        shade.castShadow = true;
        group.add(shade);

        // Simulated bulb light
        const pointLight = new THREE.PointLight(new THREE.Color(colorHex), 1.2, 5);
        pointLight.position.set(0.3, 1.3, 0);
        pointLight.castShadow = true;
        pointLight.shadow.bias = -0.002;
        group.add(pointLight);
        break;
      }
      case 'plant': {
        // Ceramic Pot
        const potMat = new THREE.MeshStandardMaterial({ color: 0xFAFAFA, roughness: 0.2, metalness: 0.1 });
        const pot = new THREE.Mesh(
          new THREE.CylinderGeometry(0.2, 0.15, 0.35, 16),
          potMat
        );
        pot.position.y = 0.175;
        pot.castShadow = true;
        pot.receiveShadow = true;
        group.add(pot);

        const soil = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.18, 0.02, 16),
          new THREE.MeshStandardMaterial({ color: 0x5C4033, roughness: 0.9 })
        );
        soil.position.y = 0.34;
        group.add(soil);

        // Stem / Trunk
        const trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.02, 0.02, 0.8, 8),
          woodMaterial
        );
        trunk.position.set(0, 0.74, 0);
        trunk.castShadow = true;
        group.add(trunk);

        // Foliage (Green cluster shapes)
        const plantMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(colorHex), roughness: 0.9 });
        const leaves = [
          { size: 0.18, pos: [0.08, 0.8, 0.08] },
          { size: 0.22, pos: [-0.08, 0.95, -0.05] },
          { size: 0.2, pos: [0.1, 1.05, -0.08] },
          { size: 0.16, pos: [-0.1, 1.15, 0.08] },
          { size: 0.14, pos: [0.05, 1.25, 0.05] }
        ];

        leaves.forEach((lf, i) => {
          const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(lf.size, 1), plantMat);
          leaf.position.set(...lf.pos);
          // Scale it slightly non-uniform to make it look like foliage
          leaf.scale.set(1.4, 0.8, 1);
          leaf.rotation.x = Math.random() * 0.4;
          leaf.rotation.y = Math.random() * Math.PI;
          leaf.castShadow = true;
          group.add(leaf);
        });
        break;
      }
      case 'rug': {
        // Flat decorated board
        const rugGeom = new THREE.BoxGeometry(2.4, 0.01, 1.7);
        const borderMat = new THREE.MeshStandardMaterial({ color: 0x0D9488, roughness: 0.9 });
        const centerMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(colorHex), roughness: 0.95 });
        
        const rugBase = new THREE.Mesh(rugGeom, centerMat);
        rugBase.position.y = 0.005;
        rugBase.receiveShadow = true;
        group.add(rugBase);

        // Small tassels along length edges
        const tasselGeom = new THREE.BoxGeometry(0.04, 0.005, 0.05);
        const tasselMat = new THREE.MeshStandardMaterial({ color: 0xE0E0E0, roughness: 0.9 });
        for (let i = -1.2; i <= 1.2; i += 0.12) {
          const tasselL = new THREE.Mesh(tasselGeom, tasselMat);
          tasselL.position.set(i, 0.0025, -0.875);
          group.add(tasselL);

          const tasselR = tasselL.clone();
          tasselR.position.z = 0.875;
          group.add(tasselR);
        }
        break;
      }
      case 'nightstand': {
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.45), woodMaterial);
        base.position.y = 0.25;
        base.castShadow = true;
        base.receiveShadow = true;
        group.add(base);
        // Small metallic handle knob
        const knob = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), metalMaterial);
        knob.position.set(0, 0.3, 0.23);
        group.add(knob);
        break;
      }
      case 'dresser': {
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.85, 0.5), woodMaterial);
        body.position.y = 0.425;
        body.castShadow = true;
        body.receiveShadow = true;
        group.add(body);
        // 4 Drawer handles
        const handleGeom = new THREE.BoxGeometry(0.12, 0.02, 0.02);
        for (let y = 0.2; y <= 0.7; y += 0.22) {
          const h1 = new THREE.Mesh(handleGeom, metalMaterial); h1.position.set(-0.25, y, 0.26); group.add(h1);
          const h2 = new THREE.Mesh(handleGeom, metalMaterial); h2.position.set(0.25, y, 0.26); group.add(h2);
        }
        break;
      }
      case 'bar-stool': {
        // High seat
        const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.05, 16), material);
        seat.position.y = 0.75;
        seat.castShadow = true;
        seat.receiveShadow = true;
        group.add(seat);
        // High legs
        const legGeom = new THREE.CylinderGeometry(0.015, 0.01, 0.75, 8);
        for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 2) {
          const leg = new THREE.Mesh(legGeom, woodMaterial);
          leg.position.set(Math.cos(angle) * 0.12, 0.375, Math.sin(angle) * 0.12);
          leg.rotation.z = Math.cos(angle) * -0.05;
          leg.rotation.x = Math.sin(angle) * 0.05;
          leg.castShadow = true;
          group.add(leg);
        }
        break;
      }
      case 'kitchen-cabinet': {
        const cab = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.7, 0.35), woodMaterial);
        cab.position.y = 1.6;
        cab.castShadow = true;
        cab.receiveShadow = true;
        group.add(cab);
        break;
      }
      case 'bathroom-vanity': {
        const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.8, 0.5), woodMaterial);
        cabinet.position.y = 0.4;
        cabinet.castShadow = true;
        cabinet.receiveShadow = true;
        group.add(cabinet);
        const porcelain = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.05, 0.52), new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.1 }));
        porcelain.position.y = 0.825;
        porcelain.castShadow = true;
        group.add(porcelain);
        const faucet = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 8), metalMaterial);
        faucet.position.set(0, 0.91, -0.15);
        group.add(faucet);
        break;
      }
      case 'toilet': {
        const bowl = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.42, 0.65), new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.1 }));
        bowl.position.set(0, 0.21, 0.1);
        bowl.castShadow = true;
        group.add(bowl);
        const tank = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.4, 0.22), new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.1 }));
        tank.position.set(0, 0.61, -0.185);
        tank.castShadow = true;
        group.add(tank);
        break;
      }
      case 'office-chair': {
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.46), material);
        seat.position.y = 0.48;
        seat.castShadow = true;
        seat.receiveShadow = true;
        group.add(seat);
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.52, 0.06), material);
        back.position.set(0, 0.76, -0.2);
        back.rotation.x = -0.05;
        back.castShadow = true;
        group.add(back);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.4, 8), metalMaterial);
        pole.position.set(0, 0.2, 0);
        group.add(pole);
        const starBase = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.02, 0.5), metalMaterial);
        starBase.position.set(0, 0.01, 0);
        group.add(starBase);
        break;
      }
      case 'pendant-light': {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 1.0, 8), metalMaterial);
        rod.position.y = 2.0;
        group.add(rod);
        const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.02, 0.15, 16), metalMaterial);
        shade.position.y = 1.45;
        shade.castShadow = true;
        group.add(shade);
        const bulbMat = new THREE.MeshBasicMaterial({ color: 0xFFF9C4 });
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), bulbMat);
        bulb.position.y = 1.38;
        group.add(bulb);
        break;
      }
      case 'mirror': {
        const frameMat = new THREE.MeshStandardMaterial({ color: 0xCFB53B, roughness: 0.3 });
        const frame = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.03, 32), frameMat);
        frame.rotation.x = Math.PI / 2;
        frame.position.set(0, 1.5, -0.25);
        group.add(frame);
        const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.031, 32), glassMaterial);
        glass.rotation.x = Math.PI / 2;
        glass.position.set(0, 1.5, -0.245);
        group.add(glass);
        break;
      }
      case 'tv-set': {
        // Media console base cabinet
        const consoleBase = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.45, 0.45), woodMaterial);
        consoleBase.position.y = 0.225;
        consoleBase.castShadow = true;
        consoleBase.receiveShadow = true;
        group.add(consoleBase);

        // TV screen stand pole
        const standPole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.2, 8), metalMaterial);
        standPole.position.set(0, 0.55, 0);
        standPole.castShadow = true;
        group.add(standPole);

        // TV stand flat base plate
        const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.02, 0.25), metalMaterial);
        standBase.position.set(0, 0.46, 0);
        standBase.castShadow = true;
        group.add(standBase);

        // TV Screen (Thin dark panel)
        const screenMat = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.1, metalness: 0.8 });
        const screen = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.8, 0.06), screenMat);
        screen.position.set(0, 1.05, 0);
        screen.castShadow = true;
        group.add(screen);

        // Soundbar
        const barMat = new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.9 });
        const soundbar = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.08), barMat);
        soundbar.position.set(0, 0.48, 0.12);
        soundbar.castShadow = true;
        group.add(soundbar);
        break;
      }
      case 'kitchen-island': {
        // Counter base cabinets
        const baseMat = new THREE.MeshStandardMaterial({ color: 0x2A3439, roughness: 0.5 });
        const islandBase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.82, 0.8), baseMat);
        islandBase.position.y = 0.41;
        islandBase.castShadow = true;
        islandBase.receiveShadow = true;
        group.add(islandBase);

        // Counter marble top
        const marbleMat = new THREE.MeshStandardMaterial({ color: 0xF5F5F5, roughness: 0.1, metalness: 0.3 });
        const counterTop = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.06, 0.9), marbleMat);
        counterTop.position.y = 0.85;
        counterTop.castShadow = true;
        counterTop.receiveShadow = true;
        group.add(counterTop);

        // Chrome Faucet
        const faucet = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.18, 8), metalMaterial);
        faucet.position.set(-0.5, 0.97, 0);
        faucet.castShadow = true;
        group.add(faucet);

        // Sink basin indentation
        const sinkMat = new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.3, metalness: 0.8 });
        const sink = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.005, 0.3), sinkMat);
        sink.position.set(-0.5, 0.881, 0);
        group.add(sink);
        break;
      }
      case 'wardrobe': {
        // Main closet box
        const closet = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.9, 0.55), woodMaterial);
        closet.position.y = 0.95;
        closet.castShadow = true;
        closet.receiveShadow = true;
        group.add(closet);

        // Door divider vertical groove
        const grooveGeom = new THREE.BoxGeometry(0.01, 1.86, 0.01);
        const grooveMat = new THREE.MeshStandardMaterial({ color: 0x3E2723, roughness: 0.9 });
        const groove = new THREE.Mesh(grooveGeom, grooveMat);
        groove.position.set(0, 0.95, 0.276);
        group.add(groove);

        // Chrome Handles
        const handleGeom = new THREE.CylinderGeometry(0.01, 0.01, 0.25, 8);
        const handleL = new THREE.Mesh(handleGeom, metalMaterial);
        handleL.position.set(-0.06, 1.0, 0.285);
        handleL.castShadow = true;
        group.add(handleL);

        const handleR = handleL.clone();
        handleR.position.x = 0.06;
        group.add(handleR);
        break;
      }
      case 'dining-chair': {
        // Seat cushion
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.42), material);
        seat.position.y = 0.45;
        seat.castShadow = true;
        seat.receiveShadow = true;
        group.add(seat);

        // Backrest
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.45, 0.05), material);
        back.position.set(0, 0.675, -0.185);
        back.castShadow = true;
        group.add(back);

        // Legs
        const legGeom = new THREE.CylinderGeometry(0.02, 0.015, 0.45, 8);
        const leg1 = new THREE.Mesh(legGeom, woodMaterial);
        leg1.position.set(-0.18, 0.225, -0.18);
        leg1.castShadow = true;
        group.add(leg1);

        const leg2 = leg1.clone(); leg2.position.set(0.18, 0.225, -0.18); group.add(leg2);
        const leg3 = leg1.clone(); leg3.position.set(-0.18, 0.225, 0.18); group.add(leg3);
        const leg4 = leg1.clone(); leg4.position.set(0.18, 0.225, 0.18); group.add(leg4);
        break;
      }
      case 'bathtub': {
        // Tub main shell
        const shellMat = new THREE.MeshStandardMaterial({ color: 0xFDFDFD, roughness: 0.1 });
        const tub = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.55, 0.85), shellMat);
        tub.position.y = 0.275;
        tub.castShadow = true;
        tub.receiveShadow = true;
        group.add(tub);

        // Water
        const innerMat = new THREE.MeshStandardMaterial({ color: 0x80D8FF, transparent: true, opacity: 0.6, roughness: 0.05 });
        const waterTop = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.01, 0.73), innerMat);
        waterTop.position.set(0, 0.51, 0);
        group.add(waterTop);

        // Faucet
        const pipeGeom = new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8);
        const faucetPole = new THREE.Mesh(pipeGeom, metalMaterial);
        faucetPole.position.set(0.72, 0.6, 0);
        faucetPole.castShadow = true;
        group.add(faucetPole);
        break;
      }
      case 'office-desk': {
        // Wood top
        const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.05, 0.7), woodMaterial);
        deskTop.position.y = 0.725;
        deskTop.castShadow = true;
        deskTop.receiveShadow = true;
        group.add(deskTop);

        // Left drawer block
        const drawerBlock = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.5, 0.6), woodMaterial);
        drawerBlock.position.set(-0.48, 0.45, 0);
        drawerBlock.castShadow = true;
        group.add(drawerBlock);

        // Right leg
        const metalLeg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.7, 0.65), metalMaterial);
        metalLeg.position.set(0.62, 0.35, 0);
        metalLeg.castShadow = true;
        group.add(metalLeg);

        // Mock laptop
        const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.015, 0.2), metalMaterial);
        laptopBase.position.set(0, 0.755, 0);
        laptopBase.castShadow = true;
        group.add(laptopBase);

        const laptopScreen = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, 0.015), metalMaterial);
        laptopScreen.position.set(0, 0.85, -0.09);
        laptopScreen.rotation.x = -0.15;
        laptopScreen.castShadow = true;
        group.add(laptopScreen);
        break;
      }
      default: {
        // Fallback cube
        const fallback = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), material);
        fallback.position.y = 0.25;
        fallback.castShadow = true;
        group.add(fallback);
        break;
      }
    }

    return group;
  };

  // Check collision between selected item and all other items
  const checkCollisions = (movingId, group) => {
    if (!objectsGroupRef.current) return false;
    
    // Create bounding box for moving item
    const movingBox = new THREE.Box3().setFromObject(group);
    
    let collision = false;
    
    objectsGroupRef.current.children.forEach(child => {
      if (child.userData.id === movingId) return; // skip self
      
      const otherBox = new THREE.Box3().setFromObject(child);
      
      // Inflate slightly to prevent tight overlaps
      const overlap = movingBox.intersectsBox(otherBox);
      if (overlap) {
        // If it intersects, is it a rug? Rugs don't block furniture (you stack on them)
        const isSelfRug = group.userData.shapeType === 'rug';
        const isOtherRug = child.userData.shapeType === 'rug';
        if (!isSelfRug && !isOtherRug) {
          collision = true;
        }
      }
    });

    return collision;
  };

  // Camera stream disabled. Virtual 3D space is the active design stage.

  // Primary 3D Scene Initialization
  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // 1. Scene — luxury visualization studio (always bright, never black)
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = createStudioBackground();
    scene.fog = new THREE.FogExp2(0xddd2c4, 0.008);

    // 2. Camera — natural eye-level showroom framing
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0.4, 3.8, 7.2);
    cameraRef.current = camera;

    // 3. Renderer — PBR + ACES tone mapping
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    configureRenderer(renderer);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.1, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.08;
    controls.minDistance = 3;
    controls.maxDistance = 18;
    controlsRef.current = controls;

    const { pmrem, env } = setupHDREnvironment(renderer, scene);
    pmremRef.current = pmrem;
    scene.userData.envMap = env;

    const floorTextures = createWoodFloorTextures();
    floorTexturesRef.current = floorTextures;
    scene.add(buildStudioRoom(floorTextures));

    scene.userData.studioLights = setupStudioLighting(scene);

    const gridHelper = createElegantGrid();
    scene.add(gridHelper);
    gridHelperRef.current = gridHelper;

    const { composer } = createPostPipeline(renderer, scene, camera, width, height);
    composerRef.current = composer;
    clockRef.current = new THREE.Clock();

    // --- Group for placed furniture objects ---
    const objectsGroup = new THREE.Group();
    scene.add(objectsGroup);
    objectsGroupRef.current = objectsGroup;

    // A clean collision projection plane helper to map drag interactions
    const dragPlaneGeo = new THREE.PlaneGeometry(50, 50);
    dragPlaneGeo.rotateX(-Math.PI/2);
    const dragPlane = new THREE.Mesh(dragPlaneGeo, new THREE.MeshBasicMaterial({ visible: false }));
    scene.add(dragPlane);
    dragPlaneRef.current = dragPlane;

    // --- Resize handler ---
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composerRef.current?.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // --- Animation Loop ---
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      controls.update();
      const elapsed = clockRef.current?.getElapsedTime() ?? 0;
      pulseSelectionVisuals(objectsGroupRef.current, elapsed);
      composerRef.current?.render();
      
      // Random stats update for dashboard telemetry
      if (Math.random() > 0.95) {
        setSystemStats(prev => ({
          ...prev,
          fps: Math.min(60, Math.max(56, Math.floor(58 + Math.random() * 3))),
          latency: Math.floor(35 + Math.random() * 15)
        }));
      }
    };
    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      composerRef.current?.dispose();
      composerRef.current = null;
      pmremRef.current?.dispose();
      pmremRef.current = null;
      sceneRef.current?.userData?.envMap?.dispose?.();
      floorTexturesRef.current?.map?.dispose();
      floorTexturesRef.current?.roughnessMap?.dispose();
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Update scene when placedObjects change
  useEffect(() => {
    if (!sceneRef.current || !objectsGroupRef.current) return;

    // Track active meshes in scene by userData.id
    const currentMeshes = {};
    objectsGroupRef.current.children.forEach(mesh => {
      currentMeshes[mesh.userData.id] = mesh;
    });

    // Add or update items
    placedObjects.forEach(obj => {
      let mesh = currentMeshes[obj.id];

      if (!mesh) {
        // Create new mesh
        mesh = new THREE.Group();
        mesh.userData = { id: obj.id, shapeType: obj.shapeType };
        
        const internalModel = createProceduralMesh(obj.shapeType, obj.color || obj.defaultColor);
        mesh.add(internalModel);
        
        objectsGroupRef.current.add(mesh);
      }

      // Update transform properties
      mesh.position.set(obj.position[0], obj.position[1], obj.position[2]);
      mesh.rotation.y = obj.rotation;
      mesh.scale.set(obj.scale[0], obj.scale[1], obj.scale[2]);

      applySelectionVisual(mesh, obj.id === selectedId, collisionDetected);

      // Remove from currentMeshes tracking to identify deleted elements
      delete currentMeshes[obj.id];
    });

    // Delete any mesh that was removed from state
    Object.keys(currentMeshes).forEach(id => {
      objectsGroupRef.current.remove(currentMeshes[id]);
    });

    // Update planes count telemetry
    setSystemStats(prev => ({
      ...prev,
      planes: arMode ? 6 : 3
    }));

  }, [placedObjects, selectedId, collisionDetected, arMode]);

  // Adjust lights when intensity/Kelvin/color props change
  useEffect(() => {
    if (!sceneRef.current) return;

    // Apply color temperature conversion
    const evaluatedColor = kelvinToRGB(lightTemp);
    
    // Mix with manually selected color if any
    if (lightColor) {
      evaluatedColor.lerp(new THREE.Color(lightColor), 0.5);
    }

    const studio = sceneRef.current.userData.studioLights;
    if (studio?.ambient) {
      studio.ambient.intensity = 0.28 + lightIntensity * 0.22;
      studio.ambient.color.copy(evaluatedColor);
    }
    if (studio?.key) {
      studio.key.intensity = 1.4 + lightIntensity * 0.9;
      studio.key.color.copy(evaluatedColor);
    }
  }, [lightIntensity, lightColor, lightTemp]);

  // Handle grid toggle
  useEffect(() => {
    if (gridHelperRef.current) {
      gridHelperRef.current.visible = showGrid;
    }
  }, [showGrid]);

  // Mouse Raycasting & Drag handlers
  const handlePointerDown = (e) => {
    if (!rendererRef.current || !cameraRef.current || !objectsGroupRef.current) return;

    // Get relative mouse position
    const rect = rendererRef.current.domElement.getBoundingClientRect();
    mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);

    // Intersect objects in our objectsGroup
    const intersects = raycasterRef.current.intersectObjects(objectsGroupRef.current.children, true);

    if (intersects.length > 0) {
      // Find top-level group inside objectsGroup
      let topObject = intersects[0].object;
      while (topObject.parent && topObject.parent !== objectsGroupRef.current) {
        topObject = topObject.parent;
      }
      
      const objId = topObject.userData.id;
      setSelectedId(objId);
      
      // Start drag movement mapping
      isDraggingObj.current = true;
      controlsRef.current.enabled = false; // lock orbit controls
    } else {
      // Clicked empty space
      setSelectedId(null);
    }
  };

  const handlePointerMove = (e) => {
    if (!isDraggingObj.current || !selectedId || !rendererRef.current || !cameraRef.current || !dragPlaneRef.current) return;

    const rect = rendererRef.current.domElement.getBoundingClientRect();
    mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
    
    // Intersect with collision ground plane
    const intersects = raycasterRef.current.intersectObject(dragPlaneRef.current);

    if (intersects.length > 0) {
      const point = intersects[0].point;
      
      // Apply snapping constraints: snap to grid (0.05m bounds)
      let snapX = Math.round(point.x * 20) / 20;
      let snapZ = Math.round(point.z * 20) / 20;
      
      // Restrict positioning boundaries inside the room (-3.8m to 3.8m coordinates)
      snapX = Math.max(-3.8, Math.min(3.8, snapX));
      snapZ = Math.max(-3.8, Math.min(3.8, snapZ));

      // Check collision
      const targetObj = objectsGroupRef.current.children.find(child => child.userData.id === selectedId);
      let collision = false;
      
      if (targetObj) {
        // Temporarily move and check
        const oldPos = targetObj.position.clone();
        targetObj.position.set(snapX, oldPos.y, snapZ);
        collision = checkCollisions(selectedId, targetObj);
        targetObj.position.copy(oldPos); // restore
      }

      setCollisionDetected(collision);

      // Update state coordinates
      setPlacedObjects(prev => prev.map(obj => {
        if (obj.id === selectedId) {
          return {
            ...obj,
            position: [snapX, obj.position[1], snapZ]
          };
        }
        return obj;
      }));
    }
  };

  const handlePointerUp = () => {
    isDraggingObj.current = false;
    if (controlsRef.current) controlsRef.current.enabled = true;
  };

  // Transform Actions
  const handleRotate = () => {
    if (!selectedId) return;
    setPlacedObjects(prev => prev.map(obj => {
      if (obj.id === selectedId) {
        // Add 45 degrees (Pi / 4 radians)
        const nextRotation = (obj.rotation + Math.PI / 4) % (Math.PI * 2);
        return {
          ...obj,
          rotation: nextRotation
        };
      }
      return obj;
    }));
  };

  const handleScale = (factor) => {
    if (!selectedId) return;
    setPlacedObjects(prev => prev.map(obj => {
      if (obj.id === selectedId) {
        const currentScale = obj.scale[0];
        const nextScale = Math.min(2.0, Math.max(0.5, currentScale + factor));
        return {
          ...obj,
          scale: [nextScale, nextScale, nextScale]
        };
      }
      return obj;
    }));
  };

  const handleDelete = () => {
    if (!selectedId) return;
    setPlacedObjects(prev => prev.filter(obj => obj.id !== selectedId));
    setSelectedId(null);
    setCollisionDetected(false);
  };

  const selectedObject = placedObjects.find(o => o.id === selectedId);

  return (
    <div
      className="design-studio-viewport"
      style={{
      position: 'relative',
      flex: 1,
      height: 'calc(100vh - 90px)',
      margin: '6px 6px 12px 6px',
      overflow: 'hidden',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid #E5DDD2',
      background: 'linear-gradient(168deg, #E8EEF0 0%, #EDE8E1 42%, #E6DDD2 100%)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.85), 0 6px 32px rgba(120, 100, 80, 0.1)'
    }}>
      
      {/* Simulated camera scanning elements overlay */}
      {arMode && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 2,
          pointerEvents: 'none',
          boxShadow: 'inset 0 0 100px color-mix(in srgb, var(--primary-color) 18%, transparent)',
          border: '2px solid var(--primary-light)'
        }}>
          {/* Tracking scanner overlay */}
          <div style={{
            position: 'absolute',
            width: '100%',
            height: '2px',
            background: 'linear-gradient(90deg, transparent 0%, var(--accent-color) 50%, transparent 100%)',
            boxShadow: '0 0 15px var(--accent-color)',
            animation: 'scanLine 3.5s infinite linear'
          }}></div>

          <div style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            backgroundColor: 'rgba(255, 255, 255, 0.92)',
            padding: '6px 12px',
            borderRadius: 'var(--radius-sm)',
            color: '#115E59',
            border: '1px solid #C5DDD8',
            boxShadow: '0 2px 8px rgba(13, 148, 136, 0.12)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.75rem',
            fontWeight: 600
          }}>
            <Video size={14} className="animate-pulse-glow" style={{ color: 'var(--accent-color)' }} />
            <span>AI SPATIAL ROOM SCANNER ACTIVE</span>
          </div>
        </div>
      )}

      {/* Actual 3D Renderer target node */}
      <div 
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          zIndex: 1,
          cursor: isDraggingObj.current ? 'grabbing' : 'grab'
        }}
      />

      {/* Floating Canvas UI Overlays */}
      <div style={{
        position: 'absolute',
        top: '16px',
        right: '16px',
        zIndex: 5,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        <button 
          onClick={() => setShowGrid(!showGrid)}
          className={`btn-icon ${showGrid ? 'active' : ''}`}
          style={{ boxShadow: 'var(--shadow-md)' }}
          title="Toggle Grid Helpers"
        >
          <Grid size={18} />
        </button>

        <button 
          onClick={() => setArMode(!arMode)}
          className={`btn-icon ${arMode ? 'active' : ''}`}
          style={{ boxShadow: 'var(--shadow-md)' }}
          title="Toggle Room Scanner Overlay"
        >
          <Video size={18} />
        </button>
      </div>

      {/* Contextual Placement Control Toolbar (Bottom slide-up) */}
      {selectedObject && (
        <div 
          className="glass-panel animate-slide-up"
          style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '90%',
            maxWidth: '520px',
            padding: '12px 18px',
            zIndex: 5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: 'var(--shadow-lg)'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'capitalize' }}>
              {selectedObject.name}
            </span>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
              Scale: {selectedObject.scale[0].toFixed(1)}x | Rot: {Math.round(selectedObject.rotation * (180/Math.PI))}°
            </span>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              className="btn btn-secondary" 
              style={{ padding: '6px 10px', fontSize: '0.75rem' }}
              onClick={handleRotate}
              title="Rotate 45°"
            >
              <RotateCw size={14} />
              Rotate
            </button>
            <button 
              className="btn btn-secondary" 
              style={{ padding: '6px 10px', fontSize: '0.75rem' }}
              onClick={() => handleScale(0.1)}
              title="Increase scale"
            >
              <Maximize2 size={14} />
              Scale +
            </button>
            <button 
              className="btn btn-secondary" 
              style={{ padding: '6px 10px', fontSize: '0.75rem' }}
              onClick={() => handleScale(-0.1)}
              title="Decrease scale"
            >
              Scale -
            </button>
            <button 
              className="btn btn-accent" 
              style={{ padding: '6px 10px', fontSize: '0.75rem', backgroundColor: 'var(--error-color)' }}
              onClick={handleDelete}
              title="Remove object"
            >
              <Trash2 size={14} />
              Delete
            </button>
          </div>
        </div>
      )}

      {/* Collision Alert box warning */}
      {collisionDetected && (
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'rgba(229, 57, 53, 0.95)',
          padding: '8px 16px',
          borderRadius: 'var(--radius-md)',
          color: 'white',
          fontWeight: 600,
          fontSize: '0.8rem',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          zIndex: 5,
          boxShadow: 'var(--shadow-md)'
        }}>
          <AlertTriangle size={16} />
          Collision Warning: Furniture objects overlapping!
        </div>
      )}
    </div>
  );
}
