import React, { useEffect, useRef } from 'react';

const InteractiveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    
    // Configuration
    const gridSize = 40; // Size of grid squares
    const nodeColor = 'rgba(59, 130, 246, 0.1)'; // Base grid color (brand-500 low opacity)
    const highlightColor = 'rgba(96, 165, 250, 0.6)'; // Mouse highlight color (brand-400)
    const packetColor = '#60a5fa'; // Data packet color
    const influenceRadius = 150; // Radius around mouse that lights up
    
    // Data packets (moving lights)
    const packets: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    const packetCount = 15;

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width;
      canvas.height = height;
      initPackets();
    };

    const initPackets = () => {
      packets.length = 0;
      for (let i = 0; i < packetCount; i++) {
        spawnPacket();
      }
    };

    const spawnPacket = () => {
      // Snap to grid lines
      const horizontal = Math.random() > 0.5;
      const track = Math.floor(Math.random() * (horizontal ? height : width) / gridSize) * gridSize;
      
      packets.push({
        x: horizontal ? Math.random() * width : track,
        y: horizontal ? track : Math.random() * height,
        vx: horizontal ? (Math.random() > 0.5 ? 2 : -2) : 0,
        vy: horizontal ? 0 : (Math.random() > 0.5 ? 2 : -2),
        size: Math.random() * 2 + 1
      });
    };

    const drawGrid = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;

      // Draw vertical lines
      for (let x = 0; x <= width; x += gridSize) {
        // Calculate distance from mouse to this line
        const dist = Math.abs(x - mouseX);
        const isNearMouse = dist < influenceRadius;
        
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        
        if (isNearMouse && mouseY > 0) {
           // Create a gradient fade for the line based on mouse Y proximity
           // Actually simpler: just lighten the whole line if within X radius, 
           // but modulate opacity by Y distance in the loop would be too heavy.
           // Let's settle for: Line color is base, but we draw a "glow" overlay later.
           ctx.strokeStyle = nodeColor;
        } else {
           ctx.strokeStyle = nodeColor;
        }
        ctx.stroke();
      }

      // Draw horizontal lines
      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.strokeStyle = nodeColor;
        ctx.stroke();
      }

      // Draw Mouse Influence (Radial Glow)
      // This creates the "flashlight" effect on the grid
      if (mouseX > 0 && mouseY > 0) {
        const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, influenceRadius);
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.2)');
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        
        // Highlight intersections near mouse
        // Snap mouse to nearest grid intersection
        const snapX = Math.round(mouseX / gridSize) * gridSize;
        const snapY = Math.round(mouseY / gridSize) * gridSize;
        
        // Draw crosshair/connection point
        ctx.beginPath();
        ctx.arc(snapX, snapY, 4, 0, Math.PI * 2);
        ctx.fillStyle = highlightColor;
        ctx.fill();
        
        // Draw connecting lines to neighbors from the snap point
        ctx.beginPath();
        ctx.moveTo(snapX - gridSize, snapY);
        ctx.lineTo(snapX + gridSize, snapY);
        ctx.moveTo(snapX, snapY - gridSize);
        ctx.lineTo(snapX, snapY + gridSize);
        ctx.strokeStyle = highlightColor;
        ctx.stroke();
      }

      // Draw and Update Packets
      packets.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;

        // Reset if out of bounds
        if (p.x < 0 || p.x > width || p.y < 0 || p.y > height) {
           packets.splice(index, 1);
           spawnPacket();
           return;
        }

        // Draw packet trail
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = packetColor;
        ctx.fill();
        
        // Glow effect for packet
        ctx.shadowBlur = 10;
        ctx.shadowColor = packetColor;
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      
      // Keep packet count constant
      while (packets.length < packetCount) {
        spawnPacket();
      }
    };

    const animate = () => {
      drawGrid();
      requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener('resize', resize);
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0">
      <canvas ref={canvasRef} className="block w-full h-full" />
      {/* Overlay to fade grid at edges for smooth integration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020617_100%)] pointer-events-none"></div>
    </div>
  );
};

export default InteractiveBackground;
