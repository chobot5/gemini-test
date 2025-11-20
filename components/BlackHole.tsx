import React, { useEffect, useRef } from 'react';

interface Particle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  color: string;
  alpha: number;
}

export const BlackHole: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Configuration
    const numParticles = 1800;
    const colors = [
      'rgba(135, 206, 250,', // Light Sky Blue
      'rgba(176, 224, 230,', // Powder Blue
      'rgba(100, 149, 237,', // Cornflower Blue
      'rgba(70, 130, 180,',  // Steel Blue
    ];

    let width = 0;
    let height = 0;
    const particles: Particle[] = [];
    let animationFrameId: number;

    const initParticles = () => {
      particles.length = 0;
      const minDim = Math.min(width, height);
      const eventHorizonRadius = minDim * 0.15;
      
      for (let i = 0; i < numParticles; i++) {
        const baseRadius = eventHorizonRadius * (1.1 + Math.random() * 2.8);
        particles.push({
          angle: Math.random() * Math.PI * 2,
          radius: baseRadius,
          speed: (0.001 + Math.random() * 0.003) * (eventHorizonRadius / baseRadius) * 1.5, // Smooth slow rotation
          size: Math.random() * 1.8 + 0.4,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.5 + 0.3,
        });
      }
    };

    const handleResize = () => {
       width = window.innerWidth;
       height = window.innerHeight;
       const pixelRatio = window.devicePixelRatio || 1;
       canvas.width = width * pixelRatio;
       canvas.height = height * pixelRatio;
       ctx.scale(pixelRatio, pixelRatio);
       canvas.style.width = `${width}px`;
       canvas.style.height = `${height}px`;
       
       initParticles();
    };

    // Initial setup
    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      // Clear with slight fade or clear completely? Clear looks cleaner for this style.
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const minDim = Math.min(width, height);
      const eventHorizonRadius = minDim * 0.15;
      const tiltY = 0.3; // Flatter disk for better perspective

      // 1. Draw particles behind the black hole
      particles.forEach(p => {
        p.angle += p.speed;
        if (p.angle > Math.PI * 2) p.angle -= Math.PI * 2;

        const yPos = Math.sin(p.angle) * p.radius * tiltY;
        // In this projection, yPos < 0 is "behind" the center horizontally roughly
        if (yPos < 0) {
            drawParticle(ctx, p, centerX, centerY, tiltY);
        }
      });

      // 2. Draw the Glow (Blueish)
      const glowRadius = eventHorizonRadius * 3.0;
      const glowGradient = ctx.createRadialGradient(centerX, centerY, eventHorizonRadius * 0.95, centerX, centerY, glowRadius);
      glowGradient.addColorStop(0, 'rgba(0, 0, 0, 1)');
      glowGradient.addColorStop(0.1, 'rgba(65, 105, 225, 0.2)'); // Royal Blue
      glowGradient.addColorStop(0.5, 'rgba(135, 206, 250, 0.05)'); // Sky Blue
      glowGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = glowGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // 3. Draw the Event Horizon (Shadow) - No sharp border
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(centerX, centerY, eventHorizonRadius * 0.98, 0, Math.PI * 2);
      ctx.fill();

      // 4. Draw particles in front
      particles.forEach(p => {
        const yPos = Math.sin(p.angle) * p.radius * tiltY;
        if (yPos >= 0) {
            drawParticle(ctx, p, centerX, centerY, tiltY);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    const drawParticle = (ctx: CanvasRenderingContext2D, p: Particle, cx: number, cy: number, tilt: number) => {
        const x = cx + Math.cos(p.angle) * p.radius;
        const y = cy + Math.sin(p.angle) * p.radius * tilt;
        
        // Fake depth scaling
        const scale = 0.8 + (Math.sin(p.angle) * 0.4); // Larger when "close" (at the bottom/front)
        const alphaMod = 0.5 + (Math.sin(p.angle) * 0.5); // Brighter when "close"

        ctx.fillStyle = `${p.color}${p.alpha * alphaMod})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size * scale, 0, Math.PI * 2);
        ctx.fill();
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};