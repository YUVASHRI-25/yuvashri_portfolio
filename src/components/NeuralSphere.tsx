import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { detectWebGLCapabilities, prefersReducedMotion } from '../utils/webgl';

const LazyNeuralSphereCanvas = lazy(() => import('./NeuralSphereCanvas'));

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function NeuralFallbackVisual() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-label="Neural Network Geometric Visual"
    >
      <svg
        viewBox="0 0 400 400"
        className="h-full max-h-[460px] w-full max-w-[460px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="neuralCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.35" />
            <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="155" fill="url(#neuralCore)" />
        <circle
          cx="200"
          cy="200"
          r="130"
          stroke="#2563EB"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="162"
          ry="62"
          transform="rotate(-24 200 200)"
          stroke="#22D3EE"
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="162"
          ry="62"
          transform="rotate(28 200 200)"
          stroke="#8B5CF6"
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        <g stroke="#22D3EE" strokeOpacity="0.28" strokeWidth="1">
          <line x1="200" y1="70" x2="115" y2="145" />
          <line x1="200" y1="70" x2="285" y2="145" />
          <line x1="115" y1="145" x2="285" y2="145" />
          <line x1="115" y1="145" x2="95" y2="235" />
          <line x1="285" y1="145" x2="305" y2="235" />
          <line x1="95" y1="235" x2="200" y2="330" />
          <line x1="305" y1="235" x2="200" y2="330" />
          <line x1="115" y1="145" x2="200" y2="200" />
          <line x1="285" y1="145" x2="200" y2="200" />
          <line x1="95" y1="235" x2="200" y2="200" />
          <line x1="305" y1="235" x2="200" y2="200" />
        </g>
        {[
          [200, 70, '#22D3EE'],
          [115, 145, '#8B5CF6'],
          [285, 145, '#2563EB'],
          [95, 235, '#22D3EE'],
          [305, 235, '#8B5CF6'],
          [200, 330, '#2563EB'],
          [200, 200, '#FFFFFF'],
        ].map(([cx, cy, fill], idx) => (
          <circle
            key={idx}
            cx={Number(cx)}
            cy={Number(cy)}
            r={idx === 6 ? 6 : 4}
            fill={String(fill)}
          />
        ))}
      </svg>
    </div>
  );
}

export default function NeuralSphere() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerOffset = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  const capabilities = detectWebGLCapabilities();
  const reducedMotion = prefersReducedMotion();
  const canRender3D = capabilities.supported && !contextLost && !reducedMotion;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerOffset.current.x = x;
    pointerOffset.current.y = y;
  };

  const handlePointerLeave = () => {
    pointerOffset.current.x = 0;
    pointerOffset.current.y = 0;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-[380px] w-full cursor-grab active:cursor-grabbing sm:h-[460px] lg:h-[560px]"
    >
      {/* Subtle radial depth behind the 3D sphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.16),rgba(139,92,246,0.09)_45%,transparent_72%)]"
      />

      {canRender3D ? (
        <CanvasErrorBoundary fallback={<NeuralFallbackVisual />}>
          <Suspense fallback={<NeuralFallbackVisual />}>
            <LazyNeuralSphereCanvas
              inView={inView}
              isSoftwareGl={capabilities.isSoftwareGl}
              pointerOffset={pointerOffset}
              onContextLost={() => setContextLost(true)}
            />
          </Suspense>
        </CanvasErrorBoundary>
      ) : (
        <NeuralFallbackVisual />
      )}

      <div className="pointer-events-none absolute bottom-2 right-4 text-xs tracking-wide text-slate-400">
        Drag to orbit · Move cursor to tilt
      </div>
    </div>
  );
}
