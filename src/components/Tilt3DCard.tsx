import React, { useEffect, useRef, useState } from 'react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  baseRotateX?: number;
  baseRotateY?: number;
  enableDeviceTilt?: boolean;
  onClick?: () => void;
}

export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  maxTilt = 10,
  baseRotateX = 0,
  baseRotateY = 0,
  enableDeviceTilt = false,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: baseRotateX, y: baseRotateY, scale: 1 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!enableDeviceTilt || reducedMotion) return;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const clampedGamma = Math.max(-25, Math.min(25, e.gamma));
      const clampedBeta = Math.max(-25, Math.min(25, e.beta - 40));
      const rotY = (clampedGamma / 25) * maxTilt;
      const rotX = -(clampedBeta / 25) * maxTilt;
      setTilt((prev) => ({
        ...prev,
        x: baseRotateX + rotX,
        y: baseRotateY + rotY,
      }));
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [enableDeviceTilt, reducedMotion, maxTilt, baseRotateX, baseRotateY]);

  const updateTiltFromClient = (clientX: number, clientY: number) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (clientX - rect.left) / rect.width; // 0..1
    const py = (clientY - rect.top) / rect.height; // 0..1
    const rotY = (px - 0.5) * 2 * maxTilt;
    const rotX = (0.5 - py) * 2 * maxTilt;
    setTilt({
      x: baseRotateX + rotX,
      y: baseRotateY + rotY,
      scale: 1.02,
    });
  };

  const resetTilt = () => {
    setTilt({ x: baseRotateX, y: baseRotateY, scale: 1 });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onPointerMove={(e) => updateTiltFromClient(e.clientX, e.clientY)}
      onTouchMove={(e) => {
        if (e.touches[0]) {
          updateTiltFromClient(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onPointerLeave={resetTilt}
      onTouchEnd={resetTilt}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(950px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(
              2
            )}deg) scale(${tilt.scale})`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={className}
    >
      {children}
    </div>
  );
};
