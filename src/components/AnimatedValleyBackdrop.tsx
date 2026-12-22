"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedValleyBackdropProps {
  src: string;
  variant: "day" | "sunset";
  className?: string;
  "data-bg"?: string;
}

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform sampler2D u_tex;
uniform vec2 u_res;
uniform float u_time;
uniform float u_dotSize;
uniform float u_imgAspect;
uniform float u_isSunset;

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float bayer4(vec2 cell) {
  vec2 c = mod(floor(cell), 4.0);
  int x = int(c.x);
  int y = int(c.y);
  int idx = 0;
  if (y == 0) {
    idx = (x == 0) ? 0 : (x == 1) ? 8 : (x == 2) ? 2 : 10;
  } else if (y == 1) {
    idx = (x == 0) ? 12 : (x == 1) ? 4 : (x == 2) ? 14 : 6;
  } else if (y == 2) {
    idx = (x == 0) ? 3 : (x == 1) ? 11 : (x == 2) ? 1 : 9;
  } else {
    idx = (x == 0) ? 15 : (x == 1) ? 7 : (x == 2) ? 13 : 5;
  }
  return (float(idx) + 0.5) / 16.0;
}

// Replicate CSS object-cover object-[50%_100%] mapping
vec2 toImageUV(vec2 cellCenterPx) {
  vec2 screenUV = vec2(cellCenterPx.x / u_res.x, 1.0 - (cellCenterPx.y / u_res.y));
  float canvasAspect = u_res.x / u_res.y;
  vec2 uv = screenUV;
  if (canvasAspect > u_imgAspect) {
    float scale = u_imgAspect / canvasAspect;
    uv.y = 1.0 - (1.0 - screenUV.y) * scale;
  } else {
    float scale = canvasAspect / u_imgAspect;
    uv.x = 0.5 + (screenUV.x - 0.5) * scale;
  }
  return clamp(uv, 0.001, 0.999);
}

float boxMask(vec2 uv, vec2 mn, vec2 mx, float feather) {
  vec2 lo = smoothstep(mn - feather, mn + feather, uv);
  vec2 hi = 1.0 - smoothstep(mx - feather, mx + feather, uv);
  return lo.x * lo.y * hi.x * hi.y;
}

