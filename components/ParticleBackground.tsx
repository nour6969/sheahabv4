'use client';

import React, { useRef, useEffect } from 'react';

const SYMBOLS = ['∑', '∫', 'π', '∞', '∆', '√', 'θ', 'µ'];
const STAR_COUNT = 150;
const SYMBOL_COUNT = 25;
const SHOOTING_STAR_FREQ = 0.02;

interface Particle {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  color: string;
  type: 'star' | 'symbol';
  text?: string;
  alpha: number;
  pulseSpeed: number;
  angle: number;
  rotationSpeed: number;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  active: boolean;
  opacity: number;
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let shootingStar: ShootingStar = { x: 0, y: 0, length: 0, speed: 0, angle: 0, active: false, opacity: 0 };
    
    // Set proper resolution
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const width = canvas.width;
      const height = canvas.height;

      // Init stars
      for (let i = 0; i < STAR_COUNT; i++) {
        particles.push({
          type: 'star',
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 1.5 + 0.5,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          color: Math.random() > 0.8 ? '#00F0FF' : '#FFFFFF',
          alpha: Math.random(),
          pulseSpeed: Math.random() * 0.02 + 0.005,
          angle: 0,
          rotationSpeed: 0
        });
      }

      // Init Math Symbols
      for (let i = 0; i < SYMBOL_COUNT; i++) {
        particles.push({
          type: 'symbol',
          text: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 10 + 10,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          color: Math.random() > 0.5 ? '#0057FF' : '#00F0FF',
          alpha: Math.random() * 0.5 + 0.1,
          pulseSpeed: 0,
          angle: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.02
        });
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { x: mouseX, y: mouseY } = mouseRef.current;

      // Draw standard particles
      particles.forEach((p) => {
        // Interactivity (Repulsion)
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 150;

        if (dist < maxDist && mouseX > 0) {
          const force = (maxDist - dist) / maxDist;
          p.x -= (dx / dist) * force * 2;
          p.y -= (dy / dist) * force * 2;
        }

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        if (p.type === 'star') {
          // Pulse
          p.alpha += p.pulseSpeed;
          if (p.alpha > 1 || p.alpha < 0.1) p.pulseSpeed *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${Math.floor(p.alpha * 255).toString(16).padStart(2, '0')}`;
          
          if (p.color === '#00F0FF') {
            ctx.shadowBlur = 5;
            ctx.shadowColor = '#00F0FF';
          } else {
            ctx.shadowBlur = 0;
          }
          
          ctx.fill();
        } else if (p.type === 'symbol') {
          p.angle += p.rotationSpeed;
          
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.font = `${p.size}px "JetBrains Mono", monospace`;
          ctx.fillStyle = `${p.color}${Math.floor(p.alpha * 255).toString(16).padStart(2, '0')}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.text || '', 0, 0);
          ctx.restore();
        }
      });

      // Handle Shooting Star (Shehab effect)
      if (shootingStar.active) {
        shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed;
        shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed;
        shootingStar.opacity -= 0.015;

        if (shootingStar.opacity <= 0 || 
            shootingStar.x < 0 || shootingStar.x > canvas.width ||
            shootingStar.y < 0 || shootingStar.y > canvas.height) {
          shootingStar.active = false;
        } else {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(
            shootingStar.x - Math.cos(shootingStar.angle) * shootingStar.length,
            shootingStar.y - Math.sin(shootingStar.angle) * shootingStar.length
          );
          ctx.strokeStyle = `rgba(0, 240, 255, ${shootingStar.opacity})`;
          ctx.lineWidth = 2;
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#00F0FF';
          ctx.stroke();
          ctx.restore();
        }
      } else if (Math.random() < SHOOTING_STAR_FREQ) {
        // Spawn literal "Shehab" (meteor/shooting star)
        shootingStar = {
          x: Math.random() * canvas.width,
          y: 0,
          length: Math.random() * 80 + 40,
          speed: Math.random() * 10 + 15,
          angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
          active: true,
          opacity: 1
        };
      }

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    window.addEventListener('resize', resizeCanvas);
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    resizeCanvas();
    drawParticles();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
    />
  );
}
