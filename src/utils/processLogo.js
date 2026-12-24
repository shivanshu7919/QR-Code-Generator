/**
 * Processes an input logo image (dataURL, blobURL, or SVG string)
 * and renders it with user-selected shapes, borders, backgrounds, padding,
 * shadows, and opacity onto an offscreen canvas.
 * 
 * Returns a high-res PNG data URL ready to embed inside QRCodeStyling.
 */

export async function processLogoImage({
  sourceUrl,
  shape = 'circle',
  bgColor = '#ffffff',
  padding = 10,
  border = true,
  borderWidth = 3,
  borderColor = '#3b82f6',
  shadow = 'none',
  opacity = 1.0,
}) {
  if (!sourceUrl) return '';

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const size = 512; // High-resolution canvas
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          resolve(sourceUrl);
          return;
        }

        // Leave margin for shadow and border
        const shadowMargin = shadow !== 'none' ? 36 : 8;
        const bWidth = border ? borderWidth * 3.5 : 0;
        const effectiveMargin = shadowMargin + bWidth / 2;

        const w = size - effectiveMargin * 2;
        const h = size - effectiveMargin * 2;
        const x = effectiveMargin;
        const y = effectiveMargin;
        const cx = size / 2;
        const cy = size / 2;
        const r = Math.min(w, h) / 2;

        ctx.clearRect(0, 0, size, size);

        // Function to create shape path
        const defineShapePath = () => {
          ctx.beginPath();
          if (shape === 'circle') {
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
          } else if (shape === 'rounded') {
            const rad = r * 0.45;
            if (ctx.roundRect) {
              ctx.roundRect(x, y, w, h, rad);
            } else {
              ctx.moveTo(x + rad, y);
              ctx.lineTo(x + w - rad, y);
              ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
              ctx.lineTo(x + w, y + h - rad);
              ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
              ctx.lineTo(x + rad, y + h);
              ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
              ctx.lineTo(x, y + rad);
              ctx.quadraticCurveTo(x, y, x + rad, y);
            }
          } else if (shape === 'square') {
            ctx.rect(x, y, w, h);
          } else if (shape === 'diamond') {
            ctx.moveTo(cx, y);
            ctx.lineTo(x + w, cy);
            ctx.lineTo(cx, y + h);
            ctx.lineTo(x, cy);
            ctx.closePath();
          } else if (shape === 'hexagon') {
            const sides = 6;
            for (let i = 0; i < sides; i++) {
              const angle = (i * 2 * Math.PI) / sides - Math.PI / 2;
              const px = cx + r * Math.cos(angle);
              const py = cy + r * Math.sin(angle);
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
          } else if (shape === 'badge') {
            // 8-point scalloped badge
            const points = 16;
            for (let i = 0; i < points; i++) {
              const radius = i % 2 === 0 ? r : r * 0.82;
              const angle = (i * 2 * Math.PI) / points - Math.PI / 2;
              const px = cx + radius * Math.cos(angle);
              const py = cy + radius * Math.sin(angle);
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
          } else {
            // 'none' - standard rectangle
            ctx.rect(x, y, w, h);
          }
        };

        // Draw Shadow first if enabled
        if (shadow !== 'none') {
          ctx.save();
          if (shadow === 'subtle') {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
            ctx.shadowBlur = 20;
            ctx.shadowOffsetY = 10;
          } else if (shadow === 'strong') {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
            ctx.shadowBlur = 35;
            ctx.shadowOffsetY = 15;
          } else if (shadow === 'glow') {
            ctx.shadowColor = borderColor || '#3b82f6';
            ctx.shadowBlur = 30;
            ctx.shadowOffsetY = 0;
          }
          defineShapePath();
          ctx.fillStyle = bgColor && bgColor !== 'transparent' ? bgColor : '#ffffff';
          ctx.fill();
          ctx.restore();
        }

        // Fill background
        ctx.save();
        defineShapePath();
        if (bgColor && bgColor !== 'transparent') {
          ctx.fillStyle = bgColor;
          ctx.fill();
        } else if (shape !== 'none') {
          // If shape is picked but bgColor is transparent, still give a crisp fill if not uncropped
          ctx.fillStyle = 'rgba(255, 255, 255, 0.01)';
          ctx.fill();
        }

        // Clip to shape and draw logo image inside
        ctx.save();
        defineShapePath();
        ctx.clip();

        // Calculate fitted image dimensions maintaining aspect ratio with padding
        const padPx = (padding / 100) * (Math.min(w, h) * 0.9);
        const innerW = w - padPx * 2;
        const innerH = h - padPx * 2;
        const innerX = x + padPx;
        const innerY = y + padPx;

        const imgAspect = img.naturalWidth / img.naturalHeight || 1;
        let drawW = innerW;
        let drawH = innerH;
        let drawX = innerX;
        let drawY = innerY;

        if (imgAspect > 1) {
          drawH = innerW / imgAspect;
          drawY = innerY + (innerH - drawH) / 2;
        } else {
          drawW = innerH * imgAspect;
          drawX = innerX + (innerW - drawW) / 2;
        }

        ctx.globalAlpha = Math.max(0.1, Math.min(1.0, opacity));
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
        ctx.restore(); // Exit clip

        // Draw Border
        if (border && bWidth > 0) {
          ctx.save();
          defineShapePath();
          ctx.lineWidth = bWidth;
          ctx.strokeStyle = borderColor;
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();

        const resultUrl = canvas.toDataURL('image/png');
        resolve(resultUrl);
      } catch (err) {
        console.error('Failed to process logo canvas:', err);
        resolve(sourceUrl);
      }
    };

    img.onerror = (err) => {
      console.warn('Failed to load image for canvas processing:', err);
      resolve(sourceUrl);
    };

    img.src = sourceUrl;
  });
}
