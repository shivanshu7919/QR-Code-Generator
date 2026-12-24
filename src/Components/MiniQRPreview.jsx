import React, { useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';

function MiniQRPreview({ preset, size = 68 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const s = preset.settings;

    const dotsOptions = {
      type: s.dotStyle || 'rounded',
      ...(s.useDotGradient
        ? {
            gradient: {
              type: s.gradientType || 'linear',
              rotation: ((s.gradientRotation || 45) * Math.PI) / 180,
              colorStops: [
                { offset: 0, color: s.qrColor },
                { offset: 1, color: s.qrColor2 },
              ],
            },
          }
        : {
            color: s.qrColor,
          }),
    };

    const cornersSquareOptions = {
      type: s.cornerSquareStyle || 'extra-rounded',
      color: s.cornerSquareColor || s.qrColor,
    };

    const cornersDotOptions = {
      type: s.cornerDotStyle || 'dot',
      color: s.cornerDotColor || s.qrColor2 || s.qrColor,
    };

    const backgroundOptions = {
      color: s.bgColor || '#ffffff',
    };

    const qr = new QRCodeStyling({
      width: size,
      height: size,
      type: 'svg',
      shape: s.qrShape || 'square',
      data: 'https://qrstudio.pro',
      margin: 2,
      dotsOptions,
      cornersSquareOptions,
      cornersDotOptions,
      backgroundOptions,
    });

    containerRef.current.innerHTML = '';
    qr.append(containerRef.current);
  }, [preset, size]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center pointer-events-none overflow-hidden"
    />
  );
}

export default MiniQRPreview;
