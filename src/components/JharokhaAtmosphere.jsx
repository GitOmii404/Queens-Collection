import React, { useEffect, useRef } from 'react';

/**
 * Royal Jharokha Atmosphere System — Full-Bleed 3D Occlusion Architecture
 * Layering: fixed inset-0 pointer-events-none z-10
 * 
 * - Full-screen distribution: 24K gold dust and royal silk petals drift gracefully
 *   across the ENTIRE webpage (both sides and center negative spaces).
 * - Real-Time Occlusion Engine: Detects bounding boxes of all product images (img)
 *   and protected information cards (h1, h2, buttons, [data-jharokha-protect]).
 * - Particles pass strictly BEHIND images and text: The canvas clears the exact coordinates
 *   of foreground photography and copy, creating the authentic illusion of physical foreground cards
 *   with royal palace petals and golden dust floating in the background spaces behind them.
 */

export default function JharokhaAtmosphere({ pageContext = 'home', enabled = true }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, vx: 0, vy: 0, lastX: 0, lastY: 0 });
  const scrollRef = useRef({ lastY: 0, velocity: 0 });

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;

    // Occlusion Management — Caching viewport bounding boxes of all foreground images & info cards
    let occlusionRects = [];
    const updateOcclusionRects = () => {
      const elements = document.querySelectorAll(
        'img, header, [data-jharokha-protect], h1, h2, button, input, .occlude-atmosphere'
      );
      const rects = [];
      const viewH = window.innerHeight;
      const viewW = window.innerWidth;

      for (let i = 0; i < elements.length; i++) {
        const el = elements[i];
        const r = el.getBoundingClientRect();
        // Only include visible elements inside or adjacent to current viewport
        if (r.width > 0 && r.height > 0 && r.bottom > -20 && r.top < viewH + 20 && r.right > -20 && r.left < viewW + 20) {
          rects.push({
            left: r.left - 1,
            top: r.top - 1,
            width: r.width + 2,
            height: r.height + 2
          });
        }
      }
      occlusionRects = rects;
    };

    updateOcclusionRects();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      updateOcclusionRects();
    };

    const handleMouseMove = (e) => {
      const dx = e.clientX - mouseRef.current.lastX;
      const dy = e.clientY - mouseRef.current.lastY;
      mouseRef.current.vx = dx * 0.05;
      mouseRef.current.vy = dy * 0.05;
      mouseRef.current.lastX = e.clientX;
      mouseRef.current.lastY = e.clientY;
      mouseRef.current.targetX = (e.clientX - width / 2) * 0.02;
      mouseRef.current.targetY = (e.clientY - height / 2) * 0.02;
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      scrollRef.current.velocity = (currentY - scrollRef.current.lastY) * 0.12;
      scrollRef.current.lastY = currentY;
      updateOcclusionRects();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Golden Sparkle Dust Particles — Distributed across the full viewport
    const sparkleCount = isMobile ? 35 : 70;
    const sparkles = Array.from({ length: sparkleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(Math.random() * 0.45 + 0.12),
      radius: Math.random() * 1.8 + 0.9,
      baseOpacity: Math.random() * 0.35 + 0.25,
      pulseSpeed: Math.random() * 0.03 + 0.015,
      pulsePhase: Math.random() * Math.PI * 2,
      isStar: Math.random() > 0.65,
      color: Math.random() > 0.4 ? 'rgba(235, 195, 100, ' : 'rgba(255, 230, 160, '
    }));

    // Floating Royal Rose, Champagne & Zari Gold Petals — Distributed across the full viewport
    const petalCount = isMobile ? 12 : 24;
    const petals = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: Math.random() * 0.65 + 0.35,
      size: Math.random() * 5 + 4.5,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.018,
      tilt: Math.random() * Math.PI,
      tiltSpeed: Math.random() * 0.02 + 0.01,
      opacity: Math.random() * 0.3 + 0.35,
      paletteType: Math.random() > 0.5 ? 'champagne' : (Math.random() > 0.5 ? 'rose' : 'gold')
    }));

    let tick = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      tick++;

      // Periodically refresh occlusion bounding boxes to stay synced with any DOM changes
      if (tick % 24 === 0) {
        updateOcclusionRects();
      }

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;
      mouseRef.current.vx *= 0.92;
      mouseRef.current.vy *= 0.92;
      scrollRef.current.velocity *= 0.92;

      // 1. RENDER GOLD SPARKLE DUST
      sparkles.forEach((p) => {
        p.y += p.vy - scrollRef.current.velocity * 0.22;
        p.x += p.vx + mouseRef.current.vx * 0.03;

        // Vertical wrapping across viewport
        if (p.y < -15) {
          p.y = height + 15;
          p.x = Math.random() * width;
        } else if (p.y > height + 15) {
          p.y = -15;
          p.x = Math.random() * width;
        }

        // Horizontal wrapping across full width
        if (p.x < -15) p.x = width + 15;
        if (p.x > width + 15) p.x = -15;

        const currentOpacity = p.baseOpacity + Math.sin(tick * p.pulseSpeed + p.pulsePhase) * 0.2;
        const radius = p.radius + Math.sin(tick * p.pulseSpeed) * 0.35;

        ctx.save();
        if (p.isStar) {
          // Subtle 4-point diamond star sparkle
          ctx.translate(p.x, p.y);
          ctx.beginPath();
          ctx.moveTo(0, -radius * 2);
          ctx.quadraticCurveTo(0, 0, radius * 2, 0);
          ctx.quadraticCurveTo(0, 0, 0, radius * 2);
          ctx.quadraticCurveTo(0, 0, -radius * 2, 0);
          ctx.quadraticCurveTo(0, 0, 0, -radius * 2);
          ctx.fillStyle = `${p.color}${Math.max(0.08, currentOpacity)})`;
          ctx.shadowBlur = 6;
          ctx.shadowColor = 'rgba(212, 175, 55, 0.6)';
          ctx.fill();
        } else {
          // Circular gold dust sparkle
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.8, radius), 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${Math.max(0.08, currentOpacity)})`;
          ctx.shadowBlur = 6;
          ctx.shadowColor = 'rgba(212, 175, 55, 0.6)';
          ctx.fill();
        }
        ctx.restore();
      });

      // 2. RENDER FLOATING ROYAL PETALS
      petals.forEach((pt) => {
        pt.y += pt.vy + scrollRef.current.velocity * 0.16;
        pt.x += pt.vx + Math.sin(pt.y * 0.007 + pt.rotation) * 0.45 + mouseRef.current.vx * 0.05;
        pt.rotation += pt.rotationSpeed;
        pt.tilt += pt.tiltSpeed;

        // Vertical wrapping across viewport
        if (pt.y > height + 25) {
          pt.y = -25;
          pt.x = Math.random() * width;
        } else if (pt.y < -25) {
          pt.y = height + 25;
          pt.x = Math.random() * width;
        }

        // Horizontal wrapping across full width
        if (pt.x < -25) pt.x = width + 25;
        if (pt.x > width + 25) pt.x = -25;

        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rotation);
        
        const scaleX = Math.cos(pt.tilt);
        ctx.scale(scaleX, 1);

        ctx.beginPath();
        ctx.ellipse(0, 0, pt.size * 1.1, pt.size * 0.55, Math.PI / 4, 0, Math.PI * 2);

        if (pt.paletteType === 'rose') {
          const grad = ctx.createLinearGradient(-pt.size, -pt.size, pt.size, pt.size);
          grad.addColorStop(0, `rgba(180, 45, 60, ${pt.opacity * 0.8})`);
          grad.addColorStop(1, `rgba(220, 110, 125, ${pt.opacity * 0.4})`);
          ctx.fillStyle = grad;
        } else if (pt.paletteType === 'gold') {
          const grad = ctx.createLinearGradient(-pt.size, -pt.size, pt.size, pt.size);
          grad.addColorStop(0, `rgba(225, 180, 60, ${pt.opacity * 0.85})`);
          grad.addColorStop(1, `rgba(255, 225, 140, ${pt.opacity * 0.45})`);
          ctx.fillStyle = grad;
        } else {
          const grad = ctx.createLinearGradient(-pt.size, -pt.size, pt.size, pt.size);
          grad.addColorStop(0, `rgba(245, 230, 205, ${pt.opacity * 0.75})`);
          grad.addColorStop(1, `rgba(215, 185, 135, ${pt.opacity * 0.35})`);
          ctx.fillStyle = grad;
        }

        ctx.fill();
        ctx.restore();
      });

      // 3. REAL-TIME FOREGROUND OCCLUSION MASK
      // Clear all coordinates containing product images and foreground information
      // so particles and petals float strictly BEHIND them in the background space.
      for (let i = 0; i < occlusionRects.length; i++) {
        const r = occlusionRects[i];
        ctx.clearRect(r.left, r.top, r.width, r.height);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [pageContext, enabled]);

  if (!enabled) return null;

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-10 transition-opacity duration-700 overflow-hidden"
      style={{ opacity: enabled ? 1 : 0 }}
      aria-hidden="true"
    >
      {/* Background Canvas: Full-bleed palace atmosphere with real-time foreground occlusion */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Subtle Outer Boundary Golden Vignette */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 120px rgba(212, 175, 55, 0.05)',
        }}
      />
    </div>
  );
}