vec3 sampleDayScene(vec2 uv, float t) {
  // 1. Curved, organic left-to-right wind gusts + blade-tuft sway across the meadow (no straight lines)
  float meadowMask = smoothstep(0.67, 0.84, uv.y);
  float warpY = uv.y * 5.2 + vnoise(vec2(uv.x * 2.4 - t * 0.45, uv.y * 3.0)) * 1.45;
  float gustMain = vnoise(vec2(uv.x * 3.4 - t * 0.92, warpY));
  float gustSub = vnoise(vec2(uv.x * 8.4 - t * 1.55, uv.y * 10.0 + gustMain * 1.6));
  float gustWave = smoothstep(0.28, 0.78, gustMain * 0.68 + gustSub * 0.32);

  float tuftFlutter = vnoise(vec2(uv.x * 34.0 - t * 2.8, uv.y * 26.0 + gustMain * 1.2));
  float tipFactor = smoothstep(0.68, 0.98, uv.y);
  float fgBlades = smoothstep(0.82, 0.98, uv.y);
  float bladeDetail = sin(t * 4.4 + floor(uv.x * 135.0) * 1.7 + vnoise(uv * 22.0) * 4.0);

  float rawBend =
    (gustWave * 0.85 + tuftFlutter * 0.32) * (0.0024 + 0.0046 * tipFactor) +
    bladeDetail * 0.0019 * fgBlades;

  vec3 baseRaw = texture2D(u_tex, clamp(uv, 0.001, 0.999)).rgb;
  // Keep grey boulders grounded while grass and white wildflowers sway
  float isGrassOrFlower = clamp(
    smoothstep(0.92, 1.14, baseRaw.g / max(baseRaw.b, 0.01)) +
    fgBlades * smoothstep(0.75, 0.92, luma(baseRaw)),
    0.0,
    1.0
  );
  float grassBend = rawBend * meadowMask * isGrassOrFlower;
  vec2 grassUV = clamp(uv + vec2(grassBend, abs(grassBend) * 0.32), 0.001, 0.999);
  vec3 base = meadowMask > 0.01 ? mix(baseRaw, texture2D(u_tex, grassUV).rgb, meadowMask * isGrassOrFlower) : baseRaw;

  // Curved sunlit wind-ripple sheen across bent grass patches
  if (meadowMask > 0.01) {
    float rippleSheen = gustWave * (0.55 + 0.45 * tuftFlutter) * isGrassOrFlower;
    base += vec3(0.055, 0.075, 0.020) * rippleSheen * meadowMask;
  }

  // 2. Pine trees swaying in the left-to-right breeze
  float sidePineZone = clamp(
    boxMask(uv, vec2(0.0, 0.17), vec2(0.205, 0.725), 0.025) +
    boxMask(uv, vec2(0.795, 0.17), vec2(1.0, 0.725), 0.025),
    0.0,
    1.0
  );
  float midPineZone = boxMask(uv, vec2(0.205, 0.51), vec2(0.795, 0.68), 0.025);
  float pineZone = clamp(sidePineZone + midPineZone * 0.55, 0.0, 1.0);

  if (pineZone > 0.01) {
    float isFoliage =
      smoothstep(1.01, 1.12, base.g / max(base.b, 0.001)) *
      smoothstep(0.84, 0.98, base.g / max(base.r, 0.001)) *
      (1.0 - smoothstep(0.46, 0.60, luma(base)));
    if (isFoliage > 0.02) {
      float crownWeight = clamp((0.72 - uv.y) / 0.50, 0.18, 1.0);
      float treeSway =
        (vnoise(vec2(uv.x * 5.0 - t * 1.1, uv.y * 4.0)) - 0.35) * 1.1 +
        sin(t * 3.5 + uv.x * 38.0 + vnoise(uv * 28.0) * 3.5) * 0.35;
      float disp = treeSway * 0.0038 * crownWeight * pineZone;
      vec2 pineUV = clamp(uv + vec2(disp, abs(disp) * 0.2), 0.001, 0.999);
      vec3 pineCol = texture2D(u_tex, pineUV).rgb;
      float targetFoliage = 1.0 - smoothstep(0.48, 0.66, luma(pineCol));
      base = mix(base, pineCol, 0.85 * isFoliage * targetFoliage * pineZone);
      float tipSun = smoothstep(0.35, 0.95, gustWave) * isFoliage * pineZone;
      base += vec3(0.025, 0.035, 0.012) * tipSun;
    }
  }

  // 3. Real pixel-art clouds from valley-day drifting smoothly across the sky (tree-free sampling span)
  float dayCloudBand = smoothstep(0.08, 0.12, uv.y) * (1.0 - smoothstep(0.24, 0.275, uv.y));
  float isDaySky = smoothstep(0.56, 0.68, luma(base)) * smoothstep(0.76, 0.88, base.b);
  if (dayCloudBand > 0.01 && isDaySky > 0.01) {
    vec3 clearSky = (
      texture2D(u_tex, vec2(0.49, uv.y)).rgb +
      texture2D(u_tex, vec2(0.50, uv.y)).rgb +
      texture2D(u_tex, vec2(0.51, uv.y)).rgb
    ) / 3.0;

    float staticCloudMask =
      smoothstep(0.58, 0.72, base.r) *
      smoothstep(0.80, 0.90, base.b) *
      smoothstep(0.62, 0.74, luma(base));
    vec3 skyClean = mix(base, clearSky, staticCloudMask * dayCloudBand * isDaySky);

    // Sample only from [0.078, 0.922] where zero pine trees overlap the sky, using seamless mirror wrap
    float span = 0.844;
    float phase = (uv.x - t * 0.0065 - 0.078) / span;
    float driftX = 0.078 + span * (1.0 - abs(fract(phase * 0.5) * 2.0 - 1.0));
    vec3 cloudSample = texture2D(u_tex, vec2(driftX, uv.y)).rgb;
    float driftedCloudMask =
      smoothstep(0.58, 0.72, cloudSample.r) *
      smoothstep(0.80, 0.90, cloudSample.b) *
      smoothstep(0.62, 0.74, luma(cloudSample));

    base = mix(skyClean, cloudSample, driftedCloudMask * dayCloudBand * isDaySky);
  }

  // 4. Left and right cliff waterfalls (dual-phase downward flow + mist)
  float wfLeft = boxMask(uv, vec2(0.104, 0.362), vec2(0.186, 0.688), 0.012);
  float wfRight = boxMask(uv, vec2(0.814, 0.362), vec2(0.896, 0.688), 0.012);
  float wfZone = clamp(wfLeft + wfRight, 0.0, 1.0);
  if (wfZone > 0.01) {
    float waterMask = smoothstep(0.50, 0.68, luma(base)) * smoothstep(0.86, 1.02, base.b / max(base.r, 0.001));
    if (waterMask > 0.02) {
      float p1 = fract(t * 0.62);
      float p2 = fract(t * 0.62 + 0.5);
      float w1 = 1.0 - abs(p1 * 2.0 - 1.0);
      float w2 = 1.0 - abs(p2 * 2.0 - 1.0);

      vec2 uvFlow1 = clamp(uv - vec2(0.0, p1 * 0.052), 0.001, 0.999);
      vec2 uvFlow2 = clamp(uv - vec2(0.0, p2 * 0.052), 0.001, 0.999);
      vec3 fCol = texture2D(u_tex, uvFlow1).rgb * w1 + texture2D(u_tex, uvFlow2).rgb * w2;

      float streak = sin(uv.x * 290.0 + sin(uv.y * 50.0 - t * 9.0)) * 0.5 + 0.5;
      float drop = sin(uv.y * 150.0 - t * 15.0 + uv.x * 75.0) * 0.5 + 0.5;
      float foam = smoothstep(0.62, 0.98, streak * 0.55 + drop * 0.45);

      float dLedge = (uv.y - 0.535) / 0.026;
      float dPool = (uv.y - 0.668) / 0.028;
      float ledgeMist = exp(-(dLedge * dLedge)) * (0.55 + 0.45 * sin(t * 5.2 + uv.x * 90.0));
      float poolMist = exp(-(dPool * dPool)) * (0.55 + 0.45 * sin(t * 4.4 - uv.x * 80.0));

      vec3 animatedWf = mix(base, fCol, 0.72);
      animatedWf += vec3(0.14, 0.18, 0.20) * foam * waterMask;
      animatedWf += vec3(0.18, 0.20, 0.22) * (ledgeMist + poolMist);
      base = mix(base, clamp(animatedWf, 0.0, 1.0), wfZone * waterMask);
    }
  }

  // 5. Center winding valley river ripple + sun glints
  float riverZone = boxMask(uv, vec2(0.415, 0.665), vec2(0.555, 0.752), 0.015);
  if (riverZone > 0.01) {
    float isRiver = smoothstep(1.08, 1.24, base.b / max(base.r, 0.001)) * smoothstep(0.92, 1.05, base.b / max(base.g, 0.001));
    if (isRiver > 0.02) {
      float ripple = sin(uv.y * 210.0 - t * 3.6 + uv.x * 35.0) * 0.0022;
      vec3 rCol = texture2D(u_tex, clamp(uv + vec2(ripple, 0.0), 0.001, 0.999)).rgb;
      float glint = smoothstep(0.84, 0.99, sin(uv.x * 160.0 + t * 2.8) * sin(uv.y * 240.0 - t * 4.1));
      rCol += vec3(0.24, 0.28, 0.30) * glint;
      base = mix(base, clamp(rCol, 0.0, 1.0), riverZone * isRiver);
    }
  }

  // 6. Soft organic sunlight warmth + drifting cloud-dapple over the meadow (no linear stripes)
  float valleySun = exp(-length((uv - vec2(0.50, 0.24)) * vec2(1.0, 1.5)) * 2.0) * (0.85 + 0.15 * sin(t * 0.5));
  base += vec3(0.036, 0.034, 0.016) * valleySun;

  if (meadowMask > 0.01) {
    float dapple = smoothstep(0.32, 0.78, vnoise(vec2(uv.x * 2.2 - t * 0.32, uv.y * 2.8 + sin(uv.x * 2.0) * 0.5)));
    base += vec3(0.048, 0.048, 0.018) * dapple * meadowMask;
  }

  // Subtle sunlit wildflower & grass tip shimmer
  if (uv.y > 0.78) {
    float shimmer = smoothstep(0.76, 0.96, vnoise(vec2(uv.x * 26.0 - t * 1.4, uv.y * 22.0 + t * 0.4)));
    base += vec3(0.05, 0.06, 0.025) * shimmer * meadowMask;
  }

  // 7. Small leaves & wildflower petals tumbling in the curved left-to-right wind
  if (uv.y > 0.28 && uv.y < 0.98) {
    for (int i = 0; i < 14; i++) {
      float fi = float(i);
      float speed = 0.052 + mod(fi * 0.017, 0.042);
      float lx = fract(0.06 + fi * 0.071 + t * speed);
      float swirl = sin(t * 2.0 + lx * 8.0 + fi * 1.9) * 0.036 + cos(t * 3.1 - lx * 5.0 + fi) * 0.012;
      float ly = 0.34 + 0.58 * fract(0.13 + fi * 0.317) + swirl;
      vec2 dp = (uv - vec2(lx, ly)) * vec2(u_imgAspect, 1.0);
      float ang = t * (2.2 + mod(fi, 3.0) * 0.85) + fi * 1.4;
      float ca = cos(ang);
      float sa = sin(ang);
      vec2 rp = vec2(dp.x * ca - dp.y * sa, dp.x * sa + dp.y * ca);
      if (abs(rp.x) < 0.0046 && abs(rp.y) < 0.0021) {
        vec3 leafCol = mod(fi, 5.0) < 0.5
          ? vec3(0.95, 0.96, 0.88)
          : (mod(fi, 2.0) < 0.5 ? vec3(0.36, 0.62, 0.20) : vec3(0.56, 0.78, 0.24));
        base = mix(base, leafCol, 0.92);
      }
    }
  }

  // Floating sunlit pollen motes over the meadow
  if (uv.y > 0.56) {
    for (int i = 0; i < 8; i++) {
      float fi = float(i);
      float speed = 0.018 + mod(fi * 0.0043, 0.012);
      float mx = fract(0.09 + fi * 0.127 + t * speed);
      float my = 0.60 + 0.33 * fract(0.19 + fi * 0.271) + sin(t * 1.4 + fi * 2.1) * 0.024;
      float d = length((uv - vec2(mx, my)) * vec2(u_imgAspect, 1.0));
      float pulse = 0.45 + 0.55 * sin(t * 2.3 + fi * 1.7);
      float mote = (1.0 - smoothstep(0.001, 0.0052, d)) * pulse;
      base += vec3(0.22, 0.22, 0.12) * mote;
    }
  }

  // Distant tiny birds gliding through the alpine pass
  if (uv.y > 0.29 && uv.y < 0.40) {
    for (int b = 0; b < 3; b++) {
      float fb = float(b);
      float bx = fract(0.28 + fb * 0.045 + t * 0.016);
      float by = 0.32 + fb * 0.022 + sin(t * 1.5 + fb * 1.9) * 0.008;
      vec2 dp = (uv - vec2(bx, by)) * vec2(u_imgAspect, 1.0);
      float flap = sin(t * 7.5 + fb * 2.4) * 0.0022;
      float wing = abs(dp.y - abs(dp.x) * (0.45 + flap * 110.0));
      if (abs(dp.x) < 0.0065 && wing < 0.0016) {
        base = mix(base, vec3(0.24, 0.34, 0.46), 0.72);
      }
    }
  }

  return clamp(base, 0.0, 1.0);
}

