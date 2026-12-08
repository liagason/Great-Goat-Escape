/**
 * Hand-drawn pencil and colored-pencil drawing primitives matching Elemedu's notebook aesthetic.
 */

export const INK = '#23201e';
export const INK_SOFT = '#57534e';
export const PENCIL = '#524d47';
export const PENCIL_LIGHT = '#847e77';

export function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

export function sketchLine(ctx, x1, y1, x2, y2, seed = 1, wobble = 1.1) {
    const rand = mulberry32(seed);
    const dx = x2 - x1;
    const dy = y2 - y1;
    const mx = (x1 + x2) * 0.5 + (rand() - 0.5) * wobble * 2;
    const my = (y1 + y2) * 0.5 + (rand() - 0.5) * wobble * 2;
    ctx.beginPath();
    ctx.moveTo(x1 + (rand() - 0.5) * wobble * 0.55, y1 + (rand() - 0.5) * wobble * 0.55);
    ctx.quadraticCurveTo(mx, my, x2 + (rand() - 0.5) * wobble * 0.55, y2 + (rand() - 0.5) * wobble * 0.55);
    ctx.stroke();

    if (Math.hypot(dx, dy) > 16) {
        const mx2 = (x1 + x2) * 0.5 + (rand() - 0.5) * wobble * 2.1;
        const my2 = (y1 + y2) * 0.5 + (rand() - 0.5) * wobble * 2.1;
        ctx.save();
        ctx.globalAlpha *= 0.42;
        ctx.beginPath();
        ctx.moveTo(x1 + (rand() - 0.5) * wobble, y1 + (rand() - 0.5) * wobble);
        ctx.quadraticCurveTo(mx2, my2, x2 + (rand() - 0.5) * wobble, y2 + (rand() - 0.5) * wobble);
        ctx.stroke();
        ctx.restore();
    }
}

export function pencilHatchClip(ctx, minX, minY, maxX, maxY, color, seed = 1, spacing = 4.4, alpha = 0.36) {
    const rand = mulberry32(seed + 413);
    const w = maxX - minX;
    const h = maxY - minY;
    if (w <= 1 || h <= 1) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2;
    ctx.lineCap = 'round';
    const span = w + h;
    for (let d = -h; d <= span; d += spacing) {
        ctx.globalAlpha = alpha * (0.7 + rand() * 0.5);
        const x1 = minX + d + (rand() - 0.5) * 1.4;
        const y1 = maxY + (rand() - 0.5) * 1.2;
        const x2 = minX + d + h * 0.65 + (rand() - 0.5) * 1.4;
        const y2 = minY + (rand() - 0.5) * 1.2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }
    ctx.restore();
}

export function sketchPolygon(ctx, points, seed, fillStyle, strokeStyle = PENCIL, lineWidth = 1.7, wobble = 0.9, hatchColor = null) {
    if (points.length < 3) return;
    const tracePoly = () => {
        ctx.beginPath();
        ctx.moveTo(points[0][0], points[0][1]);
        for (let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i][0], points[i][1]);
        }
        ctx.closePath();
    };
    if (fillStyle) {
        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;
        for (const [px, py] of points) {
            if (px < minX) minX = px;
            if (py < minY) minY = py;
            if (px > maxX) maxX = px;
            if (py > maxY) maxY = py;
        }
        ctx.save();
        tracePoly();
        ctx.fillStyle = fillStyle;
        if (fillStyle !== '#ffffff') {
            ctx.globalAlpha *= 0.88;
        }
        ctx.fill();
        if (hatchColor || fillStyle !== '#ffffff') {
            ctx.clip();
            pencilHatchClip(ctx, minX - 2, minY - 2, maxX + 2, maxY + 2, hatchColor || fillStyle, seed, 4.2, hatchColor ? 0.34 : 0.42);
        }
        ctx.restore();
    }
    ctx.strokeStyle = strokeStyle === INK ? PENCIL : strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 0; i < points.length; i++) {
        const p1 = points[i];
        const p2 = points[(i + 1) % points.length];
        sketchLine(ctx, p1[0], p1[1], p2[0], p2[1], seed + i * 31, wobble);
    }
}

export function sketchEllipse(ctx, cx, cy, rx, ry, seed, fillStyle, strokeStyle = PENCIL, lineWidth = 1.65, wobble = 1.0, hatchColor = null) {
    const rand = mulberry32(seed);
    const steps = 20;
    const pts = [];
    for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const jitter = 1 + (rand() - 0.5) * (wobble / Math.max(10, Math.min(rx, ry))) * 1.3;
        pts.push([cx + Math.cos(a) * rx * jitter, cy + Math.sin(a) * ry * jitter]);
    }

    const traceLoop = (arr) => {
        ctx.beginPath();
        const last = arr[arr.length - 1];
        const first = arr[0];
        ctx.moveTo((last[0] + first[0]) * 0.5, (last[1] + first[1]) * 0.5);
        for (let i = 0; i < arr.length; i++) {
            const curr = arr[i];
            const next = arr[(i + 1) % arr.length];
            ctx.quadraticCurveTo(curr[0], curr[1], (curr[0] + next[0]) * 0.5, (curr[1] + next[1]) * 0.5);
        }
        ctx.closePath();
    };

    if (fillStyle) {
        ctx.save();
        traceLoop(pts);
        ctx.fillStyle = fillStyle;
        if (fillStyle !== '#ffffff') {
            ctx.globalAlpha *= 0.88;
        }
        ctx.fill();
        if (hatchColor || fillStyle !== '#ffffff') {
            ctx.clip();
            pencilHatchClip(ctx, cx - rx - 2, cy - ry - 2, cx + rx + 2, cy + ry + 2, hatchColor || fillStyle, seed, 4.0, hatchColor ? 0.34 : 0.4);
        }
        ctx.restore();
    }
    traceLoop(pts);
    ctx.strokeStyle = strokeStyle === INK ? PENCIL : strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.save();
    ctx.globalAlpha *= 0.3;
    ctx.lineWidth = Math.max(0.95, lineWidth * 0.65);
    const pts2 = pts.map(([x, y]) => [x + (rand() - 0.5) * wobble, y + (rand() - 0.5) * wobble]);
    traceLoop(pts2);
    ctx.stroke();
    ctx.restore();
}

export function sketchRoundedRect(ctx, x, y, w, h, r, seed, fillStyle, strokeStyle = PENCIL, lineWidth = 1.6, hatchColor = null) {
    const rad = Math.min(r, w * 0.5, h * 0.5);
    const trace = () => {
        ctx.beginPath();
        ctx.moveTo(x + rad, y);
        ctx.lineTo(x + w - rad, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
        ctx.lineTo(x + w, y + h - rad);
        ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
        ctx.lineTo(x + rad, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
        ctx.lineTo(x, y + rad);
        ctx.quadraticCurveTo(x, y, x + rad, y);
        ctx.closePath();
    };
    if (fillStyle) {
        ctx.save();
        trace();
        ctx.fillStyle = fillStyle;
        ctx.fill();
        if (hatchColor) {
            ctx.clip();
            pencilHatchClip(ctx, x - 2, y - 2, x + w + 2, y + h + 2, hatchColor, seed, 4.4, 0.32);
        }
        ctx.restore();
    }
    trace();
    ctx.strokeStyle = strokeStyle === INK ? PENCIL : strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.save();
    ctx.globalAlpha *= 0.3;
    ctx.lineWidth = Math.max(0.9, lineWidth * 0.65);
    ctx.translate(0.7, 0.6);
    trace();
    ctx.stroke();
    ctx.restore();
}
