"use client";

import React, { useEffect, useRef } from "react";

function roundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function ridge(ctx, width, height, base, amplitude, seed, color) {
  const noise = (x) =>
    Math.sin(x * 0.011 + seed) * 0.52 +
    Math.sin(x * 0.027 + seed * 2.1) * 0.3 +
    Math.sin(x * 0.006 - seed) * 0.18;

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-20, height);
  for (let x = -20; x <= width + 20; x += 18) {
    ctx.lineTo(x, base - (noise(x) * 0.5 + 0.5) * amplitude);
  }
  ctx.lineTo(width + 20, height);
  ctx.closePath();
  ctx.fill();
}

function drawFish(ctx, x, y, size, angle = 0, color = "#527d8c") {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(size, size);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, 11, 4.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-7, -1);
  ctx.lineTo(-15, -5);
  ctx.lineTo(-13, 0);
  ctx.lineTo(-15, 5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.28)";
  ctx.beginPath();
  ctx.ellipse(2, -1, 5, 1.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1f2119";
  ctx.beginPath();
  ctx.arc(7, -1, 1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFishingScene(ctx, width, height, time, fishermanImage) {
  const boatX = width * (width < 620 ? 0.23 : 0.2);
  const waterY = height * 0.82;
  const scale = Math.min(Math.max(Math.min(width, height) / 680, 0.58), 1.08);
  const rock = Math.sin(time / 1500) * 0.035 + Math.sin(time / 640) * 0.012;
  const bob = Math.sin(time / 1700) * 1.5 * scale;
  const cycleTime = time % 30000;
  const completedCatchCount = Math.floor(time / 30000);
  const landingIndex = completedCatchCount % 3;
  const landingX = -22 + landingIndex * 16;
  const landingY = -10 - (landingIndex % 2) * 2;
  const landingAngle = -0.12 + landingIndex * 0.1;
  const landedColors = ["#7fa6b5", "#d18b52", "#77915b"];
  const catchStart = 27000;
  const catchT = Math.min(1, Math.max(0, (cycleTime - catchStart) / 3000));
  const striking = cycleTime >= 23000 && cycleTime < catchStart;
  const recoveryDuration = 2400;
  const recovering = completedCatchCount > 0 && cycleTime < recoveryDuration;
  const recoveryT = recovering ? Math.min(1, cycleTime / recoveryDuration) : 1;
  const recoveryEase = recoveryT * recoveryT * (3 - 2 * recoveryT);
  const previousCatchIndex = Math.max(0, completedCatchCount - 1);
  const previousSlot = previousCatchIndex % 3;
  const previousLandingX = -22 + previousSlot * 16;
  const previousLandingY = -10 - (previousSlot % 2) * 2;
  const relaxedRodBend = Math.sin(time / 2300) * 0.05;
  const rodBend = catchT > 0
    ? 0.65 + catchT * 0.55
    : recovering
      ? 1.2 * (1 - recoveryEase) + relaxedRodBend * recoveryEase
      : striking
        ? 0.5
        : relaxedRodBend;
  const floatX = 86;
  const floatDip = striking ? Math.min(1, (cycleTime - 23000) / 1200) : 0;
  const bobberY = -2 + Math.sin(time / 750) * 1.3 + floatDip * 7;
  const rodTipX = 58;
  const rodTipY = -80 + rodBend * 18;

  let fishX = floatX;
  let fishY = bobberY;
  let fishAngle = 0;
  if (catchT > 0) {
    const t = catchT * catchT * (3 - 2 * catchT);
    fishX = floatX + (landingX - floatX) * t;
    fishY = 5 + (landingY - 5) * t - Math.sin(Math.PI * t) * 22;
    fishAngle = Math.PI * (1 - t) + landingAngle * t + Math.sin(Math.PI * t) * 0.45;
  }

  ctx.save();
  ctx.translate(boatX, waterY + bob);
  ctx.rotate(rock);
  ctx.scale(scale, scale);

  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.beginPath();
  ctx.ellipse(0, 15, 58, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  const hull = ctx.createLinearGradient(0, -26, 0, 14);
  hull.addColorStop(0, "#d9a066");
  hull.addColorStop(0.55, "#a96b3f");
  hull.addColorStop(1, "#5f3823");
  ctx.beginPath();
  ctx.moveTo(-70, -20);
  ctx.quadraticCurveTo(-54, 8, -28, 12);
  ctx.quadraticCurveTo(0, 15, 28, 12);
  ctx.quadraticCurveTo(54, 8, 70, -22);
  ctx.quadraticCurveTo(24, -15, -70, -20);
  ctx.closePath();
  ctx.fillStyle = hull;
  ctx.fill();
  ctx.strokeStyle = "rgba(61,42,28,0.8)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.strokeStyle = "rgba(74,45,28,0.28)";
  ctx.lineWidth = 1;
  for (const offset of [-5, 1]) {
    ctx.beginPath();
    ctx.moveTo(-56, -16 + offset);
    ctx.quadraticCurveTo(0, -11 + offset, 56, -18 + offset);
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.moveTo(-56, -14);
  ctx.quadraticCurveTo(-40, 2, -18, 6);
  ctx.quadraticCurveTo(0, 8, 18, 6);
  ctx.quadraticCurveTo(40, 2, 56, -16);
  ctx.quadraticCurveTo(0, -11, -56, -14);
  ctx.closePath();
  ctx.fillStyle = "#f0dfb8";
  ctx.fill();
  ctx.strokeStyle = "rgba(122,84,48,0.45)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.strokeStyle = "rgba(122,84,48,0.5)";
  ctx.beginPath();
  ctx.moveTo(-44, 7);
  ctx.quadraticCurveTo(0, 10, 44, 7);
  ctx.stroke();

  ctx.strokeStyle = "#6b4226";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-70, -20);
  ctx.quadraticCurveTo(24, -15, 70, -22);
  ctx.stroke();

  ctx.fillStyle = "#8a5a35";
  roundedRect(ctx, -48, -17, 22, 5, 2);
  ctx.fill();
  roundedRect(ctx, -4, -16, 24, 5, 2);
  ctx.fill();

  const visibleCatchCount = Math.min(3, completedCatchCount);
  const firstVisibleCatch = completedCatchCount - visibleCatchCount;
  for (let i = 0; i < visibleCatchCount; i++) {
    const catchIndex = firstVisibleCatch + i;
    const slot = catchIndex % 3;
    drawFish(
      ctx,
      -22 + slot * 16,
      -10 - (slot % 2) * 2,
      0.72,
      -0.12 + slot * 0.1,
      landedColors[catchIndex % landedColors.length]
    );
  }

  const fishermanReady = fishermanImage?.complete && fishermanImage.naturalWidth > 0;
  if (fishermanReady) {
    ctx.drawImage(fishermanImage, 100, 70, 340, 360, -52, -90, 58, 80);
  } else {
    ctx.fillStyle = "#d17a35";
    ctx.beginPath();
    ctx.moveTo(-50, -20);
    ctx.lineTo(-33, -20);
    ctx.quadraticCurveTo(-28, -35, -34, -43);
    ctx.quadraticCurveTo(-44, -48, -51, -40);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#e7b98f";
    ctx.beginPath();
    ctx.arc(-41, -57, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1f2119";
    ctx.beginPath();
    ctx.arc(-38, -58, 1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#e9c85c";
    ctx.beginPath();
    ctx.arc(-41, -61, 7, Math.PI, 0);
    ctx.lineTo(-34, -57);
    ctx.lineTo(-48, -57);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-49, -58, 16, 3);
    ctx.fillStyle = "#f8f0dd";
    ctx.beginPath();
    ctx.arc(-41, -70, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  const rodStartX = fishermanReady ? -7 : -14;
  const rodStartY = fishermanReady ? -25 : -37;
  ctx.strokeStyle = "#5f4128";
  ctx.lineWidth = 3.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(rodStartX, rodStartY);
  ctx.quadraticCurveTo(15, -56 + rodBend * 9, rodTipX, rodTipY);
  ctx.stroke();

  if (fishermanReady) {
    ctx.fillStyle = "#26302a";
    ctx.beginPath();
    ctx.arc(-4, -29, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#e7b98f";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-25, -38);
    ctx.quadraticCurveTo(-16, -30, -9, -22);
    ctx.stroke();
    ctx.fillStyle = "#e7b98f";
    ctx.beginPath();
    ctx.arc(-8, -21, 2.4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = "#26302a";
    ctx.beginPath();
    ctx.arc(-8, -34, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#c96f2f";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-32, -43);
    ctx.quadraticCurveTo(-22, -40, -12, -36);
    ctx.stroke();
    ctx.fillStyle = "#e7b98f";
    ctx.beginPath();
    ctx.arc(-11, -35, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  const lineEndX = catchT > 0
    ? fishX
    : recovering
      ? previousLandingX + (floatX - previousLandingX) * recoveryEase
      : floatX;
  const lineEndY = catchT > 0
    ? fishY
    : recovering
      ? previousLandingY + (bobberY - previousLandingY) * recoveryEase
      : bobberY;
  ctx.strokeStyle = "rgba(31,33,25,0.62)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(rodTipX, rodTipY);
  ctx.quadraticCurveTo(
    (rodTipX + lineEndX) / 2,
    (rodTipY + lineEndY) / 2 + 5,
    lineEndX,
    lineEndY
  );
  ctx.stroke();

  if (catchT > 0) {
    drawFish(ctx, fishX, fishY, 1.05 - catchT * 0.33, fishAngle, landedColors[landingIndex]);
  } else if (!recovering || recoveryT > 0.72) {
    ctx.fillStyle = "#e35d4f";
    ctx.beginPath();
    ctx.arc(floatX, bobberY, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f8f0dd";
    ctx.fillRect(floatX - 4, bobberY - 4, 8, 2);
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(floatX, 2, 10 + Math.sin(time / 500) * 2, 3, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

export default function HeroScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cards = [
      ["NEXT.JS", 0.12, 0.2],
      ["POSTGRES", 0.32, 0.14],
      ["WEBGL", 0.54, 0.22],
      ["AI OPS", 0.76, 0.15],
      ["DESIGN", 0.9, 0.28],
    ];
    const particles = Array.from({ length: 70 }, (_, i) => ({
      x: ((i * 71 + 13) % 1000) / 1000,
      y: ((i * 37 + 7) % 700) / 1000,
      size: 0.8 + ((i * 11) % 12) / 10,
      phase: i * 0.61,
    }));

    const fishermanImage = new Image();
    fishermanImage.src = "/projects/fisherman-cc0.png";

    let viewWidth = 0;
    let viewHeight = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      viewWidth = rect.width;
      viewHeight = rect.height;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time) => {
      const width = viewWidth;
      const height = viewHeight;
      if (!width || !height) return;

      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, "#f8f0dd");
      sky.addColorStop(0.34, "#f5dfaa");
      sky.addColorStop(0.62, "#b7d4ba");
      sky.addColorStop(0.8, "#6f9c84");
      sky.addColorStop(1, "#d9e8d4");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      particles.forEach((particle) => {
        const px = particle.x * width + Math.sin(time / 2400 + particle.phase) * 12;
        const py = particle.y * height + Math.cos(time / 3000 + particle.phase) * 8;
        ctx.fillStyle = `rgba(47,107,69,${0.08 + 0.08 * Math.sin(time / 1200 + particle.phase)})`;
        ctx.beginPath();
        ctx.arc(px, py, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });

      const sunX = width * 0.72;
      const sunY = height * 0.59;
      const sunR = Math.min(width, height) * 0.105;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 2.4);
      sunGlow.addColorStop(0, "rgba(246,184,92,0.5)");
      sunGlow.addColorStop(0.55, "rgba(246,184,92,0.18)");
      sunGlow.addColorStop(1, "rgba(246,184,92,0)");
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR * 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f4b45f";
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(255,252,244,0.58)";
      for (let i = 0; i < 7; i++) {
        const cloudX = ((time * 0.006 + i * 263) % (width + 280)) - 140;
        const cloudY = height * (0.12 + (i % 4) * 0.08);
        const cloudScale = 0.7 + (i % 3) * 0.25;
        ctx.beginPath();
        ctx.ellipse(cloudX, cloudY, 72 * cloudScale, 20 * cloudScale, 0, 0, Math.PI * 2);
        ctx.ellipse(cloudX + 46 * cloudScale, cloudY + 7 * cloudScale, 52 * cloudScale, 15 * cloudScale, 0, 0, Math.PI * 2);
        ctx.ellipse(cloudX - 52 * cloudScale, cloudY + 8 * cloudScale, 45 * cloudScale, 13 * cloudScale, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      const isCompact = width < 620;
      const compactCardPositions = [0.13, 0.315, 0.5, 0.685, 0.87];

      cards.forEach(([label, baseX, baseY], index) => {
        const driftX = Math.sin(time / 3600 + index * 1.4) * (isCompact ? 8 : 18);
        const driftY = Math.cos(time / 4200 + index) * (isCompact ? 6 : 10);
        const cardX = width * (isCompact ? compactCardPositions[index] ?? baseX : baseX) + driftX;
        const cardY = height * baseY + driftY;
        const cardW = isCompact
          ? Math.min(72, Math.max(56, width * 0.18))
          : Math.min(112, width * 0.11);
        const cardH = cardW * (isCompact ? 0.62 : 0.56);
        ctx.save();
        ctx.globalAlpha = 0.58;
        roundedRect(ctx, cardX - cardW / 2, cardY - cardH / 2, cardW, cardH, 12);
        ctx.fillStyle = "rgba(255,252,244,0.72)";
        ctx.fill();
        ctx.strokeStyle = "rgba(47,107,69,0.32)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = "#1f2119";
        let fontSize = isCompact
          ? Math.max(11.5, cardH * 0.3)
          : Math.max(8, cardH * 0.18);
        const maxLabelWidth = cardW * 0.82;
        ctx.font = `700 ${fontSize}px "DM Mono", monospace`;
        while (fontSize > 8 && ctx.measureText(label).width > maxLabelWidth) {
          fontSize -= 0.5;
          ctx.font = `700 ${fontSize}px "DM Mono", monospace`;
        }
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, cardX, cardY);
        ctx.restore();
      });

      const horizon = height * 0.7;
      ridge(ctx, width, height, horizon - height * 0.03, height * 0.2, 4.2, "#c4d6bf");
      ridge(ctx, width, height, horizon + height * 0.01, height * 0.25, 9.4, "#7fa98b");
      ridge(ctx, width, height, horizon + height * 0.06, height * 0.23, 14.7, "#2f5d49");

      const water = ctx.createLinearGradient(0, horizon, 0, height);
      water.addColorStop(0, "#9cc7b2");
      water.addColorStop(0.45, "#6f9f87");
      water.addColorStop(1, "#315746");
      ctx.fillStyle = water;
      ctx.fillRect(0, horizon, width, height - horizon);

      ctx.fillStyle = "rgba(246,184,92,0.22)";
      for (let i = 0; i < 10; i++) {
        const y = horizon + ((time / 34 + i * 11) % (height - horizon));
        const wobble = Math.sin(time / 800 + i) * width * 0.012;
        ctx.fillRect(sunX - sunR * 0.5 + wobble, y, sunR * (0.75 + (i % 3) * 0.18), 1.5);
      }

      ctx.strokeStyle = "rgba(255,255,255,0.35)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 14; i++) {
        const y = horizon + ((i * 15 + time / 46) % (height - horizon));
        const start = ((i * 197 + time / 22) % (width * 1.35)) - width * 0.18;
        ctx.beginPath();
        ctx.moveTo(start, y);
        ctx.lineTo(start + width * 0.14, y);
        ctx.stroke();
      }

      drawFishingScene(ctx, width, height, time, fishermanImage);

      ridge(ctx, width, height, height * 0.93, height * 0.16, 20.2, "#234b3a");

      const pathTop = width * 0.49;
      const pathBottom = width * 0.31;
      ctx.fillStyle = "#f0e1c1";
      ctx.beginPath();
      ctx.moveTo(width * 0.5 - pathTop / 2, horizon);
      ctx.lineTo(width * 0.5 + pathTop / 2, horizon);
      ctx.lineTo(width * 0.5 + pathBottom / 2, height);
      ctx.lineTo(width * 0.5 - pathBottom / 2, height);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(47,107,69,0.55)";
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 12]);
      ctx.lineDashOffset = -time / 45;
      ctx.beginPath();
      ctx.moveTo(width * 0.5, horizon + 4);
      ctx.lineTo(width * 0.5, height);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = "rgba(31,33,25,0.55)";
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 5; i++) {
        const progress = ((time / 11000 + i * 0.31) % 1.2) - 0.1;
        const bx = progress * width;
        const by = height * (0.2 + (i % 2) * 0.09);
        const flap = Math.sin(time / 280 + i) * 3;
        ctx.beginPath();
        ctx.moveTo(bx - 8, by);
        ctx.quadraticCurveTo(bx - 2, by - 5 - flap, bx, by);
        ctx.quadraticCurveTo(bx + 2, by - 5 - flap, bx + 8, by);
        ctx.stroke();
      }
    };

    fishermanImage.onload = () => draw(performance.now());

    const handleResize = () => {
      resize();
      draw(performance.now());
    };

    resize();
    draw(0);
    window.addEventListener("resize", handleResize);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    const drawFrame = (time) => {
      draw(time);
      rafId = requestAnimationFrame(drawFrame);
    };
    const syncAnimation = () => {
      resize();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (reducedMotion.matches) {
        draw(performance.now());
      } else {
        rafId = requestAnimationFrame(drawFrame);
      }
    };
    reducedMotion.addEventListener("change", syncAnimation);
    syncAnimation();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      reducedMotion.removeEventListener("change", syncAnimation);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