vec3 sampleSunsetScene(vec2 uv, float t) {
  // 1. Curved evening wind gusts sweeping left-to-right across the golden meadow
  float meadowMask = smoothstep(0.68, 0.85, uv.y);
  float warpY = uv.y * 5.0 + vnoise(vec2(uv.x * 2.2 - t * 0.40, uv.y * 2.8)) * 1.35;
  float gustMain = vnoise(vec2(uv.x * 3.2 - t * 0.82, warpY));
  float gustSub = vnoise(vec2(uv.x * 7.8 - t * 1.35, uv.y * 9.5 + gustMain * 1.5));
  float gustWave = smoothstep(0.28, 0.78, gustMain * 0.68 + gustSub * 0.32);

  float tuftFlutter = vnoise(vec2(uv.x * 30.0 - t * 2.4, uv.y * 24.0 + gustMain * 1.1));
  float tipFactor = smoothstep(0.69, 0.98, uv.y);
  float fgBlades = smoothstep(0.82, 0.98, uv.y);
  float bladeDetail = sin(t * 3.9 + floor(uv.x * 125.0) * 1.9 + vnoise(uv * 20.0) * 3.8);

  vec3 baseRaw = texture2D(u_tex, clamp(uv, 0.001, 0.999)).rgb;
  float isGrassOrFlower = clamp(
    smoothstep(0.92, 1.18, baseRaw.r / max(baseRaw.b, 0.01)) +
    fgBlades * smoothstep(0.62, 0.86, luma(baseRaw)),
    0.0,
    1.0
  );
  float rawBend =
    (gustWave * 0.82 + tuftFlutter * 0.30) * (0.0022 + 0.0040 * tipFactor) +
    bladeDetail * 0.0016 * fgBlades;
  float grassBend = rawBend * meadowMask * isGrassOrFlower;
  vec2 grassUV = clamp(uv + vec2(grassBend, abs(grassBend) * 0.3), 0.001, 0.999);
  vec3 base = meadowMask > 0.01 ? mix(baseRaw, texture2D(u_tex, grassUV).rgb, meadowMask * isGrassOrFlower) : baseRaw;

  if (meadowMask > 0.01) {
    float rippleSheen = gustWave * (0.55 + 0.45 * tuftFlutter) * isGrassOrFlower;
    base += vec3(0.055, 0.036, 0.014) * rippleSheen * meadowMask;
  }

  // 2. Left & right sunset pine trees swaying gently in the dusk breeze
  float pineZone = clamp(
    boxMask(uv, vec2(0.0, 0.43), vec2(0.32, 0.74), 0.028) +
    boxMask(uv, vec2(0.66, 0.43), vec2(1.0, 0.76), 0.028),
    0.0,
    1.0
  );
  if (pineZone > 0.01) {
    float isFoliage =
      smoothstep(0.96, 1.08, base.g / max(base.b, 0.001)) *
      (1.0 - smoothstep(0.30, 0.44, luma(base)));
    if (isFoliage > 0.02) {
      float crownWeight = clamp((0.75 - uv.y) / 0.32, 0.18, 1.0);
      float treeSway =
        (vnoise(vec2(uv.x * 4.5 - t * 0.95, uv.y * 3.8)) - 0.35) * 1.05 +
        sin(t * 3.1 + uv.x * 34.0 + vnoise(uv * 24.0) * 3.2) * 0.32;
      float disp = treeSway * 0.0035 * crownWeight * pineZone;
      vec2 pineUV = clamp(uv + vec2(disp, abs(disp) * 0.2), 0.001, 0.999);
      vec3 pineCol = texture2D(u_tex, pineUV).rgb;
      float targetFoliage = 1.0 - smoothstep(0.34, 0.52, luma(pineCol));
      base = mix(base, pineCol, 0.85 * isFoliage * targetFoliage * pineZone);
    }
  }

  // 3. Original sunset pixel-art clouds drifting smoothly across the sky (zero mountain/tree cutouts)
  float sunsetCloudBand = smoothstep(0.09, 0.12, uv.y) * (1.0 - smoothstep(0.39, 0.43, uv.y));
  float isSunsetSky = smoothstep(0.56, 0.68, base.r);
  if (sunsetCloudBand > 0.01 && isSunsetSky > 0.01) {
    vec3 clearSky = (
      texture2D(u_tex, vec2(0.49, uv.y)).rgb +
      texture2D(u_tex, vec2(0.50, uv.y)).rgb +
      texture2D(u_tex, vec2(0.51, uv.y)).rgb
    ) / 3.0;

    float staticCloudMask = smoothstep(0.02, 0.07, length(base - clearSky));
    vec3 skyClean = mix(base, clearSky, staticCloudMask * sunsetCloudBand * isSunsetSky);

    // Seamless mirrored horizontal scroll preserves the exact original valley-sunset cloud shapes
    float driftX = 1.0 - abs(fract((uv.x - t * 0.0052) * 0.5) * 2.0 - 1.0);
    vec3 drifted = texture2D(u_tex, vec2(driftX, uv.y)).rgb;
    float driftedIsSky = smoothstep(0.56, 0.68, drifted.r);
    float driftedCloudMask = smoothstep(0.02, 0.07, length(drifted - clearSky)) * driftedIsSky;

    float warmPulse = 0.5 + 0.5 * sin(t * 0.7 + uv.x * 5.0);
    vec3 driftedCol = drifted + vec3(0.025, 0.012, 0.006) * warmPulse * driftedCloudMask;
    base = mix(skyClean, driftedCol, driftedCloudMask * sunsetCloudBand * isSunsetSky);
  }

  // 4. Winding sunset river ripple + golden-rose sun glints
  float riverZone = boxMask(uv, vec2(0.465, 0.762), vec2(0.745, 0.888), 0.018);
  if (riverZone > 0.01) {
    float isRiver = smoothstep(0.44, 0.58, luma(base)) * smoothstep(0.24, 0.36, base.b);
    if (isRiver > 0.02) {
      float ripple = sin(uv.y * 195.0 - t * 3.1 + uv.x * 32.0) * 0.0024;
      vec3 rCol = texture2D(u_tex, clamp(uv + vec2(ripple, 0.0), 0.001, 0.999)).rgb;
      float glint = smoothstep(0.83, 0.99, sin(uv.x * 140.0 + t * 2.4) * sin(uv.y * 220.0 - t * 3.6));
      rCol += vec3(0.26, 0.16, 0.12) * glint;
      base = mix(base, clamp(rCol, 0.0, 1.0), riverZone * isRiver);
    }
  }

  // 5. Soft golden alpenglow behind the central pass (no rigid straight rays)
  vec2 sunOrigin = vec2(0.56, 0.46);
  vec2 toSun = uv - sunOrigin;
  float sunFalloff = exp(-length(toSun * vec2(u_imgAspect, 1.0)) * 2.1);
  float glowBreath = 0.75 + 0.25 * vnoise(vec2(uv.x * 3.0 - t * 0.25, uv.y * 3.0));
  base += vec3(0.068, 0.038, 0.016) * sunFalloff * glowBreath;

  // 6. Warm autumn/amber leaves drifting left-to-right in the dusk breeze
  if (uv.y > 0.36 && uv.y < 0.98) {
    for (int i = 0; i < 10; i++) {
      float fi = float(i);
      float speed = 0.044 + mod(fi * 0.015, 0.034);
      float lx = fract(0.08 + fi * 0.103 + t * speed);
      float swirl = sin(t * 1.8 + lx * 7.5 + fi * 2.1) * 0.032 + cos(t * 2.7 - lx * 4.5 + fi) * 0.010;
      float ly = 0.42 + 0.50 * fract(0.17 + fi * 0.293) + swirl;
      vec2 dp = (uv - vec2(lx, ly)) * vec2(u_imgAspect, 1.0);
      float ang = t * (1.9 + mod(fi, 3.0) * 0.75) + fi * 1.2;
      float ca = cos(ang);
      float sa = sin(ang);
      vec2 rp = vec2(dp.x * ca - dp.y * sa, dp.x * sa + dp.y * ca);
      if (abs(rp.x) < 0.0048 && abs(rp.y) < 0.0022) {
        vec3 leafCol = mod(fi, 2.0) < 0.5 ? vec3(0.88, 0.54, 0.20) : vec3(0.76, 0.36, 0.18);
        base = mix(base, leafCol, 0.88);
      }
    }
  }

  // Warm dusk fireflies floating over the golden meadow
  if (uv.y > 0.64) {
    for (int i = 0; i < 12; i++) {
      float fi = float(i);
      float fx = fract(0.07 + fi * 0.083 + sin(t * 0.25 + fi * 1.9) * 0.025 + t * 0.004 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0));
      float fy = 0.68 + 0.27 * fract(0.17 + fi * 0.317) + sin(t * 1.25 + fi * 2.3) * 0.018;
      float d = length((uv - vec2(fx, fy)) * vec2(u_imgAspect, 1.0));
      float glow = 0.35 + 0.65 * sin(t * 2.6 + fi * 2.1);
      float ff = (1.0 - smoothstep(0.0012, 0.0065, d)) * glow;
      base += vec3(0.36, 0.24, 0.08) * ff;
    }
  }

  // Flock of tiny dark-violet birds gliding across the sunset sky (like sunset.py)
  if (uv.y > 0.31 && uv.y < 0.42) {
    for (int b = 0; b < 4; b++) {
      float fb = float(b);
      float bx = fract(0.14 + fb * 0.036 + t * 0.018);
      float by = 0.34 + abs(fb - 1.5) * 0.016 + sin(t * 1.4 + fb * 1.7) * 0.006;
      vec2 dp = (uv - vec2(bx, by)) * vec2(u_imgAspect, 1.0);
      float flap = sin(t * 7.8 + fb * 2.1) * 0.0022;
      float wing = abs(dp.y - abs(dp.x) * (0.45 + flap * 115.0));
      if (abs(dp.x) < 0.007 && wing < 0.0017) {
        base = mix(base, vec3(0.32, 0.22, 0.34), 0.78);
      }
    }
  }

  return clamp(base, 0.0, 1.0);
}

