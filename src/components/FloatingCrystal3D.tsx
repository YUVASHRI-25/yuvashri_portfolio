import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { detectWebGLCapabilities, prefersReducedMotion } from '../utils/webgl';

const LazyFloatingCrystalCanvas = lazy(() => import('./FloatingCrystalCanvas'));

class CrystalErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function CrystalFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg viewBox="0 0 180 180" className="h-36 w-36" fill="none">
        <polygon
          points="90,18 152,90 90,162 28,90"
          stroke="#22D3EE"
          strokeWidth="1.2"
          strokeOpacity="0.6"
          fill="#2563EB"
          fillOpacity="0.14"
        />
        <polygon
          points="90,38 132,90 90,142 48,90"
          stroke="#8B5CF6"
          strokeWidth="1"
          strokeOpacity="0.7"
        />
        <ellipse
          cx="90"
          cy="90"
          rx="72"
          ry="24"
          transform="rotate(-24 90 90)"
          stroke="#22D3EE"
          strokeOpacity="0.45"
        />
      </svg>
    </div>
  );
}

export default function FloatingCrystal3D() {
  const ref = useRef<HTMLDivElement>(null);
  const pointerOffset = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  const capabilities = detectWebGLCapabilities();
  const reducedMotion = prefersReducedMotion();
  const canRender3D = capabilities.supported && !contextLost && !reducedMotion;

  useEffect(() => {
    const el = ref.current;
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
    pointerOffset.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerOffset.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerOffset.current.x = 0;
        pointerOffset.current.y = 0;
      }}
      className="h-52 w-full"
    >
      {canRender3D ? (
        <CrystalErrorBoundary fallback={<CrystalFallback />}>
          <Suspense fallback={<CrystalFallback />}>
            <LazyFloatingCrystalCanvas
              inView={inView}
              isSoftwareGl={capabilities.isSoftwareGl}
              pointerOffset={pointerOffset}
              onContextLost={() => setContextLost(true)}
            />
          </Suspense>
        </CrystalErrorBoundary>
      ) : (
        <CrystalFallback />
      )}
    </div>
  );
}
