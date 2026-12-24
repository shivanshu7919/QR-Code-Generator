import React, { useContext, useEffect, useRef, useState, useCallback } from 'react';
import QRContext from '../context/QRContext';
import QRCodeStyling from 'qr-code-styling';
import {
  IconDownload,
  IconCopy,
  IconCheck,
  IconCamera,
  IconShieldCheck,
  IconSparkles,
} from './Icons';

function PreviewPanel() {
  const {
    word,
    dotStyle,
    qrShape,
    useDotGradient,
    qrColor,
    qrColor2,
    gradientType,
    gradientRotation,
    customCornerColors,
    cornerSquareStyle,
    cornerSquareColor,
    cornerDotStyle,
    cornerDotColor,
    bgColor,
    transparentBg,
    margin,
    logoSize,
    logoMargin,
    hideBackgroundDots,
    processedLogoUrl,
    frameStyle,
    frameText,
    frameSubtext,
    frameBgColor,
    frameTextColor,
    errorCorrectionLevel,
    exportSize,
    setExportSize,
    previewSize,
  } = useContext(QRContext);

  const qrContainerRef = useRef(null);
  const qrCodeInstanceRef = useRef(null);
  const frameCardRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  // Initialize and update QRCodeStyling instance
  useEffect(() => {
    const container = qrContainerRef.current;
    if (!container) return;

    if (!word) {
      container.innerHTML = '';
      qrCodeInstanceRef.current = null;
      return;
    }

    // Build dots gradient or solid color
    const dotsOptions = {
      type: dotStyle,
      ...(useDotGradient
        ? {
            gradient: {
              type: gradientType,
              rotation: (gradientRotation * Math.PI) / 180,
              colorStops: [
                { offset: 0, color: qrColor },
                { offset: 1, color: qrColor2 },
              ],
            },
          }
        : {
            color: qrColor,
          }),
    };

    // Build corners square options
    const cornersSquareOptions = {
      type: cornerSquareStyle,
      color: customCornerColors ? cornerSquareColor : qrColor,
    };

    // Build corners dot options
    const cornersDotOptions = {
      type: cornerDotStyle,
      color: customCornerColors ? cornerDotColor : (useDotGradient ? qrColor2 : qrColor),
    };

    // Background color
    const backgroundOptions = {
      color: transparentBg
        ? 'rgba(0,0,0,0)'
        : bgColor.startsWith('#')
        ? bgColor
        : `#${bgColor}`,
    };

    const options = {
      width: previewSize,
      height: previewSize,
      type: 'svg',
      shape: qrShape,
      data: word,
      margin: margin,
      qrOptions: {
        errorCorrectionLevel: errorCorrectionLevel,
      },
      dotsOptions,
      cornersSquareOptions,
      cornersDotOptions,
      backgroundOptions,
      ...(processedLogoUrl && {
        image: processedLogoUrl,
        imageOptions: {
          hideBackgroundDots: hideBackgroundDots,
          imageSize: logoSize,
          margin: logoMargin,
          crossOrigin: 'anonymous',
          saveAsBlob: true,
        },
      }),
    };

    const qrCode = new QRCodeStyling(options);
    container.innerHTML = '';
    qrCode.append(container);
    qrCodeInstanceRef.current = qrCode;
  }, [
    word,
    dotStyle,
    qrShape,
    useDotGradient,
    qrColor,
    qrColor2,
    gradientType,
    gradientRotation,
    customCornerColors,
    cornerSquareStyle,
    cornerSquareColor,
    cornerDotStyle,
    cornerDotColor,
    bgColor,
    transparentBg,
    margin,
    logoSize,
    logoMargin,
    hideBackgroundDots,
    processedLogoUrl,
    errorCorrectionLevel,
    previewSize,
  ]);

  // Helper to create high-res instance for download
  const createExportInstance = useCallback((targetSize) => {
    const dotsOptions = {
      type: dotStyle,
      ...(useDotGradient
        ? {
            gradient: {
              type: gradientType,
              rotation: (gradientRotation * Math.PI) / 180,
              colorStops: [
                { offset: 0, color: qrColor },
                { offset: 1, color: qrColor2 },
              ],
            },
          }
        : {
            color: qrColor,
          }),
    };

    const cornersSquareOptions = {
      type: cornerSquareStyle,
      color: customCornerColors ? cornerSquareColor : qrColor,
    };

    const cornersDotOptions = {
      type: cornerDotStyle,
      color: customCornerColors ? cornerDotColor : (useDotGradient ? qrColor2 : qrColor),
    };

    const backgroundOptions = {
      color: transparentBg
        ? 'rgba(0,0,0,0)'
        : bgColor.startsWith('#')
        ? bgColor
        : `#${bgColor}`,
    };

    return new QRCodeStyling({
      width: targetSize,
      height: targetSize,
      type: 'canvas',
      shape: qrShape,
      data: word,
      margin: margin * (targetSize / previewSize),
      qrOptions: {
        errorCorrectionLevel: errorCorrectionLevel,
      },
      dotsOptions,
      cornersSquareOptions,
      cornersDotOptions,
      backgroundOptions,
      ...(processedLogoUrl && {
        image: processedLogoUrl,
        imageOptions: {
          hideBackgroundDots: hideBackgroundDots,
          imageSize: logoSize,
          margin: logoMargin * (targetSize / previewSize),
          crossOrigin: 'anonymous',
          saveAsBlob: true,
        },
      }),
    });
  }, [
    dotStyle,
    qrShape,
    useDotGradient,
    qrColor,
    qrColor2,
    gradientType,
    gradientRotation,
    customCornerColors,
    cornerSquareStyle,
    cornerSquareColor,
    cornerDotStyle,
    cornerDotColor,
    bgColor,
    transparentBg,
    margin,
    logoSize,
    logoMargin,
    hideBackgroundDots,
    processedLogoUrl,
    errorCorrectionLevel,
    previewSize,
    word,
  ]);

  // Download raw QR code as PNG
  const handleDownloadPNG = async () => {
    if (!qrCodeInstanceRef.current) return;
    setDownloading(true);
    try {
      const exportInstance = createExportInstance(exportSize);
      await exportInstance.download({
        name: `qr-code-${Date.now()}`,
        extension: 'png',
      });
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(false);
    }
  };

  // Download raw QR code as SVG
  const handleDownloadSVG = async () => {
    if (!qrCodeInstanceRef.current) return;
    try {
      await qrCodeInstanceRef.current.download({
        name: `qr-code-${Date.now()}`,
        extension: 'svg',
      });
    } catch (err) {
      console.error(err);
    }
  };

  // Download with Frame Card Rendered
  const handleDownloadFramed = async () => {
    if (!qrCodeInstanceRef.current) return;
    setDownloading(true);
    try {
      const exportInstance = createExportInstance(1200);
      const rawBlob = await exportInstance.getRawData('png');
      if (!rawBlob) return;

      const qrImgUrl = URL.createObjectURL(rawBlob);
      const qrImg = new Image();

      qrImg.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        const qrW = 1200;
        const qrH = 1200;
        let padX = 100;
        let padTop = 100;
        let padBottom = 220;

        if (frameStyle === 'badge-bottom') {
          padBottom = 240;
        } else if (frameStyle === 'banner-top') {
          padTop = 220;
          padBottom = 100;
        } else if (frameStyle === 'polaroid' || frameStyle === 'sketch-card') {
          padTop = 90;
          padX = 90;
          padBottom = 260;
        }

        const totalW = qrW + padX * 2;
        const totalH = qrH + padTop + padBottom;

        canvas.width = totalW;
        canvas.height = totalH;

        // Draw card background
        if (frameStyle === 'sketch-card') {
          ctx.fillStyle = '#fdfbf7';
        } else if (frameStyle === 'polaroid') {
          ctx.fillStyle = '#ffffff';
        } else {
          ctx.fillStyle = frameBgColor || '#ea580c';
        }

        if (ctx.roundRect) {
          ctx.beginPath();
          ctx.roundRect(0, 0, totalW, totalH, 48);
          ctx.fill();
        } else {
          ctx.fillRect(0, 0, totalW, totalH);
        }

        // Draw dashed sketch border if sketch-card
        if (frameStyle === 'sketch-card') {
          ctx.save();
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 6;
          ctx.setLineDash([20, 14]);
          if (ctx.roundRect) {
            ctx.beginPath();
            ctx.roundRect(24, 24, totalW - 48, totalH - 48, 36);
            ctx.stroke();
          } else {
            ctx.strokeRect(24, 24, totalW - 48, totalH - 48);
          }
          ctx.restore();
        }

        // Draw QR code inside card
        ctx.drawImage(qrImg, padX, padTop, qrW, qrH);

        // Draw frame text
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (frameStyle === 'sketch-card') {
          ctx.fillStyle = '#334155';
          ctx.font = 'bold 48px sans-serif';
          ctx.fillText(frameText || '✎ SCAN WITH CAMERA', totalW / 2, padTop + qrH + 115);
        } else if (frameStyle === 'badge-bottom') {
          const pillW = 600;
          const pillH = 100;
          const pillX = totalW / 2 - pillW / 2;
          const pillY = padTop + qrH + 60;

          ctx.fillStyle = frameTextColor || '#ffffff';
          if (ctx.roundRect) {
            ctx.beginPath();
            ctx.roundRect(pillX, pillY, pillW, pillH, 50);
            ctx.fill();
          } else {
            ctx.fillRect(pillX, pillY, pillW, pillH);
          }

          ctx.fillStyle = frameBgColor || '#ea580c';
          ctx.font = 'bold 44px sans-serif';
          ctx.fillText(frameText || 'SCAN ME', totalW / 2, pillY + pillH / 2);
        } else if (frameStyle === 'banner-top') {
          ctx.fillStyle = frameTextColor || '#ffffff';
          ctx.font = 'bold 54px sans-serif';
          ctx.fillText(frameText || 'SCAN ME', totalW / 2, padTop / 2 + 10);
        } else if (frameStyle === 'polaroid') {
          ctx.fillStyle = '#1e293b';
          ctx.font = 'bold 48px sans-serif';
          ctx.fillText(frameText || 'SCAN ME', totalW / 2, padTop + qrH + 110);
        } else {
          ctx.fillStyle = frameTextColor || '#ffffff';
          ctx.font = 'bold 50px sans-serif';
          ctx.fillText(frameText || 'SCAN ME', totalW / 2, padTop + qrH + 90);
          if (frameSubtext) {
            ctx.font = 'normal 32px sans-serif';
            ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
            ctx.fillText(frameSubtext, totalW / 2, padTop + qrH + 155);
          }
        }

        const link = document.createElement('a');
        link.download = `framed-qr-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        URL.revokeObjectURL(qrImgUrl);
        setDownloading(false);
      };

      qrImg.src = qrImgUrl;
    } catch (err) {
      console.error(err);
      setDownloading(false);
    }
  };

  // Copy PNG to clipboard
  const handleCopy = async () => {
    try {
      const exportInstance = createExportInstance(1024);
      const rawBlob = await exportInstance.getRawData('png');
      if (rawBlob && navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': rawBlob }),
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  return (
    <div className="sticky top-20 space-y-4">
      {/* Main Preview Card */}
      <div className="relative rounded-3xl bg-white border border-slate-200/90 p-6 shadow-sm overflow-hidden">
        {/* Card Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Live Preview
            </span>
          </div>
          <span className="text-[11px] font-semibold text-slate-600 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200">
            {qrShape === 'circle' ? 'Radial Disc' : 'Square Matrix'}
          </span>
        </div>

        {/* Frame Presentation Container */}
        <div className="flex items-center justify-center py-2">
          <div
            ref={frameCardRef}
            className={`transition-all duration-300 flex flex-col items-center justify-center ${
              frameStyle === 'none'
                ? 'p-2'
                : frameStyle === 'sketch-card'
                ? 'p-6 pb-6 rounded-3xl bg-[#fdfbf7] border-2 border-dashed border-slate-300 shadow-md text-slate-800'
                : frameStyle === 'badge-bottom'
                ? 'p-5 pb-4 rounded-3xl shadow-md border border-slate-200/40'
                : frameStyle === 'banner-top'
                ? 'p-5 pt-4 rounded-3xl shadow-md border border-slate-200/40'
                : frameStyle === 'polaroid'
                ? 'p-5 pb-8 rounded-2xl bg-white text-slate-900 shadow-md border border-slate-200'
                : frameStyle === 'card'
                ? 'p-6 rounded-3xl shadow-md border border-slate-200/40'
                : 'p-4 pt-6 pb-6 rounded-[36px] border-4 border-slate-300 bg-white shadow-md'
            }`}
            style={{
              backgroundColor:
                frameStyle === 'none'
                  ? 'transparent'
                  : frameStyle === 'sketch-card'
                  ? '#fdfbf7'
                  : frameStyle === 'polaroid'
                  ? '#ffffff'
                  : frameBgColor || '#ea580c',
              color: frameStyle === 'sketch-card' ? '#334155' : (frameTextColor || '#ffffff'),
            }}
          >
            {/* Top Banner (if banner-top) */}
            {frameStyle === 'banner-top' && (
              <div className="w-full text-center pb-3 flex items-center justify-center gap-1.5 font-bold tracking-wide text-sm">
                <IconCamera className="w-4 h-4" />
                <span>{frameText || 'SCAN WITH CAMERA'}</span>
              </div>
            )}

            {/* Phone Notch (if phone) */}
            {frameStyle === 'phone' && (
              <div className="w-20 h-4 bg-slate-200 rounded-full mb-3 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-slate-400 mr-2" />
                <div className="w-6 h-1 rounded-full bg-slate-400" />
              </div>
            )}

            {/* QR Container */}
            <div
              className={`rounded-2xl transition-all duration-200 overflow-hidden flex items-center justify-center ${
                transparentBg ? 'bg-transparent' : 'shadow-2xs'
              }`}
            >
              <div ref={qrContainerRef} className="flex items-center justify-center" />
            </div>

            {/* Sketch-card caption */}
            {frameStyle === 'sketch-card' && (
              <div className="mt-4 text-center font-bold text-slate-700 text-sm tracking-wide flex items-center justify-center gap-1.5">
                <span>{frameText || '✎ SCAN WITH CAMERA'}</span>
              </div>
            )}

            {/* Bottom Badge (if badge-bottom) */}
            {frameStyle === 'badge-bottom' && (
              <div
                className="mt-3.5 px-5 py-2 rounded-full font-bold text-xs tracking-wider flex items-center gap-2 shadow-xs transition-transform hover:scale-105"
                style={{
                  backgroundColor: frameTextColor || '#ffffff',
                  color: frameBgColor || '#ea580c',
                }}
              >
                <IconCamera className="w-3.5 h-3.5" />
                <span>{frameText || 'SCAN ME'}</span>
              </div>
            )}

            {/* Polaroid caption */}
            {frameStyle === 'polaroid' && (
              <div className="mt-4 text-center font-bold text-slate-800 text-sm tracking-wide">
                {frameText || 'SCAN ME'}
              </div>
            )}

            {/* Modern Card caption */}
            {frameStyle === 'card' && (
              <div className="mt-4 text-center">
                <div className="font-bold text-sm tracking-wide">{frameText || 'SCAN ME'}</div>
                {frameSubtext && (
                  <div className="text-[11px] opacity-85 mt-0.5">{frameSubtext}</div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Scan Quality & Health Pills */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
            <IconShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Ready to Scan (Level H 30%)</span>
          </div>
          {processedLogoUrl && (
            <span className="text-[11px] text-orange-600 font-bold bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-200">
              Logo Active
            </span>
          )}
        </div>
      </div>

      {/* Resolution & Download Panel */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-sm space-y-4">
        {/* Resolution selector */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Export Resolution
            </label>
            <span className="text-xs font-mono font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">
              {exportSize} × {exportSize} px
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { size: 500, label: '500px' },
              { size: 1024, label: '1024px HD' },
              { size: 2048, label: '2K Print' },
              { size: 4096, label: '4K Ultra' },
            ].map((res) => (
              <button
                key={res.size}
                type="button"
                onClick={() => setExportSize(res.size)}
                className={`text-xs py-2 rounded-xl border text-center font-bold transition-all cursor-pointer ${
                  exportSize === res.size
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 border-orange-500 text-white shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {res.label}
              </button>
            ))}
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="space-y-2">
          {/* Main Download Button with Yellow, Orange, Green, and Blue Mixture */}
          <button
            onClick={handleDownloadPNG}
            disabled={downloading}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 via-emerald-500 to-blue-600 hover:opacity-95 text-white font-bold text-sm shadow-md shadow-orange-500/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
          >
            <IconDownload className="w-4 h-4" />
            <span>{downloading ? 'Rendering Image...' : 'Download Clean QR Code (PNG)'}</span>
          </button>

          {/* Framed Card Download if Frame is Active */}
          {frameStyle !== 'none' && (
            <button
              onClick={handleDownloadFramed}
              disabled={downloading}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 hover:bg-orange-100/70 border border-orange-300 text-orange-950 font-bold text-xs transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer shadow-2xs"
            >
              <IconSparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>Download Framed Card Graphic</span>
            </button>
          )}

          {/* Secondary Action Row */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={handleDownloadSVG}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold transition-all cursor-pointer"
            >
              <IconDownload className="w-3.5 h-3.5 text-blue-600" />
              <span>Vector SVG</span>
            </button>

            <button
              onClick={handleCopy}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                copied
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                  : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
              }`}
            >
              {copied ? <IconCheck className="w-3.5 h-3.5 text-emerald-600" /> : <IconCopy className="w-3.5 h-3.5 text-slate-600" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy to Clipboard'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PreviewPanel;