vec3 sampleScene(vec2 uv, float t) {
  return u_isSunset > 0.5 ? sampleSunsetScene(uv, t) : sampleDayScene(uv, t);
}

void main() {
  vec2 cellId = floor(gl_FragCoord.xy / u_dotSize);
  vec2 cellCenterPx = (cellId + 0.5) * u_dotSize;
  vec2 localUV = fract(gl_FragCoord.xy / u_dotSize);

  vec2 uv = toImageUV(cellCenterPx);
  vec3 col = sampleScene(uv, u_time);

  // Subtle Bayer 4x4 dither quantization like @dwcminh.ascii scripts
  float b = bayer4(cellId) - 0.5;
  float levels = u_isSunset > 0.5 ? 28.0 : 32.0;
  col = floor(clamp(col + b * 0.024, 0.0, 0.999) * levels) / levels;

  // Single-pass highlight bloom (avoids 4 extra full sampleScene passes per pixel on mobile GPUs)
  float thresh = u_isSunset > 0.5 ? 0.62 : 0.72;
  vec3 bloom = max(vec3(0.0), col - thresh) * 1.25;

  // Round soft-edged dot mask (kept brighter in upper sky so #141a24 ink text stays crisp)
  float dist = length(localUV - 0.5);
  float dotShape = 1.0 - smoothstep(0.20, 0.56, dist);
  float l = luma(col);
  float skyTextZone = 1.0 - smoothstep(0.32, 0.58, uv.y);

  float edgeFloor = u_isSunset > 0.5
    ? mix(0.42, 0.66, smoothstep(0.25, 0.85, l)) + skyTextZone * 0.08
    : mix(0.58, 0.78, smoothstep(0.35, 0.90, l)) + skyTextZone * 0.06;
  edgeFloor = clamp(edgeFloor, 0.35, 0.86);

  vec3 dotted = col * mix(edgeFloor, 1.07, dotShape);
  vec3 result = dotted + bloom * (u_isSunset > 0.5 ? 0.32 : 0.20) * (0.65 + 0.35 * dotShape);

  // Tiny subtle per-dot organic luminance variation
  float micro = (hash12(cellId) - 0.5) * 0.014;
  gl_FragColor = vec4(clamp(result + micro, 0.0, 1.0), 1.0);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function AnimatedValleyBackdrop({
  src,
  variant,
  className = "",
  "data-bg": dataBg,
}: AnimatedValleyBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const posLoc = gl.getAttribLocation(program, "a_pos");
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

    const uTex = gl.getUniformLocation(program, "u_tex");
    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uDotSize = gl.getUniformLocation(program, "u_dotSize");
    const uImgAspect = gl.getUniformLocation(program, "u_imgAspect");
    const uIsSunset = gl.getUniformLocation(program, "u_isSunset");

    let destroyed = false;
    let texLoaded = false;
    let imgAspect = 16 / 9;
    let dotPhys = 6;
    let isVisible = true;
    let rafId = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    let frameIntervalMs = 0;

    const updateSize = () => {
      if (!canvas) return;
      const displayW = canvas.clientWidth || window.innerWidth;
      const displayH = canvas.clientHeight || window.innerHeight;
      const isMobile = displayW < 768 || isCoarsePointer;
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      frameIntervalMs = isMobile ? 32 : 0;

      const w = Math.max(1, Math.round(displayW * dpr));
      const h = Math.max(1, Math.round(displayH * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const dotCss =
        variant === "day"
          ? Math.max(3.2, Math.min(4.8, displayW / 300))
          : Math.max(4.5, Math.min(7.0, displayW / 210));
      dotPhys = Math.max(variant === "day" ? 3 : 4, Math.round(dotCss * dpr));
      gl.viewport(0, 0, w, h);
    };

    const drawFrame = (timeSec: number) => {
      if (!texLoaded || destroyed) return;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(uTex, 0);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, timeSec);
      gl.uniform1f(uDotSize, dotPhys);
      gl.uniform1f(uImgAspect, imgAspect);
      gl.uniform1f(uIsSunset, variant === "sunset" ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const startTime = performance.now();
    let lastDraw = 0;
    const tick = (now: number) => {
      if (destroyed || !isVisible || document.hidden || reducedMotion) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
      if (frameIntervalMs > 0 && now - lastDraw < frameIntervalMs) {
        return;
      }
      lastDraw = now;
      drawFrame((now - startTime) * 0.001);
    };

    const startLoop = () => {
      if (!texLoaded || destroyed || reducedMotion) return;
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (destroyed) return;
      imgAspect = (img.naturalWidth || 1344) / (img.naturalHeight || 756);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      texLoaded = true;
      updateSize();
      drawFrame(0);
      setReady(true);
      startLoop();
    };
    img.src = src;

    const ro = new ResizeObserver(() => {
      updateSize();
      if (texLoaded) drawFrame((performance.now() - startTime) * 0.001);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const handleVisibility = () => {
      if (!document.hidden) {
        startLoop();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [src, variant]);

  return (
    <div
      data-bg={dataBg}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {!ready && (
        <img
          src={src}
          alt=""
          draggable={false}
          className="pixelated h-full w-full object-cover object-[50%_100%]"
        />
      )}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
