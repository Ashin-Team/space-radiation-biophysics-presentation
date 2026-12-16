import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import * as THREE from 'three';

export interface ThreeSceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  width: number;
  height: number;
}

export interface ThreeSceneController {
  updateCue: (cue: number) => void;
  updateTheme?: (theme: 'dark' | 'light') => void;
  renderFrame: (elapsedSec: number) => void;
  dispose: () => void;
}

interface ThreeStageProps {
  cue: number;
  reducedMotion: boolean;
  theme?: 'dark' | 'light';
  setupScene: (ctx: ThreeSceneContext) => ThreeSceneController;
  fallback: ReactNode;
  ariaLabel: string;
  className?: string;
}

function isWebGlDisabledByQuery(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  return params.get('nowebgl') === '1' || params.get('webgl') === '0';
}

/**
 * Single-renderer managed WebGL host.
 * Mounts only for the active 3D slide, caps DPR to 2, pauses when hidden/reduced-motion,
 * cleans up GPU resources on unmount, and renders a matched static SVG fallback when WebGL is disabled.
 */
export function ThreeStage({
  cue,
  reducedMotion,
  theme = 'dark',
  setupScene,
  fallback,
  ariaLabel,
  className = '',
}: ThreeStageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<ThreeSceneController | null>(null);
  const startTimeRef = useRef<number>(0);
  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(() => isWebGlDisabledByQuery());

  useEffect(() => {
    if (isWebGlDisabledByQuery()) {
      setWebglFailed(true);
      setWebglReady(false);
      return;
    }

    const host = hostRef.current;
    if (!host) return;

    const width = Math.max(host.clientWidth || 960, 320);
    const height = Math.max(host.clientHeight || 540, 240);

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'default',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const gl = renderer.getContext();
    if (!gl) {
      renderer.dispose();
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-label', ariaLabel);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 200);

    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const controller = setupScene({ scene, camera, renderer, width, height });
    controllerRef.current = controller;
    startTimeRef.current = performance.now();
    controller.updateCue(cue);
    controller.updateTheme?.(theme);
    controller.renderFrame(0);
    setWebglReady(true);

    let rafId = 0;
    const startTime = startTimeRef.current;

    const loop = (now: number) => {
      if (document.hidden || reducedMotion) {
        controller.renderFrame((now - startTime) * 0.001);
        return;
      }
      controller.renderFrame((now - startTime) * 0.001);
      rafId = window.requestAnimationFrame(loop);
    };

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    const onVisibility = () => {
      if (!document.hidden && !reducedMotion) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const onResize = () => {
      if (!host || !renderer) return;
      const w = Math.max(host.clientWidth || width, 320);
      const h = Math.max(host.clientHeight || height, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      controller.renderFrame((performance.now() - startTime) * 0.001);
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      controller.dispose();
      controllerRef.current = null;
      renderer?.dispose();
      if (renderer?.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
      setWebglReady(false);
    };
  }, [setupScene, reducedMotion, ariaLabel]);

  useEffect(() => {
    if (controllerRef.current) {
      controllerRef.current.updateCue(cue);
      const elapsedSec = startTimeRef.current ? (performance.now() - startTimeRef.current) * 0.001 : 0;
      controllerRef.current.renderFrame(elapsedSec);
    }
  }, [cue]);

  useEffect(() => {
    if (controllerRef.current) {
      controllerRef.current.updateTheme?.(theme);
      const elapsedSec = startTimeRef.current ? (performance.now() - startTimeRef.current) * 0.001 : 0;
      controllerRef.current.renderFrame(elapsedSec);
    }
  }, [theme]);

  return (
    <div
      className={className}
      style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}
    >
      {/* Always keep matched static SVG fallback when WebGL is disabled or before ready */}
      {!webglReady || webglFailed ? (
        <div
          data-testid="three-fallback"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        >
          {fallback}
        </div>
      ) : null}
      {!webglFailed ? (
        <div
          ref={hostRef}
          data-testid="three-canvas-host"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            opacity: webglReady ? 1 : 0,
          }}
        />
      ) : null}
    </div>
  );
}
