"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const LINES = [
  "hi! i'm vedant",
  "click the grass to walk!",
  "ok that tickles",
  "python + next.js + three.js",
];

const Z_MIN = -2.1;
const Z_MAX = 2.1;

function makePixelTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  draw(ctx);
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  return tex;
}

function createTexturedMat(tex: THREE.CanvasTexture): THREE.MeshLambertMaterial {
  return new THREE.MeshLambertMaterial({ map: tex });
}

export default function VoxelHeroCharacter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lineIndex, setLineIndex] = useState(0);
  const [bubbleX, setBubbleX] = useState<number>(400);
  const [bubbleY, setBubbleY] = useState<number>(18);
  const [bubbleSide, setBubbleSide] = useState<"left" | "right">("right");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const displayW = container.clientWidth || window.innerWidth;
    const displayH = container.clientHeight || 240;

    // 1/3x resolution scaled up with image-rendering: pixelated
    const renderW = Math.max(120, Math.round(displayW / 3));
    const renderH = Math.max(60, Math.round(displayH / 3));

    // Orthographic camera keeps exact same size/proportions across entire window width (no edge stretching!)
    const orthoHalfH = 1.85;
    const orthoHalfW = orthoHalfH * (renderW / renderH);
    const camera = new THREE.OrthographicCamera(
      -orthoHalfW,
      orthoHalfW,
      orthoHalfH,
      -orthoHalfH,
      0.1,
      100
    );
    camera.position.set(0, 2.15, 8.6);
    camera.lookAt(0, 0.93, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setPixelRatio(1);
    renderer.setSize(renderW, renderH, false);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.imageRendering = "pixelated";
    renderer.domElement.style.margin = "0 auto";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.65);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xfff9e8, 0.8);
    sun.position.set(4, 10, 7);
    scene.add(sun);

    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    // Helper: exact visible horizontal half-width with full body margin
    const getMaxWalkX = () => {
      return Math.max(0.8, camera.right - 0.72);
    };

    const fillNoise = (
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
      palette: string[]
    ) => {
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          ctx.fillStyle =
            palette[(x * 7 + y * 13 + ((x ^ y) * 3)) % palette.length];
          ctx.fillRect(x, y, 1, 1);
        }
      }
    };

    const hairColors = ["#4b321d", "#5b3d24", "#3d2715", "#66452a"];
    const hairTex = makePixelTexture(16, 16, (ctx) => {
      fillNoise(ctx, 16, 16, hairColors);
    });

    const faceFrontTex = makePixelTexture(16, 16, (ctx) => {
      fillNoise(ctx, 16, 16, ["#cba07c", "#c69974", "#d0a581"]);

      for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 16; x++) {
          ctx.fillStyle = hairColors[(x * 5 + y * 11) % hairColors.length];
          ctx.fillRect(x, y, 1, 1);
        }
      }
      [0, 1, 2, 4, 5, 8, 9, 12, 13, 14, 15].forEach((x, idx) => {
        ctx.fillStyle = hairColors[idx % hairColors.length];
        ctx.fillRect(x, 5, 1, 1);
      });
      [0, 1, 5, 13, 14, 15].forEach((x, idx) => {
        ctx.fillStyle = hairColors[(idx + 1) % hairColors.length];
        ctx.fillRect(x, 6, 1, 1);
      });

      // Eyebrow pixel accents
      ctx.fillStyle = "#3d2715";
      ctx.fillRect(4, 7, 2, 1);
      ctx.fillRect(10, 7, 2, 1);

      // Big 2x3 dark eyes with white top-left pixel glint
      ctx.fillStyle = "#221610";
      ctx.fillRect(4, 8, 2, 3);
      ctx.fillRect(10, 8, 2, 3);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(4, 8, 1, 1);
      ctx.fillRect(10, 8, 1, 1);

      // Rosy pixel cheeks
      ctx.fillStyle = "#c97972";
      ctx.fillRect(2, 11, 2, 1);
      ctx.fillRect(12, 11, 2, 1);

      // Small nose & parted mouth
      ctx.fillStyle = "#b88561";
      ctx.fillRect(7, 11, 2, 1);
      ctx.fillStyle = "#a86b5b";
      ctx.fillRect(6, 13, 4, 1);
      ctx.fillStyle = "#93584b";
      ctx.fillRect(7, 14, 2, 1);
    });

    const makeHeadSideTex = (flipX: boolean) =>
      makePixelTexture(16, 16, (ctx) => {
        const px = (x: number) => (flipX ? 15 - x : x);
        fillNoise(ctx, 16, 16, ["#cba07c", "#c69974"]);
        // Top hair band
        for (let y = 0; y < 6; y++) {
          for (let x = 0; x < 16; x++) {
            ctx.fillStyle = hairColors[(x * 3 + y * 9) % hairColors.length];
            ctx.fillRect(px(x), y, 1, 1);
          }
        }
        // Back hair stepping down to nape (x=10..15 is back before flip)
        for (let y = 6; y < 13; y++) {
          const startX = y < 10 ? 10 : y < 12 ? 11 : 13;
          for (let x = startX; x < 16; x++) {
            ctx.fillStyle = hairColors[(x + y) % hairColors.length];
            ctx.fillRect(px(x), y, 1, 1);
          }
        }
        // Small sideburn / temple hair accent in front of ear
        ctx.fillStyle = "#3d2715";
        ctx.fillRect(px(5), 6, 2, 2);
        // Vertical ear detail
        ctx.fillStyle = "#b88561";
        ctx.fillRect(px(8), 8, 1, 3);
      });

    const headRightTex = makeHeadSideTex(false);
    const headLeftTex = makeHeadSideTex(true);

    const chinTex = makePixelTexture(8, 8, (ctx) => {
      fillNoise(ctx, 8, 8, ["#b88561", "#c69974"]);
    });

    const sweaterFrontTex = makePixelTexture(16, 16, (ctx) => {
      fillNoise(ctx, 16, 16, ["#16181e", "#1b1e25", "#121419"]);
      ctx.fillStyle = "#252932";
      ctx.fillRect(3, 10, 10, 1);
      ctx.fillStyle = "#ebe9e4";
      ctx.fillRect(5, 0, 6, 2);
      ctx.fillStyle = "#d0d4da";
      ctx.fillRect(6, 2, 4, 1);
      ctx.fillStyle = "#16181e";
      ctx.fillRect(7, 0, 2, 1);
    });

    const sweaterPlainTex = makePixelTexture(16, 16, (ctx) => {
      fillNoise(ctx, 16, 16, ["#16181e", "#1b1e25", "#121419"]);
    });

    const sleeveTex = makePixelTexture(8, 12, (ctx) => {
      fillNoise(ctx, 8, 12, ["#16181e", "#1b1e25", "#121419"]);
      for (let y = 9; y < 12; y++) {
        for (let x = 0; x < 8; x++) {
          ctx.fillStyle = (x + y) % 2 === 0 ? "#cba07c" : "#c1946f";
          ctx.fillRect(x, y, 1, 1);
        }
      }
    });

    const legTex = makePixelTexture(8, 12, (ctx) => {
      fillNoise(ctx, 8, 12, ["#1c2436", "#222c40", "#181f2e"]);
      for (let y = 10; y < 12; y++) {
        for (let x = 0; x < 8; x++) {
          ctx.fillStyle = y === 10 ? "#c3c7cf" : "#969ca8";
          ctx.fillRect(x, y, 1, 1);
        }
      }
    });

    const character = new THREE.Group();
    character.scale.setScalar(0.94);
    character.position.set(0, 0, 0.25);
    scene.add(character);

    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.64, 12),
      new THREE.MeshBasicMaterial({
        color: 0x3b5c0c,
        transparent: true,
        opacity: 0.45,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.01;
    character.add(shadow);

    const bodyRoot = new THREE.Group();
    character.add(bodyRoot);

    const legMat = createTexturedMat(legTex);
    const armMat = createTexturedMat(sleeveTex);
    const hairMat = createTexturedMat(hairTex);

    const shoeTex = makePixelTexture(8, 6, (ctx) => {
      for (let y = 0; y < 6; y++) {
        for (let x = 0; x < 8; x++) {
          ctx.fillStyle = y < 3 ? "#d4d7de" : "#888f9c";
          ctx.fillRect(x, y, 1, 1);
        }
      }
    });
    const shoeMat = createTexturedMat(shoeTex);

    const leftLegPivot = new THREE.Group();
    leftLegPivot.position.set(-0.16, 0.62, 0);
    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.62, 0.3), legMat);
    leftLeg.position.y = -0.31;
    const leftShoe = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.11, 0.36), shoeMat);
    leftShoe.position.set(0, -0.565, 0.03);
    leftLegPivot.add(leftLeg, leftShoe);

    const rightLegPivot = new THREE.Group();
    rightLegPivot.position.set(0.16, 0.62, 0);
    const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.62, 0.3), legMat);
    rightLeg.position.y = -0.31;
    const rightShoe = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.11, 0.36), shoeMat);
    rightShoe.position.set(0, -0.565, 0.03);
    rightLegPivot.add(rightLeg, rightShoe);
    bodyRoot.add(leftLegPivot, rightLegPivot);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.68, 0.34), [
      createTexturedMat(sweaterPlainTex),
      createTexturedMat(sweaterPlainTex),
      createTexturedMat(sweaterPlainTex),
      createTexturedMat(sweaterPlainTex),
      createTexturedMat(sweaterFrontTex),
      createTexturedMat(sweaterPlainTex),
    ]);
    torso.position.y = 0.96;
    bodyRoot.add(torso);

    const collar = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.06, 0.35),
      new THREE.MeshLambertMaterial({ color: 0xe3e1dc })
    );
    collar.position.set(0, 1.31, 0);
    bodyRoot.add(collar);

    const leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(-0.44, 1.24, 0);
    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.62, 0.24), armMat);
    leftArm.position.y = -0.26;
    leftArmPivot.add(leftArm);

    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(0.44, 1.24, 0);
    const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.62, 0.24), armMat);
    rightArm.position.y = -0.26;
    rightArmPivot.add(rightArm);
    bodyRoot.add(leftArmPivot, rightArmPivot);

    const headGroup = new THREE.Group();
    headGroup.rotation.order = "YXZ";
    headGroup.position.set(0, 1.3, 0);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.82, 0.82), [
      createTexturedMat(headRightTex),
      createTexturedMat(headLeftTex),
      hairMat,
      createTexturedMat(chinTex),
      createTexturedMat(faceFrontTex),
      hairMat,
    ]);
    head.position.y = 0.41;
    headGroup.add(head);

    // 3D voxel hair blocks extending outside the square head (cap, tufts, bangs, back & sides)
    const addHairBlock = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number
    ) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), hairMat);
      mesh.position.set(x, y, z);
      headGroup.add(mesh);
    };

    // Overhanging top hair cap & stepped crown
    addHairBlock(0.98, 0.19, 0.9, 0, 0.79, -0.01);
    addHairBlock(0.84, 0.08, 0.76, 0, 0.91, -0.01);

    // Top tufts / cowlick sticking above the crown
    addHairBlock(0.15, 0.11, 0.15, -0.18, 0.97, 0.14);
    addHairBlock(0.19, 0.08, 0.17, 0.17, 0.95, 0.22);
    addHairBlock(0.24, 0.07, 0.17, -0.04, 0.94, -0.22);
    addHairBlock(0.14, 0.07, 0.18, -0.32, 0.92, -0.04);
    addHairBlock(0.14, 0.07, 0.18, 0.3, 0.92, 0.06);

    // Protruding front bangs
    addHairBlock(0.28, 0.17, 0.09, -0.32, 0.65, 0.43);
    addHairBlock(0.14, 0.15, 0.09, -0.09, 0.62, 0.44);
    addHairBlock(0.18, 0.12, 0.09, 0.11, 0.67, 0.44);
    addHairBlock(0.24, 0.17, 0.09, 0.35, 0.65, 0.43);
    addHairBlock(0.22, 0.1, 0.08, 0.2, 0.74, 0.45);
    addHairBlock(0.2, 0.1, 0.08, -0.22, 0.75, 0.45);

    // Back & side hair volume
    addHairBlock(0.98, 0.44, 0.1, 0, 0.54, -0.44);
    addHairBlock(0.9, 0.24, 0.09, 0, 0.24, -0.43);
    addHairBlock(0.07, 0.22, 0.86, 0.48, 0.65, -0.02);
    addHairBlock(0.07, 0.22, 0.86, -0.48, 0.65, -0.02);
    addHairBlock(0.07, 0.34, 0.32, 0.48, 0.39, -0.28);
    addHairBlock(0.07, 0.34, 0.32, -0.48, 0.39, -0.28);
    addHairBlock(0.05, 0.1, 0.11, 0.47, 0.48, 0.1);
    addHairBlock(0.05, 0.1, 0.11, -0.47, 0.48, 0.1);

    bodyRoot.add(headGroup);

    const targetPos = new THREE.Vector3(character.position.x, 0, character.position.z);
    let isWalking = false;
    let waveTimer = 2.4;
    let idleWanderTimer = 2.8;
    let wanderDir = 1;

    // Global cursor tracking across the whole browser window
    const mouseClient = { x: displayW / 2, y: displayH / 2, active: false };
    let headScreenPos = { x: displayW / 2, y: displayH / 2 };

    const handleWindowPointerMove = (e: PointerEvent) => {
      mouseClient.x = e.clientX;
      mouseClient.y = e.clientY;
      mouseClient.active = true;
    };

    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(bodyRoot.children, true);
      if (hits.length > 0) {
        setLineIndex((prev) => (prev + 1) % LINES.length);
        waveTimer = 2.2;
        idleWanderTimer = 3.2;
        return;
      }

      const hitPoint = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(groundPlane, hitPoint)) {
        const zClamped = THREE.MathUtils.clamp(hitPoint.z, Z_MIN, Z_MAX);
        const maxX = getMaxWalkX();
        hitPoint.x = THREE.MathUtils.clamp(hitPoint.x, -maxX, maxX);
        hitPoint.z = zClamped;
        targetPos.copy(hitPoint);
        isWalking = true;
        idleWanderTimer = 4.5;
      }
    };

    window.addEventListener("pointermove", handleWindowPointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handleWindowPointerMove, {
      passive: true,
    });
    renderer.domElement.addEventListener("click", handleClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 240;
      const rw = Math.max(120, Math.round(w / 3));
      const rh = Math.max(60, Math.round(h / 3));
      const nextHalfW = orthoHalfH * (rw / rh);
      camera.left = -nextHalfW;
      camera.right = nextHalfW;
      camera.top = orthoHalfH;
      camera.bottom = -orthoHalfH;
      camera.updateProjectionMatrix();
      renderer.setSize(rw, rh, false);

      const maxX = getMaxWalkX();
      character.position.x = THREE.MathUtils.clamp(character.position.x, -maxX, maxX);
      targetPos.x = THREE.MathUtils.clamp(targetPos.x, -maxX, maxX);
    };
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    const tempVec = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      const dist = character.position.distanceTo(targetPos);
      if (isWalking && dist > 0.08) {
        const dir = tempVec.copy(targetPos).sub(character.position).normalize();
        character.position.addScaledVector(dir, Math.min(2.3 * dt, dist));

        const targetAngle = Math.atan2(dir.x, dir.z);
        let diff = targetAngle - character.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        character.rotation.y += diff * 0.18;

        const swing = Math.sin(t * 11) * 0.65;
        leftLegPivot.rotation.x = swing;
        rightLegPivot.rotation.x = -swing;
        leftArmPivot.rotation.x = -swing * 0.7;
        rightArmPivot.rotation.x = swing * 0.7;
        rightArmPivot.rotation.z *= 0.85;
        bodyRoot.position.y = Math.abs(Math.sin(t * 11)) * 0.08;
      } else {
        isWalking = false;

        // Turn gently toward viewer while resting
        let diff = 0 - character.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        character.rotation.y += diff * 0.09;

        leftLegPivot.rotation.x *= 0.85;
        rightLegPivot.rotation.x *= 0.85;
        leftArmPivot.rotation.x *= 0.85;

        if (waveTimer > 0) {
          waveTimer = Math.max(0, waveTimer - dt);
          const targetZ = 2.68 + Math.sin(t * 9) * 0.22;
          rightArmPivot.rotation.z += (targetZ - rightArmPivot.rotation.z) * 0.22;
          rightArmPivot.rotation.x *= 0.85;
        } else {
          rightArmPivot.rotation.z *= 0.88;
          rightArmPivot.rotation.x *= 0.85;

          // Autonomous end-to-end window width stroll when idle
          idleWanderTimer -= dt;
          if (idleWanderTimer <= 0) {
            const zNext = Z_MIN + Math.random() * (Z_MAX - Z_MIN);
            const maxX = getMaxWalkX();
            // Alternate left & right ends across full window width without clipping
            const nextX =
              wanderDir * (maxX * (0.72 + Math.random() * 0.24));
            wanderDir *= -1;
            targetPos.set(nextX, 0, zNext);
            isWalking = true;
            idleWanderTimer = 2.2 + Math.random() * 2.0;
          }
        }

        bodyRoot.position.y = Math.sin(t * 2.4) * 0.025;
      }

      // Subtle depth scaling: slightly smaller as he walks back (-Z), slightly larger forward (+Z)
      const baseScale = 0.94;
      const depthScale = baseScale * (1 + character.position.z * 0.09);
      character.scale.setScalar(depthScale);
      const scaleRatio = depthScale / baseScale;

      // Compute head's live viewport position so his head follows the cursor from anywhere on screen
      const rect = renderer.domElement.getBoundingClientRect();
      const headWorld = new THREE.Vector3(
        character.position.x,
        (1.64 + bodyRoot.position.y) * scaleRatio,
        character.position.z
      );
      headWorld.project(camera);
      headScreenPos = {
        x: rect.left + ((headWorld.x + 1) / 2) * rect.width,
        y: rect.top + ((-headWorld.y + 1) / 2) * rect.height,
      };

      if (mouseClient.active) {
        let bodyYaw = character.rotation.y;
        while (bodyYaw > Math.PI) bodyYaw -= Math.PI * 2;
        while (bodyYaw < -Math.PI) bodyYaw += Math.PI * 2;

        if (Math.abs(bodyYaw) > 1.75) {
          // Walking away into -Z: keep head aligned naturally rather than twisting 180 deg
          headGroup.rotation.y += (0 - headGroup.rotation.y) * 0.14;
          headGroup.rotation.x += (0 - headGroup.rotation.x) * 0.14;
        } else {
          const dx = (mouseClient.x - headScreenPos.x) / Math.max(220, window.innerWidth * 0.38);
          const dy = (mouseClient.y - headScreenPos.y) / Math.max(160, window.innerHeight * 0.38);
          const desiredWorldYaw = THREE.MathUtils.clamp(dx * 0.85, -0.85, 0.85);
          let localYaw = desiredWorldYaw - bodyYaw;
          while (localYaw > Math.PI) localYaw -= Math.PI * 2;
          while (localYaw < -Math.PI) localYaw += Math.PI * 2;
          const desiredLocalYaw = THREE.MathUtils.clamp(localYaw, -1.25, 1.25);
          const desiredPitch = THREE.MathUtils.clamp(dy * 0.45, -0.4, 0.35);

          headGroup.rotation.y += (desiredLocalYaw - headGroup.rotation.y) * 0.18;
          headGroup.rotation.x += (desiredPitch - headGroup.rotation.x) * 0.18;
        }
      }

      renderer.render(scene, camera);

      const cw = container.clientWidth || displayW;
      const ch = container.clientHeight || displayH;
      const headTopWorld = new THREE.Vector3(
        character.position.x,
        (2.14 + bodyRoot.position.y) * scaleRatio,
        character.position.z
      );
      headTopWorld.project(camera);
      const sx = ((headTopWorld.x + 1) / 2) * cw;
      const sy = ((-headTopWorld.y + 1) / 2) * ch;
      const side = sx > cw * 0.68 ? "left" : "right";
      setBubbleSide(side);
      setBubbleX(
        side === "right"
          ? Math.min(cw - 190, Math.max(14, sx + 14))
          : Math.max(14, sx - 170)
      );
      setBubbleY(Math.max(2, Math.min(ch - 60, sy - 46)));
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handleWindowPointerMove);
      window.removeEventListener("pointerdown", handleWindowPointerMove);
      renderer.domElement.removeEventListener("click", handleClick);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full">
      <div
        ref={containerRef}
        role="button"
        tabIndex={0}
        aria-label="vedant on the meadow. click him to say hi, click the grass to make him walk there"
        className="w-full cursor-pointer select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
        style={{ height: "240px" }}
      />

      {/* Pixel speech bubble with 2-step pixel tail */}
      <div
        aria-live="polite"
        data-side={bubbleSide}
        className="group/bubble pointer-events-none absolute top-0 left-0 z-20 transition-opacity duration-200 ease-[steps(2)]"
        style={{ transform: `translate(${bubbleX}px, ${bubbleY}px)` }}
      >
        <div
          className="px-frame px-corners"
          style={{ "--bw": "3px" } as React.CSSProperties}
        >
          <div className="px-corners bg-paper px-3 py-2 font-pixel text-[19px] leading-none whitespace-nowrap text-ink md:text-[22px]">
            {LINES[lineIndex]}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="-mt-px flex flex-col items-start group-data-[side=left]/bubble:items-end"
        >
          <span className="ml-3 block h-[3px] w-[12px] bg-ink group-data-[side=left]/bubble:mr-3 group-data-[side=left]/bubble:ml-0" />
          <span className="ml-3 block h-[3px] w-[3px] bg-ink group-data-[side=left]/bubble:mr-3 group-data-[side=left]/bubble:ml-0" />
        </div>
      </div>
    </div>
  );
}
