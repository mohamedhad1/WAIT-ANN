import { Component, Suspense, useRef } from 'react';
import type { ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { useInViewActive, useReducedMotionPref, useWebGLSupport } from '../../hooks/usePresentation';

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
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

interface SceneShellProps {
  children: ReactNode;
  fallback: ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
}

export function SceneShell({
  children,
  fallback,
  cameraPosition = [4.2, 2.2, 4.8],
  fov = 40,
  className = 'h-full w-full',
}: SceneShellProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglSupported = useWebGLSupport();
  const reducedMotion = useReducedMotionPref();
  const isActive = useInViewActive(containerRef, '300px 0px');

  if (!webglSupported) {
    return <div className={className}>{fallback}</div>;
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <CanvasErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: cameraPosition, fov, near: 0.1, far: 100 }}
            frameloop={isActive ? (reducedMotion ? 'demand' : 'always') : 'never'}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            {children}
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
}

export function TechnicalSvgFallback({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-[#E9EDF2] bg-[#F7F8FA] p-6 text-center bg-tech-grid-fine">
      <svg
        viewBox="0 0 240 140"
        className="mb-4 h-32 w-56"
        fill="none"
        strokeWidth="1.8"
      >
        <rect x="45" y="34" width="110" height="72" rx="10" stroke="#20252B" fill="#E9EDF2" />
        <circle cx="100" cy="70" r="24" stroke="#1677FF" />
        <circle cx="100" cy="70" r="10" stroke="#FF8A00" />
        <line x1="155" y1="70" x2="195" y2="70" strokeWidth="4.5" stroke="#20252B" />
        <path d="M20 118 H220" stroke="#CBD5E1" strokeDasharray="4 4" />
        <path d="M20 26 Q70 8 120 26 T220 26" stroke="#FF8A00" />
      </svg>
      <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#20252B]">
        {title}
      </div>
      <div className="mt-1 text-xs text-[#52606D]">{subtitle}</div>
    </div>
  );
}
