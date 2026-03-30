"use client";

import { useCallback, useEffect, useRef } from "react";
import createGlobe from "cobe";

interface PolaroidMarker {
  id: string;
  location: [number, number];
  image: string;
  caption: string;
  rotate: number;
  href?: string;
}

interface GlobePolaroidsProps {
  markers?: PolaroidMarker[];
  className?: string;
  speed?: number;
}

const defaultMarkers: PolaroidMarker[] = [
  {
    id: "amur-leopard",
    location: [43.0, 131.0],
    image: "https://images.unsplash.com/photo-1544985361-b420d7a77043?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    caption: "Amur Leopard",
    rotate: -6,
    href: "https://www.worldwildlife.org/species/amur-leopard",
  },
  {
    id: "javan-rhino",
    location: [-6.7, 105.3],
    image: "https://images.unsplash.com/photo-1711709377447-a4c63ce1bcbc?q=80&w=1036&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    caption: "Javan Rhino",
    rotate: 5,
    href: "https://www.worldwildlife.org/species/javan-rhino",
  },
  {
    id: "mountain-gorilla",
    location: [-1.4, 29.6],
    image: "https://images.unsplash.com/photo-1659564044412-1df66e6157b9?q=80&w=1073&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    caption: "Mountain Gorilla",
    rotate: -4,
    href: "https://www.worldwildlife.org/species/mountain-gorilla",
  },
  {
    id: "hawksbill-turtle",
    location: [14.6, -61.0],
    image: "https://plus.unsplash.com/premium_photo-1661835046900-6879a4a59391?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    caption: "Hawksbill Turtle",
    rotate: 6,
    href: "https://www.worldwildlife.org/species/hawksbill-turtle",
  },
  {
    id: "sumatran-orangutan",
    location: [0.8, 101.3],
    image: "https://plus.unsplash.com/premium_photo-1664302786753-f913d82b7400?q=80&w=1174&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    caption: "Sumatran Orangutan",
    rotate: -3,
    href: "https://www.worldwildlife.org/species/sumatran-orangutan",
  },
  {
    id: "forest-elephant",
    location: [0.7, 15.3],
    image: "https://images.unsplash.com/photo-1586081173330-9d0dd2d9b82b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Zm9ycmVzdCUyMGVsZXBoYW50fGVufDB8fDB8fHww",
    caption: "Forest Elephant",
    rotate: 4,
    href: "https://www.worldwildlife.org/species/african-forest-elephant",
  },
];

export function GlobePolaroids({
  markers = defaultMarkers,
  className = "",
  speed = 0.003,
}: GlobePolaroidsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<{ x: number; y: number } | null>(null);
  const dragOffset = useRef({ phi: 0, theta: 0 });
  const phiOffsetRef = useRef(0);
  const thetaOffsetRef = useRef(0);
  const isPausedRef = useRef(false);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    pointerInteracting.current = { x: e.clientX, y: e.clientY };
    if (canvasRef.current) {
      canvasRef.current.style.cursor = "grabbing";
    }
    isPausedRef.current = true;
  }, []);

  const handlePointerUp = useCallback(() => {
    if (pointerInteracting.current !== null) {
      phiOffsetRef.current += dragOffset.current.phi;
      thetaOffsetRef.current += dragOffset.current.theta;
      dragOffset.current = { phi: 0, theta: 0 };
    }
    pointerInteracting.current = null;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = "grab";
    }
    isPausedRef.current = false;
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (pointerInteracting.current !== null) {
        dragOffset.current = {
          phi: (e.clientX - pointerInteracting.current.x) / 300,
          theta: (e.clientY - pointerInteracting.current.y) / 1000,
        };
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [handlePointerUp]);

  useEffect(() => {
    if (!canvasRef.current) {
      return;
    }

    const canvas = canvasRef.current;
    let globe: ReturnType<typeof createGlobe> | null = null;
    let animationId = 0;
    let phi = 0;
    let resizeObserver: ResizeObserver | null = null;

    const init = () => {
      const width = canvas.offsetWidth;
      if (width === 0 || globe) {
        return;
      }

      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width,
        height: width,
        phi: 0,
        theta: 0.2,
        dark: 0,
        diffuse: 1.5,
        mapSamples: 16000,
        mapBrightness: 9,
        baseColor: [1, 1, 1],
        markerColor: [0.4, 0.6, 0.9],
        glowColor: [0.94, 0.93, 0.91],
        markerElevation: 0,
        markers: markers.map((m) => ({ location: m.location, size: 0.02, id: m.id })),
        arcs: [],
        arcColor: [0.5, 0.7, 1],
        arcWidth: 0.5,
        arcHeight: 0.25,
        opacity: 0.7,
      });

      const animate = () => {
        if (!isPausedRef.current) {
          phi += speed;
        }

        globe?.update({
          phi: phi + phiOffsetRef.current + dragOffset.current.phi,
          theta: 0.2 + thetaOffsetRef.current + dragOffset.current.theta,
        });

        animationId = requestAnimationFrame(animate);
      };

      animate();
      setTimeout(() => {
        canvas.style.opacity = "1";
      });
    };

    if (canvas.offsetWidth > 0) {
      init();
    } else {
      resizeObserver = new ResizeObserver((entries) => {
        if (entries[0]?.contentRect.width > 0) {
          resizeObserver?.disconnect();
          init();
        }
      });
      resizeObserver.observe(canvas);
    }

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      resizeObserver?.disconnect();
      globe?.destroy();
    };
  }, [markers, speed]);

  return (
    <div className={`relative aspect-square select-none ${className}`}>
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        style={{
          width: "100%",
          height: "100%",
          cursor: "grab",
          opacity: 0,
          transition: "opacity 1.2s ease",
          borderRadius: "50%",
          touchAction: "none",
        }}
      />
      {markers.map((m) => (
        <a
          key={m.id}
          href={m.href ?? m.image}
          target="_blank"
          rel="noreferrer"
          aria-label={m.caption}
          style={{
            position: "absolute",
            positionAnchor: `--cobe-${m.id}`,
            bottom: "anchor(top)",
            left: "anchor(center)",
            marginBottom: 8,
            background: "#fff",
            padding: "6px 6px 24px",
            borderRadius: 10,
            boxShadow: "0 2px 8px rgba(0,0,0,0.15), 0 1px 2px rgba(0,0,0,0.1)",
            transform: `translate(-50%, 0) rotate(${m.rotate}deg)`,
            textDecoration: "none",
            pointerEvents: "auto",
            opacity: `var(--cobe-visible-${m.id}, 0)`,
            filter: `blur(calc((1 - var(--cobe-visible-${m.id}, 0)) * 8px))`,
            transition: "opacity 0.3s, filter 0.3s",
          }}
        >
          <img
            src={m.image}
            alt={m.caption}
            style={{ display: "block", width: 64, height: 64, objectFit: "cover" }}
          />
          <span
            style={{
              position: "absolute",
              bottom: 6,
              left: 0,
              right: 0,
              textAlign: "center",
              fontFamily: "system-ui, sans-serif",
              fontSize: "0.55rem",
              color: "#333",
              letterSpacing: "0.02em",
            }}
          >
            {m.caption}
          </span>
        </a>
      ))}
    </div>
  );
}