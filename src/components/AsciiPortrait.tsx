import { useEffect, useRef, useState } from 'react';

const glyphs = ' .,:;!+*=/\\|()[]{}<>?abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%@';

export function AsciiPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas) return;
    if (!context) {
      console.error('ASCII portrait could not initialize a 2D canvas context.');
      setFailed(true);
      return;
    }

    const image = new Image();
    image.src = '/images/humraz.webp';
    let frame = 0;
    let disposed = false;
    let cells: Array<{ x: number; y: number; char: string; alpha: number }> = [];
    let columns = 0;
    let rows = 0;
    let cellWidth = 0;
    let cellHeight = 0;
    let width = 0;
    let height = 0;
    let pointer: { x: number; y: number } | null = null;
    let offsets: Array<{ x: number; y: number }> = [];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const render = () => {
      if (disposed || !context || !canvas || !image.complete || !image.naturalWidth) return;
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      width = bounds.width;
      height = bounds.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.max(50, Math.min(112, Math.floor(width / 7.2)));
      rows = Math.max(42, Math.floor(height / 12.2));
      cellWidth = width / columns;
      cellHeight = height / rows;

      const buffer = document.createElement('canvas');
      buffer.width = columns;
      buffer.height = rows;
      const bufferContext = buffer.getContext('2d', { willReadFrequently: true });
      if (!bufferContext) return;

      const targetRatio = width / height;
      const cropHeight = image.height * 0.78;
      const cropWidth = Math.min(image.width, cropHeight * targetRatio);
      const sourceX = (image.width - cropWidth) / 2 + image.width * 0.015;
      const sourceY = (image.height - cropHeight) / 2;
      bufferContext.drawImage(
        image,
        sourceX,
        sourceY,
        cropWidth,
        cropHeight,
        0,
        0,
        columns,
        rows,
      );

      const pixels = bufferContext.getImageData(0, 0, columns, rows).data;
      cells = [];
      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const normalizedX = (column + 0.5) / columns;
          const normalizedY = (row + 0.5) / rows;
          const subjectHalfWidth = 0.3 + normalizedY * 0.22;
          if (Math.abs(normalizedX - 0.54) > subjectHalfWidth) continue;

          const index = (row * columns + column) * 4;
          const red = pixels[index];
          const green = pixels[index + 1];
          const blue = pixels[index + 2];
          const luminance = (red * 0.299 + green * 0.587 + blue * 0.114) / 255;
          const saturation = Math.max(red, green, blue) - Math.min(red, green, blue);
          if (luminance > 0.5 && saturation < 30) continue;

          const adjusted = Math.max(0, Math.min(1, (luminance - 0.08) / 0.86));
          const glyphIndex = Math.min(glyphs.length - 1, Math.floor(adjusted * glyphs.length));
          cells.push({
            x: column * cellWidth,
            y: row * cellHeight,
            char: glyphs[glyphIndex],
            alpha: 0.27 + adjusted * 0.7,
          });
        }
      }
      offsets = cells.map(() => ({ x: 0, y: 0 }));
      paint();
    };

    const paint = () => {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      context.font = `${Math.max(7, cellWidth * 0.92)}px "DM Mono", monospace`;
      context.textBaseline = 'top';
      context.fillStyle = '#e2d9ed';
      cells.forEach((cell, index) => {
        const offset = offsets[index];
        context.globalAlpha = cell.alpha;
        context.fillText(cell.char, cell.x + offset.x, cell.y + offset.y);
      });
      context.globalAlpha = 1;
    };

    const animate = () => {
      frame = 0;
      if (disposed) return;
      let moving = false;
      const radius = 56;
      cells.forEach((cell, index) => {
        const offset = offsets[index];
        let targetX = 0;
        let targetY = 0;
        if (pointer && !reducedMotion.matches) {
          const centerX = cell.x + cellWidth / 2;
          const centerY = cell.y + cellHeight / 2;
          const dx = centerX - pointer.x;
          const dy = centerY - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 0 && distance < radius) {
            const falloff = (1 - distance / radius) ** 2;
            const force = falloff * 2.8;
            targetX = (dx / distance) * force;
            targetY = (dy / distance) * force;
          }
        }
        offset.x += (targetX - offset.x) * 0.24;
        offset.y += (targetY - offset.y) * 0.24;
        if (Math.abs(offset.x) > 0.08 || Math.abs(offset.y) > 0.08) moving = true;
      });
      paint();
      if (moving) frame = requestAnimationFrame(animate);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(animate);
    };
    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      schedule();
    };
    const onPointerLeave = () => {
      pointer = null;
      schedule();
    };

    image.onload = render;
    image.onerror = () => {
      console.error('ASCII portrait could not load: /images/humraz.webp');
      setFailed(true);
    };
    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave, { passive: true });
    const observer = new ResizeObserver(render);
    observer.observe(canvas);
    if (image.complete && image.naturalWidth) render();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  if (failed) {
    return (
      <div className="portrait-fallback" role="img" aria-label="Portrait rendering unavailable">
        <span className="fallback-mark">MH</span>
        <span>PORTRAIT RENDERING UNAVAILABLE</span>
      </div>
    );
  }

  return (
    <canvas
      className="ascii-portrait"
      ref={canvasRef}
      role="img"
      aria-label="Interactive ASCII portrait of Muhammed Humraz H. Move a pointer nearby to gently disturb local characters."
    />
  );
}
