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

function drawBroadcastMonitor(ctx, x, y, width, height, time) {
  const casing = ctx.createLinearGradient(x, y, x, y + height);
  casing.addColorStop(0, "#ded5c2");
  casing.addColorStop(0.55, "#b8ae97");
  casing.addColorStop(1, "#7f7867");

  roundedRect(ctx, x, y, width, height, Math.min(14, height * 0.14));
  ctx.fillStyle = casing;
  ctx.fill();
  ctx.strokeStyle = "#39342b";
  ctx.lineWidth = 2;
  ctx.stroke();

  const screenX = x + width * 0.1;
  const screenY = y + height * 0.16;
  const screenW = width * 0.72;
  const screenH = height * 0.56;

  ctx.save();
  ctx.translate(screenX, screenY);
  roundedRect(ctx, 0, 0, screenW, screenH, 7);
  ctx.clip();

  const screenSky = ctx.createLinearGradient(0, 0, 0, screenH);
  screenSky.addColorStop(0, "#07120e");
  screenSky.addColorStop(0.58, "#123326");
  screenSky.addColorStop(1, "#1d4a35");
  ctx.fillStyle = screenSky;
  ctx.fillRect(0, 0, screenW, screenH);

  ctx.fillStyle = "rgba(226,255,238,0.7)";
  for (let i = 0; i < 16; i++) {
    ctx.globalAlpha = 0.25 + 0.4 * Math.sin(time / 650 + i);
    ctx.fillRect((i * 43) % screenW, (i * 21) % (screenH * 0.36), 1.3, 1.3);
  }
  ctx.globalAlpha = 1;

  ridge(ctx, screenW, screenH, screenH * 0.64, screenH * 0.3, 2.1, "#0b211a");
  ridge(ctx, screenW, screenH, screenH * 0.76, screenH * 0.22, 6.8, "#06120e");

  ctx.strokeStyle = "#93c08a";
  ctx.lineWidth = 1.6;
  ctx.shadowColor = "#93c08a";
  ctx.shadowBlur = 5;
  ctx.beginPath();
  const waveBase = screenH * 0.72;
  for (let px = 0; px <= screenW; px += 4) {
    const py =
      waveBase +
      Math.sin(px * 0.14 + time / 170) * screenH * 0.08 +
      Math.sin(px * 0.29 - time / 240) * screenH * 0.04;
    if (px === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.fillStyle = "rgba(190,255,222,0.88)";
  ctx.font = `700 ${Math.max(8, screenH * 0.18)}px "DM Mono", monospace`;
  ctx.textAlign = "left";
  ctx.fillText("XB-01", screenW * 0.1, screenH * 0.28);
  ctx.font = `600 ${Math.max(6, screenH * 0.1)}px "DM Mono", monospace`;
  ctx.fillStyle = "rgba(147,192,138,0.9)";
  ctx.fillText("PORTFOLIO LIVE", screenW * 0.1, screenH * 0.42);

  ctx.fillStyle = "rgba(0,0,0,0.2)";
  for (let sy = 0; sy < screenH; sy += 3) {
    ctx.fillRect(0, sy, screenW, 1);
  }
  ctx.restore();

  const bezel = ctx.createLinearGradient(screenX, screenY, screenX, screenY + screenH);
  bezel.addColorStop(0, "rgba(255,255,255,0.18)");
  bezel.addColorStop(0.5, "rgba(255,255,255,0)");
  bezel.addColorStop(1, "rgba(0,0,0,0.16)");
  roundedRect(ctx, screenX, screenY, screenW, screenH, 7);
  ctx.fillStyle = bezel;
  ctx.fill();

  const controlX = x + width * 0.83;
  for (let i = 0; i < 2; i++) {
    ctx.fillStyle = "#29241d";
    ctx.beginPath();
    ctx.arc(controlX, y + height * (0.32 + i * 0.18), Math.max(3, width * 0.018), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#ff5d49";
  ctx.shadowColor = "#ff5d49";
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.arc(x + width * 0.91, y + height * 0.74, Math.max(2, width * 0.012), 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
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

      cards.forEach(([label, baseX, baseY], index) => {
        const driftX = Math.sin(time / 3600 + index * 1.4) * 18;
        const driftY = Math.cos(time / 4200 + index) * 10;
        const cardX = width * baseX + driftX;
        const cardY = height * baseY + driftY;
        const cardW = Math.min(112, width * 0.11);
        const cardH = cardW * 0.56;
        ctx.save();
        ctx.globalAlpha = 0.58;
        roundedRect(ctx, cardX - cardW / 2, cardY - cardH / 2, cardW, cardH, 12);
        ctx.fillStyle = "rgba(255,252,244,0.72)";
        ctx.fill();
        ctx.strokeStyle = "rgba(47,107,69,0.32)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = "#1f2119";
        ctx.font = `700 ${Math.max(8, cardH * 0.18)}px "DM Mono", monospace`;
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

      if (width > 620) {
        const monitorWidth = Math.min(width * 0.15, 190);
        const monitorHeight = monitorWidth * 0.62;
        drawBroadcastMonitor(
          ctx,
          width * 0.76 - monitorWidth / 2,
          height * 0.76 - monitorHeight / 2,
          monitorWidth,
          monitorHeight,
          time
        );
      }
    };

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
