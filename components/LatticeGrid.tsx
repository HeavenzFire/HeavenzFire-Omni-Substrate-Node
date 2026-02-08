
import React, { useRef, useEffect } from 'react';

interface LatticeGridProps {
  intensity: number;
  frequency: number;
  isSaturated?: boolean;
}

const LatticeGrid: React.FC<LatticeGridProps> = ({ intensity, frequency, isSaturated }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const dots: { x: number; y: number; vx: number; vy: number; color: string }[] = [];
    const dotCount = isSaturated ? 200 : 120;

    for (let i = 0; i < dotCount; i++) {
      dots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * (frequency / 100),
        vy: (Math.random() - 0.5) * (frequency / 100),
        color: i % 2 === 0 ? '#0ff' : '#f0f'
      });
    }

    const render = () => {
      ctx.fillStyle = isSaturated ? 'rgba(5, 5, 20, 0.15)' : 'rgba(5, 5, 5, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const baseOpacity = isSaturated ? intensity * 0.6 : intensity * 0.2;
      ctx.lineWidth = isSaturated ? 1.5 : 0.5;

      dots.forEach((dot, i) => {
        dot.x += dot.vx;
        dot.y += dot.vy;

        if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1;
        if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, isSaturated ? 2 : 1, 0, Math.PI * 2);
        ctx.fillStyle = dot.color;
        ctx.globalAlpha = intensity;
        ctx.fill();

        for (let j = i + 1; j < dots.length; j++) {
          const other = dots[j];
          const dist = Math.hypot(dot.x - other.x, dot.y - other.y);
          const maxDist = isSaturated ? 150 : 100;
          
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(dot.x, dot.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = isSaturated ? `rgba(0, 255, 255, ${0.4})` : `rgba(0, 255, 255, ${baseOpacity})`;
            ctx.globalAlpha = 1 - (dist / maxDist);
            ctx.stroke();
          }
        }
      });
      ctx.globalAlpha = 1;

      animationFrameId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [intensity, frequency, isSaturated]);

  return (
    <canvas 
      ref={canvasRef} 
      className={`fixed top-0 left-0 w-full h-full -z-10 pointer-events-none transition-opacity duration-1000 ${isSaturated ? 'opacity-70' : 'opacity-40'}`} 
    />
  );
};

export default LatticeGrid;
