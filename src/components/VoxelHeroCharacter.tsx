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
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [lineIndex, setLineIndex] = useState(0);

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
      1,
      30
    );
    camera.position.set(0, 1.85, 8.6);
    camera.lookAt(0, 0.92, 0);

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

    // Alpine sky + grass bounce + warm directional sunlight & back rim light
    const hemi = new THREE.HemisphereLight(0xaee0ff, 0x6ba624, 1.05);
    scene.add(hemi);

    const ambient = new THREE.AmbientLight(0xfff6e5, 0.28);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xfff0c2, 1.85);
    sun.position.set(-4.5, 9.5, 6.5);
    scene.add(sun);

    const rimLight = new THREE.DirectionalLight(0xfff7dc, 0.65);
    rimLight.position.set(3.5, 5.0, -6.0);
    scene.add(rimLight);

    // Meadow grass upward bounce light so sunlit grass tints shoes/jeans/chin naturally
    const meadowBounce = new THREE.DirectionalLight(0x9be042, 0.45);
    meadowBounce.position.set(0, -6, 3);
    scene.add(meadowBounce);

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
          const hash = (((x + 11) * 374761393) ^ ((y + 17) * 668265263)) >>> 0;
          ctx.fillStyle = palette[hash % palette.length];
          ctx.fillRect(x, y, 1, 1);
        }
      }
    };

    const hairColors = ["#4e341f", "#593c24", "#432c19"];
    const hairTex = makePixelTexture(8, 8, (ctx) => {
      fillNoise(ctx, 8, 8, hairColors);
    });

    const faceFrontTex = makePixelTexture(16, 16, (ctx) => {
      fillNoise(ctx, 16, 16, ["#e6be9c", "#e0b692", "#ecc5a4"]);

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
      ctx.fillStyle = "#dc8c82";
      ctx.fillRect(2, 11, 2, 1);
      ctx.fillRect(12, 11, 2, 1);

      // Small nose & parted mouth
      ctx.fillStyle = "#cf9c77";
      ctx.fillRect(7, 11, 2, 1);
      ctx.fillStyle = "#b87b69";
      ctx.fillRect(6, 13, 4, 1);
      ctx.fillStyle = "#a26758";
      ctx.fillRect(7, 14, 2, 1);
    });

    const makeHeadSideTex = (flipX: boolean) =>
      makePixelTexture(16, 16, (ctx) => {
        const px = (x: number) => (flipX ? 15 - x : x);
        fillNoise(ctx, 16, 16, ["#e6be9c", "#e0b692"]);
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
        ctx.fillStyle = "#cf9c77";
        ctx.fillRect(px(8), 8, 1, 3);
      });

    const headRightTex = makeHeadSideTex(false);
    const headLeftTex = makeHeadSideTex(true);

    const chinTex = makePixelTexture(8, 8, (ctx) => {
      fillNoise(ctx, 8, 8, ["#cfa07c", "#e0b692"]);
    });

    const sweaterPalette = ["#262c38", "#2c3342", "#202530"];
    const sweaterFrontTex = makePixelTexture(16, 16, (ctx) => {
      fillNoise(ctx, 16, 16, sweaterPalette);
      // Soft slate pocket seam & ribbed waist hem
      ctx.fillStyle = "#394254";
      ctx.fillRect(3, 10, 10, 1);
      ctx.fillRect(0, 13, 16, 2);
      // Warm cream undershirt peek at bottom & V-neck collar
      ctx.fillStyle = "#f4efe6";
      ctx.fillRect(0, 15, 16, 1);
      ctx.fillRect(5, 0, 6, 2);
      ctx.fillStyle = "#d9d3c7";
      ctx.fillRect(6, 2, 4, 1);
      ctx.fillStyle = "#262c38";
      ctx.fillRect(7, 0, 2, 1);
    });

    const sweaterPlainTex = makePixelTexture(16, 16, (ctx) => {
      fillNoise(ctx, 16, 16, sweaterPalette);
      ctx.fillStyle = "#394254";
      ctx.fillRect(0, 13, 16, 2);
      ctx.fillStyle = "#f4efe6";
      ctx.fillRect(0, 15, 16, 1);
    });

    const sleeveTex = makePixelTexture(8, 12, (ctx) => {
      fillNoise(ctx, 8, 12, sweaterPalette);
      ctx.fillStyle = "#394254";
      ctx.fillRect(0, 8, 8, 1);
      for (let y = 9; y < 12; y++) {
        for (let x = 0; x < 8; x++) {
          ctx.fillStyle = (x + y) % 2 === 0 ? "#e6be9c" : "#dab08c";
          ctx.fillRect(x, y, 1, 1);
        }
      }
    });

    const legTex = makePixelTexture(8, 12, (ctx) => {
      fillNoise(ctx, 8, 12, ["#4b6fa0", "#557db3", "#41618d"]);
      // Clean cuffed denim hem
      ctx.fillStyle = "#638cc4";
      ctx.fillRect(0, 11, 8, 1);
    });

    const character = new THREE.Group();
    character.scale.setScalar(0.94);
    character.position.set(0, 0, 0.25);
    scene.add(character);

    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x3b5c0c,
      transparent: true,
      opacity: 0.45,
    });
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.64, 12),
      shadowMat
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0.08, 0.01, -0.05);
    character.add(shadow);

    // Subtle warm sunlit meadow highlight beneath the character
    const sunPatchMat = new THREE.MeshBasicMaterial({
      color: 0xfff3b8,
      transparent: true,
      opacity: 0.18,
    });
    const sunPatch = new THREE.Mesh(
      new THREE.CircleGeometry(0.88, 16),
      sunPatchMat
    );
    sunPatch.rotation.x = -Math.PI / 2;
    sunPatch.position.set(-0.08, 0.005, 0.06);
    character.add(sunPatch);

    const bodyRoot = new THREE.Group();
    character.add(bodyRoot);

    const legMat = createTexturedMat(legTex);
    const armMat = createTexturedMat(sleeveTex);
    const hairMat = createTexturedMat(hairTex);
    const hairBlockMat = new THREE.MeshLambertMaterial({ color: 0x4f3520 });
    const hairTipMat = new THREE.MeshLambertMaterial({ color: 0x5c3e26 });

    const shoeTex = makePixelTexture(8, 6, (ctx) => {
      for (let y = 0; y < 6; y++) {
        for (let x = 0; x < 8; x++) {
          ctx.fillStyle = y < 3 ? "#f4efe6" : y === 3 ? "#dfd8ca" : "#8c7258";
          ctx.fillRect(x, y, 1, 1);
        }
      }
    });
    const shoeMat = createTexturedMat(shoeTex);

    const leftLegPivot = new THREE.Group();
    leftLegPivot.position.set(-0.16, 0.62, 0);
    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.5, 0.3), legMat);
    leftLeg.position.y = -0.25;
    const leftShoe = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.12, 0.36), shoeMat);
    leftShoe.position.set(0, -0.56, 0.03);
    leftLegPivot.add(leftLeg, leftShoe);

    const rightLegPivot = new THREE.Group();
    rightLegPivot.position.set(0.16, 0.62, 0);
    const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.5, 0.3), legMat);
    rightLeg.position.y = -0.25;
    const rightShoe = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.12, 0.36), shoeMat);
    rightShoe.position.set(0, -0.56, 0.03);
    rightLegPivot.add(rightLeg, rightShoe);
    bodyRoot.add(leftLegPivot, rightLegPivot);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.66, 0.34), [
      createTexturedMat(sweaterPlainTex),
      createTexturedMat(sweaterPlainTex),
      createTexturedMat(sweaterPlainTex),
      createTexturedMat(sweaterPlainTex),
      createTexturedMat(sweaterFrontTex),
      createTexturedMat(sweaterPlainTex),
    ]);
    torso.position.y = 0.95;
    bodyRoot.add(torso);

    const collar = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.05, 0.32),
      new THREE.MeshLambertMaterial({ color: 0xf4efe6 })
    );
    collar.position.set(0, 1.305, 0);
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
    headGroup.position.set(0, 1.33, 0);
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

    // Non-overlapping 3D voxel hair blocks outside the head cube (zero Z-fighting or moiré)
    const addHairBlock = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material = hairBlockMat
    ) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      headGroup.add(mesh);
    };

    // Top hair cap sitting cleanly on y=0.82..0.94 and stepped crown y=0.94..1.00
    addHairBlock(0.98, 0.12, 0.9, 0, 0.88, -0.01);
    addHairBlock(0.76, 0.06, 0.68, 0, 0.97, -0.02, hairTipMat);

    // Top cowlick tufts above crown (pivoted so they flutter in the breeze)
    const cowlickPivot = new THREE.Group();
    cowlickPivot.position.set(0, 1.0, 0);
    headGroup.add(cowlickPivot);

    const addTuftBlock = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material = hairBlockMat
    ) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y - 1.0, z);
      cowlickPivot.add(mesh);
    };

    addTuftBlock(0.16, 0.07, 0.16, -0.18, 1.035, 0.12, hairTipMat);
    addTuftBlock(0.18, 0.06, 0.16, 0.16, 1.03, 0.18, hairTipMat);
    addTuftBlock(0.22, 0.05, 0.16, -0.02, 1.025, -0.18);

    // Front bangs group so bangs catch subtle breeze flutter
    const bangsPivot = new THREE.Group();
    bangsPivot.position.set(0, 0.82, 0.44);
    headGroup.add(bangsPivot);

    const addBangBlock = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      mat: THREE.Material = hairBlockMat
    ) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y - 0.82, 0);
      bangsPivot.add(mesh);
    };

    // Non-overlapping front bangs flush at z=0.41..0.47, below y=0.82
    addBangBlock(0.22, 0.18, 0.06, -0.35, 0.73);
    addBangBlock(0.18, 0.14, 0.06, -0.15, 0.75, hairTipMat);
    addBangBlock(0.2, 0.11, 0.06, 0.04, 0.765);
    addBangBlock(0.32, 0.16, 0.06, 0.3, 0.74, hairTipMat);

    // Back hair behind head (z=-0.47..-0.41)
    addHairBlock(0.96, 0.52, 0.06, 0, 0.56, -0.44);
    addHairBlock(0.84, 0.14, 0.06, 0, 0.23, -0.44);

    // Side hair outside head (x=±0.46..±0.52)
    addHairBlock(0.06, 0.24, 0.82, 0.49, 0.7, 0);
    addHairBlock(0.06, 0.24, 0.82, -0.49, 0.7, 0);
    addHairBlock(0.06, 0.34, 0.28, 0.49, 0.41, -0.27);
    addHairBlock(0.06, 0.34, 0.28, -0.49, 0.41, -0.27);
    addHairBlock(0.05, 0.11, 0.1, 0.485, 0.525, 0.07);
    addHairBlock(0.05, 0.11, 0.1, -0.485, 0.525, 0.07);

    bodyRoot.add(headGroup);

    // Tiny 3D wind-blown leaves drifting across the foreground around the character
    const fgLeaves = Array.from({ length: 4 }, (_, idx) => {
      const mat = new THREE.MeshLambertMaterial({
        color: idx % 3 === 0 ? 0xf2f4df : idx % 2 === 0 ? 0x6ab834 : 0x8fd142,
      });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.035, 0.05), mat);
      scene.add(mesh);
      return {
        mesh,
        phase: idx * 1.7 + 0.4,
        speed: 1.55 + idx * 0.32,
        baseY: 0.45 + idx * 0.42,
        baseZ: -0.6 + idx * 0.55,
      };
    });

    const JUMP_DURATION = 0.46;
    const targetPos = new THREE.Vector3(character.position.x, 0, character.position.z);
    let isWalking = false;
    let resumeWalkAfterWave = false;
    let jumpTimer = 0;
    let waveTimer = 2.4;
    let idleWanderTimer = 2.8;
    let wanderDir = 1;

    // Global cursor tracking across the whole browser window
    const mouseClient = { x: displayW / 2, y: displayH / 2, active: false };
    let headScreenPos = { x: displayW / 2, y: displayH / 2 };
    let cachedRect = renderer.domElement.getBoundingClientRect();
    let cachedW = displayW;
    let cachedH = displayH;

    const refreshRect = () => {
      cachedRect = renderer.domElement.getBoundingClientRect();
      cachedW = container.clientWidth || cachedRect.width || displayW;
      cachedH = container.clientHeight || cachedRect.height || displayH;
    };

    const handleWindowPointerMove = (e: PointerEvent) => {
      mouseClient.x = e.clientX;
      mouseClient.y = e.clientY;
      mouseClient.active = true;
    };

    const handleClick = (e: MouseEvent) => {
      refreshRect();
      pointer.x = ((e.clientX - cachedRect.left) / cachedRect.width) * 2 - 1;
      pointer.y = -((e.clientY - cachedRect.top) / cachedRect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(bodyRoot.children, true);
      if (hits.length > 0) {
        setLineIndex((prev) => (prev + 1) % LINES.length);
        if (isWalking && character.position.distanceTo(targetPos) > 0.08) {
          resumeWalkAfterWave = true;
        }
        isWalking = false;
        jumpTimer = JUMP_DURATION;
        waveTimer = 2.0;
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
        resumeWalkAfterWave = false;
        jumpTimer = 0;
        waveTimer = 0;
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
      refreshRect();
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", refreshRect, { passive: true });

    const clock = new THREE.Clock();
    let rafId = 0;
    let isVisible = true;
    let destroyed = false;
    let lastRenderTime = 0;
    let lastBubbleX = -9999;
    let lastBubbleY = -9999;
    let lastBubbleSide: "left" | "right" = "right";
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const tempVec = new THREE.Vector3();

    const recoverScaleAndShadow = () => {
      bodyRoot.scale.set(
        bodyRoot.scale.x + (1 - bodyRoot.scale.x) * 0.25,
        bodyRoot.scale.y + (1 - bodyRoot.scale.y) * 0.25,
        bodyRoot.scale.z + (1 - bodyRoot.scale.z) * 0.25
      );
      shadow.scale.setScalar(shadow.scale.x + (1 - shadow.scale.x) * 0.25);
      shadowMat.opacity += (0.45 - shadowMat.opacity) * 0.25;
    };

    const animate = (now: number) => {
      if (destroyed || !isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(animate);

      const frameInterval =
        cachedW < 768 || isCoarsePointer ? 28 : 0;
      if (frameInterval > 0 && now - lastRenderTime < frameInterval) {
        return;
      }
      lastRenderTime = now;

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      // Left-to-right wind gust matching the background meadow breeze
      const rawGust =
        Math.sin(character.position.x * 0.9 - t * 1.35) * 0.55 +
        Math.sin(character.position.x * 1.8 - t * 2.5 + 1.1) * 0.45;
      const windGust = Math.max(0, rawGust * 0.5 + 0.5);
      const windFlutter = Math.sin(t * 9.5 + character.position.x * 2.2) * 0.5 + 0.5;
      const windPower = windGust * (0.65 + 0.35 * windFlutter);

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
        leftArmPivot.rotation.z *= 0.85;
        rightArmPivot.rotation.x = swing * 0.7;
        rightArmPivot.rotation.z *= 0.85;
        bodyRoot.position.y = Math.abs(Math.sin(t * 11)) * 0.08;
        recoverScaleAndShadow();
      } else {
        isWalking = false;

        // Turn gently toward viewer while resting (brisker while hopping)
        let diff = 0 - character.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        character.rotation.y += diff * (jumpTimer > 0 ? 0.16 : 0.09);

        if (jumpTimer > 0) {
          jumpTimer = Math.max(0, jumpTimer - dt);
          const p = 1 - jumpTimer / JUMP_DURATION;

          let jumpY = 0;
          let squashY = 1;
          let squashXZ = 1;

          if (p < 0.78) {
            // Smooth parabolic hop with subtle mid-air tuck
            const airP = p / 0.78;
            const arc = Math.sin(airP * Math.PI);
            jumpY = arc * 0.36;
            const stretch = arc * 0.06;
            squashY = 1 + stretch;
            squashXZ = 1 - stretch * 0.5;

            leftLegPivot.rotation.x += (arc * 0.22 - leftLegPivot.rotation.x) * 0.25;
            rightLegPivot.rotation.x += (-arc * 0.18 - rightLegPivot.rotation.x) * 0.25;
            leftArmPivot.rotation.z += (-arc * 0.32 - leftArmPivot.rotation.z) * 0.25;

            // Ease right arm up near the end of the hop so the wave starts seamlessly
            const prepWave = airP > 0.45 ? (airP - 0.45) / 0.55 : 0;
            const targetRightZ = arc * 0.35 + prepWave * 1.15;
            rightArmPivot.rotation.z += (targetRightZ - rightArmPivot.rotation.z) * 0.22;
          } else {
            // Soft landing cushion before waving
            const landP = (p - 0.78) / 0.22;
            const cushion = Math.sin(landP * Math.PI);
            jumpY = -cushion * 0.04;
            squashY = 1 - cushion * 0.09;
            squashXZ = 1 + cushion * 0.05;

            leftLegPivot.rotation.x *= 0.75;
            rightLegPivot.rotation.x *= 0.75;
            leftArmPivot.rotation.z *= 0.75;
            rightArmPivot.rotation.z += (1.7 - rightArmPivot.rotation.z) * 0.22;
          }

          leftArmPivot.rotation.x *= 0.8;
          rightArmPivot.rotation.x *= 0.8;
          bodyRoot.position.y = jumpY;
          bodyRoot.scale.set(squashXZ, squashY, squashXZ);

          const airHeight = Math.max(0, jumpY);
          shadow.scale.setScalar(1 - airHeight * 0.5);
          shadowMat.opacity = Math.max(0.22, 0.45 - airHeight * 0.45);
        } else {
          leftLegPivot.rotation.x *= 0.85;
          rightLegPivot.rotation.x *= 0.85;
          leftArmPivot.rotation.x *= 0.85;
          // Subtle left-to-right sleeve sway on resting arms
          const sleeveTargetL = -0.02 - windPower * 0.05;
          leftArmPivot.rotation.z += (sleeveTargetL - leftArmPivot.rotation.z) * 0.14;
          recoverScaleAndShadow();

          if (waveTimer > 0) {
            waveTimer = Math.max(0, waveTimer - dt);
            const targetZ = 2.68 + Math.sin(t * 16) * 0.28;
            rightArmPivot.rotation.z += (targetZ - rightArmPivot.rotation.z) * 0.38;
            rightArmPivot.rotation.x *= 0.85;
          } else if (resumeWalkAfterWave && dist > 0.08) {
            resumeWalkAfterWave = false;
            isWalking = true;
          } else {
            resumeWalkAfterWave = false;
            const sleeveTargetR = 0.02 + windPower * 0.07;
            rightArmPivot.rotation.z += (sleeveTargetR - rightArmPivot.rotation.z) * 0.12;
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
      }

      // Gentle downwind body lean & hair tuft flutter in the left-to-right breeze
      const leanAngle = jumpTimer > 0 ? 0 : windPower * 0.042;
      const bodyYawNow = character.rotation.y;
      const targetBodyZ = -leanAngle * Math.cos(bodyYawNow);
      const targetBodyX = leanAngle * Math.sin(bodyYawNow);
      bodyRoot.rotation.z += (targetBodyZ - bodyRoot.rotation.z) * 0.14;
      bodyRoot.rotation.x += (targetBodyX - bodyRoot.rotation.x) * 0.14;

      const totalHeadYaw = bodyYawNow + headGroup.rotation.y;
      const tuftLean = windPower * 0.18 + Math.sin(t * 11 + character.position.x) * 0.04 * windGust;
      cowlickPivot.rotation.z += (-tuftLean * Math.cos(totalHeadYaw) - cowlickPivot.rotation.z) * 0.24;
      cowlickPivot.rotation.x += (tuftLean * Math.sin(totalHeadYaw) - cowlickPivot.rotation.x) * 0.24;

      const bangFlutter = windPower * 0.07;
      bangsPivot.rotation.z += (-bangFlutter * Math.cos(totalHeadYaw) - bangsPivot.rotation.z) * 0.22;
      bangsPivot.rotation.x += (bangFlutter * Math.sin(totalHeadYaw) - bangsPivot.rotation.x) * 0.22;

      // Sync character lighting with drifting left-to-right meadow sun pools & grass bounce
      const sunPool =
        Math.sin(character.position.x * 0.65 - t * 0.55) * 0.5 +
        0.5 * Math.sin(character.position.x * 1.2 - t * 0.35 + 0.8);
      const dapple = THREE.MathUtils.clamp(sunPool * 0.5 + 0.5, 0, 1);
      sun.intensity = 1.48 + dapple * 0.62;
      sun.color.setRGB(1.0, 0.92 + dapple * 0.05, 0.72 + dapple * 0.12);
      rimLight.intensity = 0.45 + dapple * 0.38;
      hemi.intensity = 0.96 + dapple * 0.20;
      meadowBounce.intensity = 0.35 + dapple * 0.28;
      sunPatchMat.opacity = 0.08 + dapple * 0.16;
      sunPatch.scale.setScalar(0.90 + dapple * 0.18);

      // Animate foreground 3D leaves blowing past the character from left to right
      const spanW = Math.max(2.6, camera.right + 1.2);
      fgLeaves.forEach((leaf) => {
        const progress = ((t * leaf.speed + leaf.phase) % (spanW * 2)) - spanW;
        leaf.mesh.position.set(
          progress,
          leaf.baseY + Math.sin(t * 2.4 + leaf.phase) * 0.16 + Math.cos(t * 4.1 + progress) * 0.05,
          leaf.baseZ
        );
        leaf.mesh.rotation.set(
          t * 2.3 + leaf.phase,
          t * 1.8 + leaf.phase * 1.3,
          t * 3.1 + leaf.phase
        );
      });

      // Subtle depth scaling: slightly smaller as he walks back (-Z), slightly larger forward (+Z)
      const baseScale = 0.94;
      const depthScale = baseScale * (1 + character.position.z * 0.09);
      character.scale.setScalar(depthScale);
      const scaleRatio = depthScale / baseScale;

      // Compute head's live viewport position only when cursor is active (uses cached rect, zero layout thrash)
      if (mouseClient.active) {
        const headWorld = new THREE.Vector3(
          character.position.x,
          (1.64 + bodyRoot.position.y) * scaleRatio,
          character.position.z
        );
        headWorld.project(camera);
        headScreenPos = {
          x: cachedRect.left + ((headWorld.x + 1) / 2) * cachedRect.width,
          y: cachedRect.top + ((-headWorld.y + 1) / 2) * cachedRect.height,
        };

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

      const cw = cachedW;
      const ch = cachedH;
      const headTopWorld = new THREE.Vector3(
        character.position.x,
        (2.24 + bodyRoot.position.y) * scaleRatio,
        character.position.z
      );
      headTopWorld.project(camera);
      const sx = ((headTopWorld.x + 1) / 2) * cw;
      const sy = ((-headTopWorld.y + 1) / 2) * ch;
      const side: "left" | "right" = sx > cw * 0.68 ? "left" : "right";
      const nextX = Math.round(
        side === "right"
          ? Math.min(cw - 190, Math.max(14, sx + 14))
          : Math.max(14, sx - 170)
      );
      const nextY = Math.round(Math.max(2, Math.min(ch - 60, sy - 46)));

      const bubbleEl = bubbleRef.current;
      if (bubbleEl) {
        if (side !== lastBubbleSide) {
          lastBubbleSide = side;
          bubbleEl.dataset.side = side;
        }
        if (nextX !== lastBubbleX || nextY !== lastBubbleY) {
          lastBubbleX = nextX;
          lastBubbleY = nextY;
          bubbleEl.style.transform = `translate3d(${nextX}px, ${nextY}px, 0)`;
        }
      }
    };

    const startLoop = () => {
      if (!destroyed && !rafId && isVisible && !document.hidden) {
        clock.getDelta();
        rafId = requestAnimationFrame(animate);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          refreshRect();
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const handleVisibility = () => {
      if (!document.hidden) {
        startLoop();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    startLoop();

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", refreshRect);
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
        ref={bubbleRef}
        aria-live="polite"
        data-side="right"
        className="group/bubble pointer-events-none absolute top-0 left-0 z-20 transition-opacity duration-200 ease-[steps(2)] will-change-transform"
        style={{ transform: "translate3d(400px, 18px, 0)" }}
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
