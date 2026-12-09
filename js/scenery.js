import { INK, PENCIL, PENCIL_LIGHT, mulberry32, pencilHatchClip, sketchEllipse, sketchLine, sketchPolygon, sketchRoundedRect } from './sketch.js';

function lerpRgb(c1, c2, t) {
    const u = Math.max(0, Math.min(1, t));
    const r = Math.round(c1[0] + (c2[0] - c1[0]) * u);
    const g = Math.round(c1[1] + (c2[1] - c1[1]) * u);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * u);
    return `rgb(${r}, ${g}, ${b})`;
}

export function drawSkyAndStars(ctx, width, groundY, elapsed, nightFactor = 0, scene = 'park') {
    ctx.save();
    const skyH = Math.max(120, groundY + 14);
    const nf = Math.max(0, Math.min(1, nightFactor));
    const isBeach = scene === 'beach';
    const isSchoolyard = scene === 'schoolyard';
    const isTownSquare = scene === 'townSquare';
    const isSkiResort = scene === 'skiResort';

    const drawAlpineBackdrop = () => {
        if (!isSkiResort) return;
        ctx.save();
        // Distant soft snow-capped alpine ridges near the horizon
        const peaks = [
            { x0: 0, px: width * 0.14, py: groundY - 96, x1: width * 0.30 },
            { x0: width * 0.20, px: width * 0.36, py: groundY - 122, x1: width * 0.54 },
            { x0: width * 0.44, px: width * 0.62, py: groundY - 108, x1: width * 0.78 },
            { x0: width * 0.68, px: width * 0.86, py: groundY - 118, x1: width },
        ];
        const mFill = lerpRgb([203, 213, 225], [51, 65, 85], nf);
        const capFill = lerpRgb([255, 255, 255], [148, 163, 184], nf);
        ctx.globalAlpha = 0.42;
        for (const m of peaks) {
            ctx.fillStyle = mFill;
            ctx.beginPath();
            ctx.moveTo(m.x0, groundY + 6);
            ctx.lineTo(m.px, m.py);
            ctx.lineTo(m.x1, groundY + 6);
            ctx.closePath();
            ctx.fill();

            const tCap = 0.34;
            const lx = m.px + (m.x0 - m.px) * tCap;
            const ly = m.py + (groundY + 6 - m.py) * tCap;
            const rx = m.px + (m.x1 - m.px) * tCap;
            const ry = m.py + (groundY + 6 - m.py) * tCap;
            ctx.fillStyle = capFill;
            ctx.beginPath();
            ctx.moveTo(m.px, m.py);
            ctx.lineTo(lx, ly);
            ctx.quadraticCurveTo((lx + m.px) * 0.5, ly + 8, m.px, ly + 3);
            ctx.quadraticCurveTo((rx + m.px) * 0.5, ry + 8, rx, ry);
            ctx.closePath();
            ctx.fill();
        }
        // Gentle drifting snowflakes across the alpine sky
        ctx.fillStyle = '#ffffff';
        const flakeRand = mulberry32(909);
        const dropSpan = Math.max(120, groundY - 30);
        for (let i = 0; i < 24; i++) {
            const baseX = flakeRand() * width;
            const baseY = flakeRand() * dropSpan;
            const spd = 12 + flakeRand() * 14;
            const sway = Math.sin(elapsed * 1.4 + i) * 14;
            const fx = ((baseX + sway + width) % width);
            const fy = 22 + ((baseY + elapsed * spd) % dropSpan);
            ctx.globalAlpha = 0.45 + 0.3 * Math.sin(elapsed * 2 + i);
            ctx.beginPath();
            ctx.arc(fx, fy, 1.5 + (i % 2) * 0.9, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    };

    const drawTownSquareBackdrop = () => {
        if (!isTownSquare) return;
        ctx.save();
        ctx.globalAlpha = 0.44;
        const baseY = groundY + 4;
        const buildings = [
            { x: width * 0.12, w: width * 0.085, h: 76, roofH: 26, wall: [253, 230, 138], roof: [234, 88, 12], awning: '#fb7185', style: 'shop' },
            { x: width * 0.21, w: width * 0.075, h: 96, roofH: 30, wall: [254, 215, 170], roof: [148, 163, 184], style: 'gable' },
            { x: width * 0.295, w: width * 0.088, h: 82, roofH: 24, wall: [254, 205, 211], roof: [194, 65, 12], awning: '#38bdf8', style: 'shop' },
            { x: width * 0.395, w: width * 0.070, h: 108, roofH: 32, wall: [241, 245, 249], roof: [100, 116, 139], style: 'tower' },
            { x: width * 0.48, w: width * 0.090, h: 86, roofH: 28, wall: [220, 252, 231], roof: [217, 119, 6], awning: '#f59e0b', style: 'shop' },
            { x: width * 0.585, w: width * 0.080, h: 102, roofH: 32, wall: [254, 243, 199], roof: [180, 83, 9], style: 'gable' },
            { x: width * 0.68, w: width * 0.088, h: 78, roofH: 26, wall: [224, 242, 254], roof: [148, 163, 184], awning: '#a855f7', style: 'shop' },
            { x: width * 0.78, w: width * 0.082, h: 94, roofH: 28, wall: [254, 226, 226], roof: [194, 65, 12], style: 'gable' },
        ];
        const winColor = nf > 0.35 ? lerpRgb([224, 242, 254], [254, 240, 138], Math.min(1, (nf - 0.35) / 0.45)) : '#e0f2fe';

        for (const b of buildings) {
            const wallCol = lerpRgb(b.wall, [51, 65, 85], nf * 0.85);
            const roofCol = lerpRgb(b.roof, [30, 41, 59], nf * 0.8);
            const topY = baseY - b.h;

            // Main building facade
            ctx.fillStyle = wallCol;
            ctx.strokeStyle = lerpRgb([148, 163, 184], [30, 41, 59], nf);
            ctx.lineWidth = 1.1;
            ctx.fillRect(b.x, topY, b.w, b.h);
            ctx.strokeRect(b.x, topY, b.w, b.h);

            // Roof silhouette
            ctx.fillStyle = roofCol;
            ctx.beginPath();
            if (b.style === 'tower') {
                ctx.moveTo(b.x - 3, topY);
                ctx.lineTo(b.x + b.w * 0.5, topY - b.roofH - 12);
                ctx.lineTo(b.x + b.w + 3, topY);
            } else {
                ctx.moveTo(b.x - 4, topY);
                ctx.lineTo(b.x + b.w * 0.5, topY - b.roofH);
                ctx.lineTo(b.x + b.w + 4, topY);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Clock face on the town clock tower
            if (b.style === 'tower') {
                ctx.fillStyle = '#fffbeb';
                ctx.beginPath();
                ctx.arc(b.x + b.w * 0.5, topY + 18, 7.5, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            }

            // Soft upper windows
            const cols = b.w > 95 ? 3 : 2;
            const gapX = b.w / (cols + 1);
            const rows = b.h > 92 ? 2 : 1;
            for (let r = 0; r < rows; r++) {
                const wy = topY + (b.style === 'tower' ? 34 : 14) + r * 24;
                for (let c = 1; c <= cols; c++) {
                    const wx = b.x + c * gapX - 5;
                    ctx.fillStyle = winColor;
                    ctx.fillRect(wx, wy, 10, 14);
                    ctx.strokeRect(wx, wy, 10, 14);
                }
            }

            // Ground-floor striped awning & shopfront display on background shops
            if (b.style === 'shop' && b.awning) {
                const ay = baseY - 30;
                ctx.fillStyle = winColor;
                ctx.fillRect(b.x + b.w * 0.16, baseY - 22, b.w * 0.68, 18);
                ctx.strokeRect(b.x + b.w * 0.16, baseY - 22, b.w * 0.68, 18);

                ctx.fillStyle = b.awning;
                ctx.fillRect(b.x - 2, ay, b.w + 4, 9);
                ctx.strokeRect(b.x - 2, ay, b.w + 4, 9);
            }
        }
        ctx.restore();
    };

    const drawSchoolyardBackdrop = () => {
        if (!isSchoolyard) return;
        ctx.save();
        ctx.globalAlpha = 0.45;
        const baseY = groundY + 3;

        // Soft green schoolyard bushes behind the fence line
        ctx.fillStyle = lerpRgb([134, 239, 172], [22, 101, 52], nf);
        for (let x = 70; x < width - 40; x += 130) {
            ctx.beginPath();
            ctx.arc(x, baseY - 12, 22, Math.PI, 0);
            ctx.arc(x + 26, baseY - 12, 17, Math.PI, 0);
            ctx.arc(x - 24, baseY - 12, 16, Math.PI, 0);
            ctx.fill();
        }

        // Low light-stone concrete fence base wall
        const wallCol = lerpRgb([203, 213, 225], [51, 65, 85], nf);
        const railCol = lerpRgb([100, 116, 139], [148, 163, 184], nf);
        ctx.fillStyle = wallCol;
        ctx.fillRect(0, baseY - 12, width, 14);
        ctx.strokeStyle = railCol;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(0, baseY - 12);
        ctx.lineTo(width, baseY - 12);
        ctx.stroke();

        // Top and bottom iron fence rails
        ctx.strokeStyle = railCol;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, baseY - 56);
        ctx.lineTo(width, baseY - 56);
        ctx.moveTo(0, baseY - 17);
        ctx.lineTo(width, baseY - 17);
        ctx.stroke();

        // Vertical schoolyard iron pickets with small pointed finial tips
        ctx.lineWidth = 1.55;
        ctx.beginPath();
        for (let px = 8; px < width; px += 11) {
            ctx.moveTo(px, baseY - 12);
            ctx.lineTo(px, baseY - 60);
        }
        ctx.stroke();
        ctx.fillStyle = railCol;
        for (let px = 8; px < width; px += 11) {
            ctx.beginPath();
            ctx.moveTo(px - 2.1, baseY - 58);
            ctx.lineTo(px, baseY - 63);
            ctx.lineTo(px + 2.1, baseY - 58);
            ctx.closePath();
            ctx.fill();
        }

        // Terracotta-brick schoolyard pillars with cream stone caps every 156px
        const pillarFill = lerpRgb([248, 113, 113], [127, 29, 29], nf);
        const capFill = lerpRgb([241, 245, 249], [100, 116, 139], nf);
        for (let kx = 128; kx < width - 60; kx += 156) {
            ctx.fillStyle = pillarFill;
            ctx.strokeStyle = railCol;
            ctx.lineWidth = 1.15;
            ctx.fillRect(kx - 7, baseY - 62, 14, 62);
            ctx.strokeRect(kx - 7, baseY - 62, 14, 62);

            ctx.fillStyle = capFill;
            ctx.fillRect(kx - 9, baseY - 66, 18, 5);
            ctx.strokeRect(kx - 9, baseY - 66, 18, 5);
        }

        ctx.restore();
    };

    if (nf <= 0.005) {
        if (isBeach) {
            const beachSky = ctx.createLinearGradient(0, 0, 0, skyH);
            beachSky.addColorStop(0, '#e0f2fe');
            beachSky.addColorStop(0.62, '#f0f9ff');
            beachSky.addColorStop(1, '#fffbeb');
            ctx.fillStyle = beachSky;
        } else if (isSchoolyard) {
            const schoolSky = ctx.createLinearGradient(0, 0, 0, skyH);
            schoolSky.addColorStop(0, '#f8fafc');
            schoolSky.addColorStop(0.6, '#f0f9ff');
            schoolSky.addColorStop(1, '#fefce8');
            ctx.fillStyle = schoolSky;
        } else if (isTownSquare) {
            const townSky = ctx.createLinearGradient(0, 0, 0, skyH);
            townSky.addColorStop(0, '#f0f9ff');
            townSky.addColorStop(0.6, '#fff7ed');
            townSky.addColorStop(1, '#fef3c7');
            ctx.fillStyle = townSky;
        } else if (isSkiResort) {
            const skiSky = ctx.createLinearGradient(0, 0, 0, skyH);
            skiSky.addColorStop(0, '#dbeafe');
            skiSky.addColorStop(0.58, '#eff6ff');
            skiSky.addColorStop(1, '#f8fafc');
            ctx.fillStyle = skiSky;
        } else {
            ctx.fillStyle = '#ffffff';
        }
        ctx.fillRect(0, 0, width, skyH);
        drawAlpineBackdrop();
        drawTownSquareBackdrop();
        drawSchoolyardBackdrop();
        ctx.restore();
        return;
    }

    const skyGrad = ctx.createLinearGradient(0, 0, 0, skyH);
    const topDay = isBeach ? [224, 242, 254] : (isSchoolyard ? [248, 250, 252] : (isTownSquare ? [240, 249, 255] : (isSkiResort ? [219, 234, 254] : [255, 255, 255])));
    const midDay = isBeach ? [240, 249, 255] : (isSchoolyard ? [240, 249, 255] : (isTownSquare ? [255, 247, 237] : (isSkiResort ? [239, 246, 255] : [255, 255, 255])));
    const lowDay = isBeach ? [255, 251, 235] : (isSchoolyard ? [254, 252, 232] : (isTownSquare ? [254, 243, 199] : (isSkiResort ? [248, 250, 252] : [255, 255, 255])));
    skyGrad.addColorStop(0, lerpRgb(topDay, [26, 51, 86], nf));
    skyGrad.addColorStop(0.55, lerpRgb(midDay, [40, 72, 118], nf));
    skyGrad.addColorStop(1, lerpRgb(lowDay, [64, 102, 152], nf));
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, skyH);

    // Warm sunset / dawn glow near horizon during twilight transition
    const duskStrength = Math.sin(nf * Math.PI);
    if (duskStrength > 0.04) {
        const horizonGrad = ctx.createLinearGradient(0, skyH * 0.45, 0, skyH);
        horizonGrad.addColorStop(0, 'rgba(251, 146, 60, 0)');
        horizonGrad.addColorStop(0.65, `rgba(251, 146, 60, ${(0.18 * duskStrength).toFixed(3)})`);
        horizonGrad.addColorStop(1, `rgba(253, 224, 71, ${(0.22 * duskStrength).toFixed(3)})`);
        ctx.fillStyle = horizonGrad;
        ctx.fillRect(0, skyH * 0.45, width, skyH * 0.55);
    }

    // Twinkling hand-drawn night stars
    if (nf > 0.15) {
        const starAlphaBase = Math.max(0, Math.min(1, (nf - 0.15) / 0.65));
        const rand = mulberry32(777);
        const skyCeiling = 54;
        const skyFloor = Math.max(110, groundY - 115);
        const count = 28;
        for (let i = 0; i < count; i++) {
            const sx = 32 + rand() * Math.max(120, width - 64);
            const sy = skyCeiling + rand() * Math.max(40, skyFloor - skyCeiling);
            const size = 2.0 + rand() * 2.4;
            const speed = 1.6 + rand() * 2.4;
            const phase = rand() * Math.PI * 2;
            // Keep stars clear of the upper-right moon home area
            if (sx > width - 155 && sy < 170) continue;

            const twinkle = 0.55 + 0.45 * Math.sin(elapsed * speed + phase);
            ctx.save();
            ctx.globalAlpha = starAlphaBase * twinkle;
            ctx.fillStyle = i % 3 === 0 ? '#fef08a' : '#fffbeb';
            ctx.translate(sx, sy);
            if (i % 2 === 0) {
                // Crisp 4-point sparkle star
                ctx.beginPath();
                ctx.moveTo(0, -size * 1.4);
                ctx.quadraticCurveTo(size * 0.25, -size * 0.25, size * 1.4, 0);
                ctx.quadraticCurveTo(size * 0.25, size * 0.25, 0, size * 1.4);
                ctx.quadraticCurveTo(-size * 0.25, size * 0.25, -size * 1.4, 0);
                ctx.quadraticCurveTo(-size * 0.25, -size * 0.25, 0, -size * 1.4);
                ctx.closePath();
                ctx.fill();
            } else {
                ctx.beginPath();
                ctx.arc(0, 0, size * 0.55, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
    }

    drawAlpineBackdrop();
    drawTownSquareBackdrop();
    drawSchoolyardBackdrop();
    ctx.restore();
}

export function getTreeBounds(width) {
    return {
        leftTreeEdge: width >= 960 ? 128 : 59,
        rightTreeEdge: width >= 960 ? width - 136 : width - 63,
    };
}

export function groundHeightAt(groundY, x) {
    return groundY + Math.sin(x * 0.013) * 2.2 + Math.cos(x * 0.031) * 1.1;
}

export function drawCelestialBodies(ctx, width, groundY, elapsed, nightFactor = 0) {
    const homeX = Math.max(220, width - 96);
    const homeY = 112;
    const nf = Math.max(0, Math.min(1, nightFactor));

    // Setting / rising Sun moving diagonally off the right edge
    if (nf < 0.7) {
        const sunT = Math.min(1, nf / 0.65);
        const sunX = homeX + sunT * 145;
        const sunY = homeY + sunT * sunT * 175;
        const sunAlpha = Math.max(0, 1 - Math.max(0, (sunT - 0.5) / 0.5));
        if (sunAlpha > 0.02) {
            const sunRadius = 34;
            ctx.save();
            ctx.globalAlpha = sunAlpha;
            ctx.translate(sunX, sunY);

            const rayCount = 12;
            for (let i = 0; i < rayCount; i++) {
                const angle = (i / rayCount) * Math.PI * 2;
                const rStart = sunRadius + 6;
                const rEnd = i % 2 === 0 ? sunRadius + 22 : sunRadius + 13;
                ctx.strokeStyle = i % 2 === 0 ? '#eab308' : '#f59e0b';
                ctx.lineWidth = i % 2 === 0 ? 2.2 : 1.7;
                sketchLine(
                    ctx,
                    Math.cos(angle) * rStart,
                    Math.sin(angle) * rStart,
                    Math.cos(angle) * rEnd,
                    Math.sin(angle) * rEnd,
                    900 + i * 23,
                    0.9
                );
            }

            sketchEllipse(ctx, 0, 0, sunRadius, sunRadius, 1995, '#fef08a', '#ca8a04', 2.0, 0.9, '#fde047');

            ctx.beginPath();
            ctx.arc(0, 0, sunRadius * 0.72, 0, Math.PI * 2);
            ctx.fillStyle = '#fde047';
            ctx.fill();

            ctx.restore();
        }
    }

    // Rising crescent Moon gliding smoothly into the corner sun spot
    if (nf > 0.3) {
        const moonT = Math.max(0, Math.min(1, (nf - 0.35) / 0.65));
        const moonX = homeX + (1 - moonT) * 140;
        const moonY = homeY + (1 - moonT) * (1 - moonT) * 155;
        const moonAlpha = Math.max(0, Math.min(1, (nf - 0.3) / 0.25));
        if (moonAlpha > 0.02) {
            ctx.save();
            ctx.globalAlpha = moonAlpha;
            ctx.translate(moonX, moonY);

            // Soft moonlight glow halo
            const halo = ctx.createRadialGradient(0, 0, 10, 0, 0, 56);
            halo.addColorStop(0, 'rgba(254, 249, 195, 0.38)');
            halo.addColorStop(1, 'rgba(254, 249, 195, 0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(0, 0, 56, 0, Math.PI * 2);
            ctx.fill();

            // Hand-drawn storybook crescent moon
            ctx.beginPath();
            const rOuter = 29;
            ctx.arc(0, 0, rOuter, -0.38 * Math.PI, 0.64 * Math.PI, false);
            ctx.quadraticCurveTo(10, 4, Math.cos(-0.38 * Math.PI) * rOuter, Math.sin(-0.38 * Math.PI) * rOuter);
            ctx.closePath();
            ctx.fillStyle = '#fef9c3';
            ctx.fill();
            ctx.strokeStyle = '#ca8a04';
            ctx.lineWidth = 2.0;
            ctx.lineJoin = 'round';
            ctx.stroke();

            // Subtle moon craters
            ctx.fillStyle = '#fde68a';
            ctx.beginPath();
            ctx.arc(14, -4, 3.2, 0, Math.PI * 2);
            ctx.arc(16, 11, 2.2, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
    }
}

export function drawCornerSun(ctx, width) {
    drawCelestialBodies(ctx, width, 640, 0, 0);
}

export function drawCloud(ctx, cloud, nightFactor = 0) {
    const { x: cx, y: cy, w, h, variant = 0 } = cloud;
    const nf = Math.max(0, Math.min(1, nightFactor));
    ctx.save();
    ctx.beginPath();
    if (variant === 1) {
        ctx.moveTo(cx - w * 0.4, cy + h * 0.28);
        ctx.bezierCurveTo(cx - w * 0.56, cy + h * 0.24, cx - w * 0.55, cy - h * 0.14, cx - w * 0.34, cy - h * 0.18);
        ctx.bezierCurveTo(cx - w * 0.38, cy - h * 0.48, cx - w * 0.12, cy - h * 0.56, cx - w * 0.04, cy - h * 0.34);
        ctx.bezierCurveTo(cx + w * 0.04, cy - h * 0.62, cx + w * 0.32, cy - h * 0.52, cx + w * 0.3, cy - h * 0.2);
        ctx.bezierCurveTo(cx + w * 0.55, cy - h * 0.22, cx + w * 0.58, cy + h * 0.18, cx + w * 0.38, cy + h * 0.28);
        ctx.bezierCurveTo(cx + w * 0.14, cy + h * 0.36, cx - w * 0.18, cy + h * 0.36, cx - w * 0.4, cy + h * 0.28);
    } else if (variant === 2) {
        ctx.moveTo(cx - w * 0.34, cy + h * 0.26);
        ctx.bezierCurveTo(cx - w * 0.54, cy + h * 0.22, cx - w * 0.52, cy - h * 0.24, cx - w * 0.22, cy - h * 0.26);
        ctx.bezierCurveTo(cx - w * 0.14, cy - h * 0.56, cx + w * 0.24, cy - h * 0.52, cx + w * 0.26, cy - h * 0.18);
        ctx.bezierCurveTo(cx + w * 0.52, cy - h * 0.16, cx + w * 0.54, cy + h * 0.22, cx + w * 0.34, cy + h * 0.28);
        ctx.bezierCurveTo(cx + w * 0.1, cy + h * 0.34, cx - w * 0.14, cy + h * 0.34, cx - w * 0.34, cy + h * 0.26);
    } else {
        ctx.moveTo(cx - w * 0.38, cy + h * 0.28);
        ctx.bezierCurveTo(cx - w * 0.56, cy + h * 0.26, cx - w * 0.54, cy - h * 0.18, cx - w * 0.28, cy - h * 0.18);
        ctx.bezierCurveTo(cx - w * 0.26, cy - h * 0.54, cx + w * 0.08, cy - h * 0.58, cx + w * 0.14, cy - h * 0.24);
        ctx.bezierCurveTo(cx + w * 0.44, cy - h * 0.34, cx + w * 0.58, cy + h * 0.04, cx + w * 0.38, cy + h * 0.26);
        ctx.bezierCurveTo(cx + w * 0.14, cy + h * 0.36, cx - w * 0.16, cy + h * 0.34, cx - w * 0.38, cy + h * 0.28);
    }
    ctx.closePath();

    ctx.fillStyle = lerpRgb([255, 255, 255], [198, 212, 230], nf);
    ctx.fill();

    ctx.save();
    ctx.clip();
    ctx.fillStyle = lerpRgb([224, 242, 254], [148, 169, 198], nf);
    ctx.fillRect(cx - w * 0.6, cy + h * 0.1, w * 1.2, h * 0.34);
    ctx.restore();

    ctx.strokeStyle = lerpRgb([120, 113, 108], [71, 85, 105], nf);
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.globalAlpha = 0.26;
    ctx.translate(1.0, 0.8);
    ctx.stroke();
    ctx.restore();
}

function drawParkTree(ctx, tx, baseY, scale, seed, elapsed) {
    ctx.save();
    ctx.translate(tx, baseY);
    ctx.scale(scale, scale);

    // Trunk
    const trunkPts = [
        [-14, 2],
        [-9, -46],
        [-11, -96],
        [11, -96],
        [9, -46],
        [15, 2],
    ];
    sketchPolygon(ctx, trunkPts, seed, '#b45309', PENCIL, 1.8, 0.85, '#92400e');

    // Subtle branch fork & bark lines
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.25;
    sketchLine(ctx, -4, -14, -3, -64, seed + 5, 0.5);
    sketchLine(ctx, 4, -20, 4, -74, seed + 6, 0.5);
    sketchEllipse(ctx, 1, -40, 3.4, 4.8, seed + 8, '#78350f', PENCIL, 1.1, 0.3);

    // Gentle breeze sway for canopy
    const sway = Math.sin(elapsed * 1.2 + seed) * 1.5;
    const cy = -120;
    ctx.translate(sway, 0);

    // Fluffy colored-pencil green canopy
    const traceCanopy = () => {
        ctx.beginPath();
        ctx.moveTo(-40, cy + 26);
        ctx.bezierCurveTo(-64, cy + 20, -64, cy - 8, -42, cy - 14);
        ctx.bezierCurveTo(-48, cy - 40, -18, cy - 52, -4, cy - 40);
        ctx.bezierCurveTo(8, cy - 60, 42, cy - 46, 40, cy - 16);
        ctx.bezierCurveTo(64, cy - 10, 64, cy + 20, 40, cy + 26);
        ctx.bezierCurveTo(18, cy + 36, -18, cy + 36, -40, cy + 26);
        ctx.closePath();
    };

    ctx.save();
    traceCanopy();
    ctx.fillStyle = '#86efac';
    ctx.fill();
    ctx.clip();
    // Deeper underside shading
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.ellipse(2, cy + 16, 48, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    pencilHatchClip(ctx, -64, cy - 60, 64, cy + 36, '#22c55e', seed + 20, 5.2, 0.3);
    ctx.restore();

    traceCanopy();
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.85;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.translate(1.2, 0.9);
    ctx.stroke();
    ctx.restore();

    // Small decorative park blossoms / berries in foliage
    const blossoms = [
        [-22, cy - 14],
        [18, cy - 22],
        [-6, cy + 8],
        [24, cy + 6],
    ];
    for (const [bx, by] of blossoms) {
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(bx, by, 3.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = PENCIL_LIGHT;
        ctx.lineWidth = 0.8;
        ctx.stroke();
    }

    ctx.restore();
}

function drawPalmTree(ctx, tx, baseY, scale, leanDir, seed, elapsed) {
    ctx.save();
    ctx.translate(tx, baseY);
    ctx.scale(scale, scale);

    const sway = Math.sin(elapsed * 1.45 + seed) * 2.4;
    const crownX = leanDir * 18 + sway;
    const crownY = -128;

    // Curved segmented palm trunk
    const segments = 7;
    let prevLx = -11;
    let prevRx = 11;
    let prevY = 2;
    for (let i = 1; i <= segments; i++) {
        const t = i / segments;
        const cx = crownX * (t * t * 0.85 + 0.15 * t);
        const curY = 2 + (crownY + 4) * t;
        const halfW = 10.5 * (1 - 0.56 * t);
        const curLx = cx - halfW;
        const curRx = cx + halfW;
        sketchPolygon(
            ctx,
            [
                [prevLx, prevY],
                [prevRx, prevY],
                [curRx, curY],
                [curLx, curY],
            ],
            seed + i * 7,
            i % 2 === 0 ? '#b45309' : '#c26d27',
            PENCIL,
            1.45,
            0.4,
            '#92400e'
        );
        prevLx = curLx;
        prevRx = curRx;
        prevY = curY;
    }

    // Clustered coconuts tucked beneath crown
    for (const [dx, dy, cSeed] of [[-5, 6, 1], [5, 7, 2], [0, 11, 3]]) {
        sketchEllipse(ctx, crownX + dx, crownY + dy, 5.2, 5.8, seed + 50 + cSeed, '#78350f', PENCIL, 1.35, 0.4, '#451a03');
    }

    // Lush arching feathered green palm fronds
    const fronds = [
        { angle: -2.75, len: 58, droop: 24, curve: -18 },
        { angle: -2.18, len: 62, droop: 18, curve: -22 },
        { angle: -1.55, len: 54, droop: 14, curve: -18 },
        { angle: -0.92, len: 62, droop: 18, curve: -22 },
        { angle: -0.38, len: 58, droop: 24, curve: -18 },
        { angle: 0.15, len: 48, droop: 26, curve: -14 },
    ];
    for (let f = 0; f < fronds.length; f++) {
        const fr = fronds[f];
        const tipX = crownX + Math.cos(fr.angle) * fr.len + sway * 0.6;
        const tipY = crownY + Math.sin(fr.angle) * fr.len * 0.68 + fr.droop;
        const ctrlX = crownX + Math.cos(fr.angle) * (fr.len * 0.52);
        const ctrlY = crownY + Math.sin(fr.angle) * (fr.len * 0.52) + fr.curve;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(crownX, crownY);
        ctx.quadraticCurveTo(ctrlX - 6, ctrlY - 8, tipX, tipY);
        ctx.quadraticCurveTo(ctrlX + 6, ctrlY + 12, crownX, crownY + 4);
        ctx.closePath();
        ctx.fillStyle = f % 2 === 0 ? '#4ade80' : '#22c55e';
        ctx.fill();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.55;
        ctx.lineJoin = 'round';
        ctx.stroke();

        // Center frond rib
        ctx.strokeStyle = '#15803d';
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(crownX, crownY + 1);
        ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
        ctx.stroke();
        ctx.restore();
    }

    ctx.restore();
}

function drawBeachUmbrella(ctx, ux, baseY, seed) {
    ctx.save();
    ctx.translate(ux, baseY);
    ctx.rotate(-0.14);
    ctx.strokeStyle = '#d6d3d1';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    sketchLine(ctx, 0, 2, 0, -56, seed + 1, 0.25);

    const panels = [
        { x1: -26, x2: -8, fill: '#ef4444' },
        { x1: -8, x2: 8, fill: '#ffffff' },
        { x1: 8, x2: 26, fill: '#ef4444' },
    ];
    for (let i = 0; i < panels.length; i++) {
        const p = panels[i];
        ctx.beginPath();
        ctx.moveTo(0, -64);
        ctx.quadraticCurveTo((p.x1 + p.x2) * 0.5, -60, p.x1, -46);
        ctx.lineTo(p.x2, -46);
        ctx.closePath();
        ctx.fillStyle = p.fill;
        ctx.fill();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.25;
        ctx.stroke();
    }
    ctx.restore();
}

function drawSchoolhouse(ctx, sx, baseY, scale, seed, nightFactor = 0) {
    ctx.save();
    ctx.translate(sx, baseY);
    ctx.scale(scale, scale);
    const nf = Math.max(0, Math.min(1, nightFactor));
    const windowGlow = nf > 0.35;

    // Warm terracotta-red two-story brick school building
    sketchPolygon(ctx, [[-48, 2], [-48, -126], [48, -126], [48, 2]], seed, '#fca5a5', PENCIL, 1.75, 0.45, '#f87171');
    // Cream stone base sill & horizontal stringcourse between floors
    sketchRoundedRect(ctx, -50, -6, 100, 8, 2, seed + 2, '#e2e8f0', PENCIL, 1.25);
    sketchRoundedRect(ctx, -49, -64, 98, 5, 1.5, seed + 3, '#f1f5f9', PENCIL, 1.1);

    // Pitched roof gable + taller bell cupola
    sketchPolygon(ctx, [[-55, -124], [0, -174], [55, -124]], seed + 4, '#dc2626', PENCIL, 1.8, 0.55, '#b91c1c');
    sketchPolygon(ctx, [[-12, -170], [-12, -190], [12, -190], [12, -170]], seed + 6, '#fef3c7', PENCIL, 1.35);
    sketchPolygon(ctx, [[-16, -190], [0, -206], [16, -190]], seed + 7, '#b91c1c', PENCIL, 1.35);
    // Brass school bell hanging in cupola
    sketchEllipse(ctx, 0, -179, 4.5, 5.2, seed + 8, '#facc15', PENCIL, 1.15);

    // Round white school clock on gable
    sketchEllipse(ctx, 0, -142, 11.5, 11.5, seed + 10, '#ffffff', PENCIL, 1.4);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.moveTo(0, -142);
    ctx.lineTo(0, -149);
    ctx.moveTo(0, -142);
    ctx.lineTo(5.5, -140);
    ctx.stroke();

    // Wooden arched entrance door centered at bottom
    ctx.beginPath();
    ctx.moveTo(-13, 2);
    ctx.lineTo(-13, -34);
    ctx.arc(0, -34, 13, Math.PI, 0, false);
    ctx.lineTo(13, 2);
    ctx.closePath();
    ctx.fillStyle = '#b45309';
    ctx.fill();
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(7, -17, 1.9, 0, Math.PI * 2);
    ctx.fill();

    // Two rows of classroom windows (glowing warm yellow at night)
    const wFill = windowGlow ? lerpRgb([224, 242, 254], [254, 240, 138], Math.min(1, (nf - 0.35) / 0.45)) : '#e0f2fe';
    const windowPositions = [
        { wx: -37, wy: -112, s: 10 },
        { wx: -8, wy: -112, s: 11 },
        { wx: 21, wy: -112, s: 12 },
        { wx: -37, wy: -50, s: 20 },
        { wx: 21, wy: -50, s: 21 },
    ];
    for (const { wx, wy, s } of windowPositions) {
        sketchRoundedRect(ctx, wx, wy, 16, 20, 2, seed + s, wFill, PENCIL, 1.3);
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(wx + 8, wy);
        ctx.lineTo(wx + 8, wy + 20);
        ctx.moveTo(wx, wy + 10);
        ctx.lineTo(wx + 16, wy + 10);
        ctx.stroke();
    }

    ctx.restore();
}

function drawBasketballHoop(ctx, bx, baseY, seed) {
    ctx.save();
    ctx.translate(bx, baseY);

    // Iron support post + angled extension arm
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    sketchLine(ctx, 18, 2, 18, -142, seed + 1, 0.2);
    sketchLine(ctx, 18, -124, -8, -124, seed + 2, 0.2);
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.25;
    sketchLine(ctx, 15.5, 2, 15.5, -142, seed + 3, 0.15);

    // White backboard with red shooter's square
    sketchRoundedRect(ctx, -22, -156, 36, 28, 3, seed + 5, '#ffffff', PENCIL, 1.65);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1.75;
    ctx.strokeRect(-12, -146, 16, 13);

    // Orange basketball rim & net hanging left toward court
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-26, -133);
    ctx.lineTo(-4, -133);
    ctx.stroke();

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.25;
    for (let i = 0; i < 4; i++) {
        const nx = -24 + i * 6;
        ctx.beginPath();
        ctx.moveTo(nx, -132);
        ctx.lineTo(nx + (i < 2 ? 3 : -3), -116);
        ctx.stroke();
    }
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(-21, -124);
    ctx.lineTo(-9, -124);
    ctx.moveTo(-19, -116);
    ctx.lineTo(-11, -116);
    ctx.stroke();

    ctx.restore();
}

function drawTownCandyShop(ctx, cx, baseY, scale, seed, nightFactor = 0) {
    const nf = Math.max(0, Math.min(1, nightFactor));
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(scale, scale);

    // Cream European stone shop body (taller & wider two-level proportions)
    sketchRoundedRect(ctx, -50, -134, 100, 134, 4, seed + 1, '#fffbeb', PENCIL, 1.8, '#f5ebe0');

    // Old-world terracotta pitched roof with chimney
    sketchPolygon(ctx, [[-36, -174], [-24, -174], [-24, -150], [-36, -150]], seed + 3, '#c2410c', PENCIL, 1.4, 0.35, '#9a3412');
    sketchPolygon(ctx, [[-56, -132], [0, -178], [56, -132]], seed + 5, '#ea580c', PENCIL, 1.8, 0.52, '#c2410c');
    // Attic dormer round window
    sketchEllipse(ctx, 0, -151, 8.5, 8.5, seed + 8, '#fef08a', PENCIL, 1.35, 0.2);

    // "Candy Shop" decorative signboard above awning
    sketchRoundedRect(ctx, -46, -118, 92, 23, 4, seed + 10, '#fff1f2', '#9d174d', 1.6);
    ctx.save();
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.roundRect(-43, -115, 86, 17, 2.5);
    ctx.stroke();
    ctx.font = '800 13px "Fredoka", "Nunito", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#9d174d';
    ctx.fillText('Candy Shop', 0, -106);
    ctx.restore();

    // Cute hanging swirl lollipop sign projecting on right bracket
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(49, -104);
    ctx.lineTo(57, -104);
    ctx.stroke();
    sketchEllipse(ctx, 64, -104, 9.5, 9.5, seed + 11, '#f472b6', PENCIL, 1.4, 0.25);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.85;
    ctx.beginPath();
    ctx.arc(64, -104, 5.2, 0, Math.PI * 1.45);
    ctx.stroke();

    // Scalloped pink-and-white striped candy shop awning
    const stripeCount = 8;
    const awW = 104;
    const sw = awW / stripeCount;
    for (let i = 0; i < stripeCount; i++) {
        const x0 = -52 + i * sw;
        const fill = i % 2 === 0 ? '#fb7185' : '#ffffff';
        ctx.fillStyle = fill;
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(x0, -88);
        ctx.lineTo(x0 + sw, -88);
        ctx.lineTo(x0 + sw, -72);
        ctx.arc(x0 + sw * 0.5, -72, sw * 0.5, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }

    // Wooden shop door on left
    sketchRoundedRect(ctx, -42, -56, 25, 56, 3, seed + 20, '#92400e', PENCIL, 1.5, '#78350f');
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(-22, -28, 2.3, 0, Math.PI * 2);
    ctx.fill();

    // Glowing candy display window with colorful jars & treats
    const winFill = lerpRgb([224, 242, 254], [254, 240, 138], Math.min(1, nf * 1.15));
    sketchRoundedRect(ctx, -10, -58, 52, 36, 3, seed + 25, winFill, PENCIL, 1.5, null);
    const jars = [
        { x: -4, h: 15, c: '#f43f5e' },
        { x: 9, h: 18, c: '#38bdf8' },
        { x: 22, h: 14, c: '#a855f7' },
        { x: 34, h: 17, c: '#10b981' },
    ];
    for (const jar of jars) {
        ctx.fillStyle = jar.c;
        ctx.fillRect(jar.x, -24 - jar.h, 8, jar.h);
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(jar.x + 4, -30 - jar.h, 3.2, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();
}

function drawIceCreamVan(ctx, vx, baseY, scale, seed, nightFactor = 0, elapsed = 0) {
    const nf = Math.max(0, Math.min(1, nightFactor));
    const pulse = 0.5 + 0.5 * Math.sin(elapsed * 4.5);
    ctx.save();
    ctx.translate(vx, baseY);
    ctx.scale(scale, scale);

    // Van body (facing left toward Town Square!)
    sketchPolygon(
        ctx,
        [
            [-46, -12],
            [-46, -34],
            [-36, -58],
            [42, -58],
            [46, -12],
        ],
        seed + 1,
        '#fffbeb',
        PENCIL,
        1.7,
        0.35
    );
    // Pastel mint lower stripe panel
    sketchPolygon(
        ctx,
        [
            [-46, -12],
            [-46, -30],
            [45, -30],
            [46, -12],
        ],
        seed + 4,
        '#a7f3d0',
        PENCIL,
        1.45,
        0.4,
        '#6ee7b7'
    );

    // Cab windshield
    sketchPolygon(ctx, [[-41, -34], [-34, -52], [-20, -52], [-20, -34]], seed + 7, '#bae6fd', PENCIL, 1.35, 0.2);

    // Serving counter window & pastel pink/white striped canopy
    const counterWin = lerpRgb([224, 242, 254], [254, 240, 138], nf * 0.9);
    sketchRoundedRect(ctx, -12, -51, 46, 20, 2, seed + 10, counterWin, PENCIL, 1.4, null);
    for (let i = 0; i < 6; i++) {
        const sx = -14 + i * 8.2;
        ctx.fillStyle = i % 2 === 0 ? '#f472b6' : '#ffffff';
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.15;
        ctx.fillRect(sx, -55, 8.2, 8);
        ctx.strokeRect(sx, -55, 8.2, 8);
    }

    // Playful roof-top waffle cone shifted left so roof neon sign stands cleanly
    sketchPolygon(ctx, [[-32, -60], [-20, -60], [-26, -77]], seed + 15, '#eab308', PENCIL, 1.3, 0.3, '#ca8a04');
    sketchEllipse(ctx, -26, -80, 6.2, 5.6, seed + 16, '#fbcfe8', PENCIL, 1.25, 0.2);
    sketchEllipse(ctx, -26, -86, 4.8, 4.4, seed + 17, '#fef08a', PENCIL, 1.2, 0.2);

    // Roof-mounted glowing neon "Ice Cream" sign
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-10, -58);
    ctx.lineTo(-10, -64);
    ctx.moveTo(36, -58);
    ctx.lineTo(36, -64);
    ctx.stroke();

    ctx.save();
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath();
    ctx.roundRect(-18, -85, 64, 21, 4.5);
    ctx.fill();

    // Cyan neon border tube glow + bright inner core
    ctx.shadowColor = '#22d3ee';
    ctx.shadowBlur = 9 + 4 * nf + 3 * pulse;
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(-18, -85, 64, 21, 4.5);
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#ecfeff';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.roundRect(-18, -85, 64, 21, 4.5);
    ctx.stroke();

    // Magenta neon "Ice Cream" lettering
    ctx.font = '800 11px "Fredoka", "Nunito", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = '#ec4899';
    ctx.shadowBlur = 10 + 5 * nf + 3 * pulse;
    ctx.fillStyle = '#f472b6';
    ctx.fillText('Ice Cream', 14, -74.5);
    ctx.fillText('Ice Cream', 14, -74.5);
    ctx.shadowBlur = 2;
    ctx.fillStyle = '#fff1f9';
    ctx.fillText('Ice Cream', 14, -74.5);
    ctx.restore();

    // Front headlight (warm glow at night)
    ctx.fillStyle = nf > 0.2 ? '#fde047' : '#fef9c3';
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(-45, -22, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Two round rubber wheels resting on cobblestone
    for (const wx of [-28, 25]) {
        sketchEllipse(ctx, wx, -9, 9.5, 9.5, seed + 30 + wx, '#334155', PENCIL, 1.5, 0.25);
        sketchEllipse(ctx, wx, -9, 4.2, 4.2, seed + 40 + wx, '#e2e8f0', PENCIL, 1.1, 0.1);
    }

    ctx.restore();
}

function drawSkiChalet(ctx, cx, baseY, scale, seed, nightFactor = 0, showRackSkis = true) {
    const nf = Math.max(0, Math.min(1, nightFactor));
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(scale, scale);

    // Warm alpine timber lodge body
    sketchRoundedRect(ctx, -40, -86, 80, 86, 3, seed + 1, '#92400e', PENCIL, 1.75, '#78350f');
    // Stone chimney + warm steep roof covered in snow
    sketchPolygon(ctx, [[16, -124], [28, -124], [28, -100], [16, -100]], seed + 3, '#78716c', PENCIL, 1.35, 0.35, '#57534e');
    sketchPolygon(ctx, [[-48, -84], [0, -124], [48, -84]], seed + 5, '#451a03', PENCIL, 1.8, 0.45);
    // Thick white snow layer atop roof
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    ctx.moveTo(-49, -83);
    ctx.lineTo(0, -126);
    ctx.lineTo(49, -83);
    ctx.quadraticCurveTo(42, -76, 32, -82);
    ctx.quadraticCurveTo(18, -76, 0, -83);
    ctx.quadraticCurveTo(-18, -76, -32, -82);
    ctx.quadraticCurveTo(-42, -76, -49, -83);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Wooden cabin door & glowing amber cabin windows
    sketchRoundedRect(ctx, -32, -46, 20, 46, 2.5, seed + 12, '#713f12', PENCIL, 1.4, '#451a03');
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(-16, -23, 2.0, 0, Math.PI * 2);
    ctx.fill();

    const winFill = lerpRgb([254, 240, 138], [253, 224, 71], nf);
    sketchRoundedRect(ctx, -2, -52, 28, 22, 2.5, seed + 16, winFill, PENCIL, 1.45, null);
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(12, -52);
    ctx.lineTo(12, -30);
    ctx.moveTo(-2, -41);
    ctx.lineTo(26, -41);
    ctx.stroke();

    // Wooden ski rack beside the chalet on the right edge (x = 44..62)
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(45, 0);
    ctx.lineTo(45, -36);
    ctx.moveTo(61, 0);
    ctx.lineTo(61, -36);
    ctx.moveTo(43, -28);
    ctx.lineTo(63, -28);
    ctx.moveTo(43, -10);
    ctx.lineTo(63, -10);
    ctx.stroke();

    if (showRackSkis) {
        // Pair of upright rose-pink & teal skis + poles waiting in rack
        for (const [sx, col] of [[49, '#f472b6'], [55, '#14b8a6']]) {
            sketchRoundedRect(ctx, sx - 2, -46, 4, 45, 2, seed + sx, col, PENCIL, 1.15);
        }
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(59.5, -43);
        ctx.lineTo(59.5, -1);
        ctx.stroke();
    }

    ctx.restore();
}

function drawSnowyPine(ctx, px, baseY, scale, seed, elapsed) {
    const sway = Math.sin(elapsed * 1.4 + seed * 0.1) * 0.02;
    ctx.save();
    ctx.translate(px, baseY);
    ctx.scale(scale, scale);
    ctx.rotate(sway);

    // Trunk
    sketchRoundedRect(ctx, -6.5, -30, 13, 32, 2, seed + 1, '#78350f', PENCIL, 1.5, '#451a03');

    // Three layered pine bough triangles topped with snow caps
    const tiers = [
        { yBot: -26, yTop: -76, halfW: 38 },
        { yBot: -56, yTop: -104, halfW: 31 },
        { yBot: -84, yTop: -128, halfW: 23 },
    ];
    tiers.forEach((t, idx) => {
        sketchPolygon(
            ctx,
            [[-t.halfW, t.yBot], [0, t.yTop], [t.halfW, t.yBot]],
            seed + 10 + idx * 5,
            '#166534',
            PENCIL,
            1.6,
            0.42,
            '#14532d'
        );
        // Snowy frosting on upper half of bough
        const midY = t.yTop + (t.yBot - t.yTop) * 0.44;
        const midW = t.halfW * 0.44;
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(0, t.yTop);
        ctx.lineTo(-midW, midY);
        ctx.quadraticCurveTo(-midW * 0.4, midY + 4, 0, midY + 1);
        ctx.quadraticCurveTo(midW * 0.4, midY + 4, midW, midY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    });

    ctx.restore();
}

function drawSkiLiftTower(ctx, lx, baseY, scale, seed) {
    ctx.save();
    ctx.translate(lx, baseY);
    ctx.scale(scale, scale);

    // Steel ski-lift pylon + cross-arm
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 5.0;
    ctx.lineCap = 'round';
    sketchLine(ctx, 14, 2, 14, -148, seed + 1, 0.2);
    sketchLine(ctx, -18, -138, 30, -138, seed + 2, 0.2);

    // Red pulley wheel & suspended chairlift seat
    sketchEllipse(ctx, -16, -138, 6.5, 6.5, seed + 4, '#ef4444', PENCIL, 1.3, 0.2);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-16, -132);
    ctx.lineTo(-16, -104);
    ctx.lineTo(-4, -104);
    ctx.stroke();
    sketchRoundedRect(ctx, -28, -104, 22, 6, 2, seed + 6, '#38bdf8', PENCIL, 1.3, '#0284c7');
    sketchRoundedRect(ctx, -28, -118, 5, 16, 2, seed + 7, '#38bdf8', PENCIL, 1.2, '#0284c7');

    ctx.restore();
}

export function drawParkEdgeTrees(ctx, width, groundY, elapsed, scene = 'park', nightFactor = 0, opts = {}) {
    if (scene === 'skiResort') {
        const showRackSkis = opts.showRackSkis !== false;
        drawSkiChalet(ctx, width >= 960 ? 58 : 34, groundHeightAt(groundY, 50) + 2, width >= 960 ? 1.0 : 0.76, 910, nightFactor, showRackSkis);
        drawSnowyPine(ctx, width - 48, groundHeightAt(groundY, width - 48) + 2, 0.98, 940, elapsed);
        if (width >= 960) {
            drawSkiLiftTower(ctx, width - 118, groundHeightAt(groundY, width - 118) + 2, 0.95, 960);
        }
        return;
    }

    if (scene === 'townSquare') {
        drawTownCandyShop(ctx, width >= 960 ? 64 : 42, groundHeightAt(groundY, 56) + 2, width >= 960 ? 1.04 : 0.78, 810, nightFactor);
        drawIceCreamVan(ctx, width >= 960 ? width - 70 : width - 52, groundHeightAt(groundY, width - 64) + 2, width >= 960 ? 1.04 : 0.78, 860, nightFactor, elapsed);
        return;
    }

    if (scene === 'beach') {
        drawPalmTree(ctx, 44, groundHeightAt(groundY, 44) + 2, 0.94, 1, 412, elapsed);
        if (width >= 960) {
            drawPalmTree(ctx, 118, groundHeightAt(groundY, 118) + 2, 0.66, 0.7, 432, elapsed);
        }
        if (width >= 960) {
            drawBeachUmbrella(ctx, width - 92, groundHeightAt(groundY, width - 92) + 2, 475);
            drawPalmTree(ctx, width - 126, groundHeightAt(groundY, width - 126) + 2, 0.68, -0.7, 492, elapsed);
        }
        drawPalmTree(ctx, width - 48, groundHeightAt(groundY, width - 48) + 2, 0.96, -1, 462, elapsed);
        return;
    }

    if (scene === 'schoolyard') {
        drawSchoolhouse(ctx, width >= 960 ? 66 : 36, groundHeightAt(groundY, 56) + 2, width >= 960 ? 1.04 : 0.78, 710, nightFactor);
        if (width >= 960) {
            drawParkTree(ctx, 142, groundHeightAt(groundY, 142) + 2, 0.56, 730, elapsed);
        }
        drawParkTree(ctx, width - 48, groundHeightAt(groundY, width - 48) + 2, 0.9, 760, elapsed);
        if (width >= 960) {
            drawBasketballHoop(ctx, width - 118, groundHeightAt(groundY, width - 118) + 2, 780);
        }
        return;
    }

    // Left park tree + smaller companion sapling near the left edge
    drawParkTree(ctx, 44, groundHeightAt(groundY, 44) + 2, 0.94, 410, elapsed);
    if (width >= 960) {
        drawParkTree(ctx, 118, groundHeightAt(groundY, 118) + 2, 0.64, 430, elapsed);
    }
    // Right park tree + smaller companion tree near the right edge
    drawParkTree(ctx, width - 48, groundHeightAt(groundY, width - 48) + 2, 0.96, 460, elapsed);
    if (width >= 960) {
        drawParkTree(ctx, width - 126, groundHeightAt(groundY, width - 126) + 2, 0.68, 490, elapsed);
    }
}

export function drawPondWater(ctx, width, height, groundY, elapsed, nightFactor = 0, scene = 'park') {
    const nf = Math.max(0, Math.min(1, nightFactor));
    const isBeach = scene === 'beach';
    const isSchoolyard = scene === 'schoolyard';
    const isTownSquare = scene === 'townSquare';
    const isSkiResort = scene === 'skiResort';
    ctx.save();

    // Soft light-blue pond (park), turquoise ocean (beach), tiled pool (schoolyard), stone fountain (townSquare), or glacial lake (skiResort)
    const pondGrad = ctx.createLinearGradient(0, groundY + 4, 0, height);
    if (isBeach) {
        pondGrad.addColorStop(0, lerpRgb([103, 232, 249], [20, 83, 136], nf));
        pondGrad.addColorStop(0.5, lerpRgb([56, 189, 248], [26, 72, 122], nf));
        pondGrad.addColorStop(1, lerpRgb([14, 165, 233], [30, 58, 108], nf));
    } else if (isSchoolyard) {
        pondGrad.addColorStop(0, lerpRgb([125, 211, 252], [28, 72, 122], nf));
        pondGrad.addColorStop(0.55, lerpRgb([56, 189, 248], [32, 82, 136], nf));
        pondGrad.addColorStop(1, lerpRgb([14, 165, 233], [40, 96, 152], nf));
    } else if (isTownSquare) {
        pondGrad.addColorStop(0, lerpRgb([147, 197, 253], [30, 64, 118], nf));
        pondGrad.addColorStop(0.55, lerpRgb([96, 165, 250], [34, 76, 134], nf));
        pondGrad.addColorStop(1, lerpRgb([59, 130, 246], [42, 88, 146], nf));
    } else if (isSkiResort) {
        pondGrad.addColorStop(0, lerpRgb([186, 230, 253], [22, 62, 110], nf));
        pondGrad.addColorStop(0.55, lerpRgb([125, 211, 252], [28, 74, 128], nf));
        pondGrad.addColorStop(1, lerpRgb([56, 189, 248], [36, 86, 144], nf));
    } else {
        pondGrad.addColorStop(0, lerpRgb([186, 230, 253], [30, 73, 118], nf));
        pondGrad.addColorStop(0.55, lerpRgb([207, 234, 251], [42, 93, 143], nf));
        pondGrad.addColorStop(1, lerpRgb([234, 245, 254], [59, 116, 168], nf));
    }

    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width; x += 18) {
        ctx.lineTo(x, groundHeightAt(groundY, x) + 5);
    }
    ctx.lineTo(width, groundHeightAt(groundY, width) + 5);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = pondGrad;
    ctx.fill();

    if (isSchoolyard) {
        // Subtle crisp underwater ceramic pool tiles clipped cleanly to pool water
        ctx.save();
        ctx.clip();
        ctx.strokeStyle = lerpRgb([224, 242, 254], [125, 211, 252], nf);
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.28;
        for (let tx = 40; tx < width; tx += 48) {
            ctx.beginPath();
            ctx.moveTo(tx, groundY);
            ctx.lineTo(tx, height);
            ctx.stroke();
        }
        for (let ty = groundY + 28; ty < height; ty += 32) {
            ctx.beginPath();
            ctx.moveTo(0, ty);
            ctx.lineTo(width, ty);
            ctx.stroke();
        }
        ctx.restore();
    }

    // Soft lapping white seafoam ribbon along beach shoreline
    if (isBeach) {
        const lap = Math.sin(elapsed * 2.1) * 2.2;
        ctx.save();
        ctx.strokeStyle = lerpRgb([255, 255, 255], [186, 230, 253], nf);
        ctx.lineWidth = 4.2;
        ctx.lineCap = 'round';
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 18) {
            const fy = groundHeightAt(groundY, x) + 9 + Math.sin(elapsed * 2.4 + x * 0.04) * 1.6 + lap;
            if (x === 0) ctx.moveTo(x, fy);
            else ctx.lineTo(x, fy);
        }
        ctx.stroke();
        ctx.restore();
    }

    // Animated hand-drawn water ripples
    ctx.strokeStyle = isBeach
        ? lerpRgb([224, 242, 254], [125, 211, 252], nf)
        : lerpRgb([56, 189, 248], [125, 211, 252], nf);
    ctx.lineWidth = isBeach ? 1.65 : 1.4;
    ctx.lineCap = 'round';
    ctx.globalAlpha = isBeach ? 0.68 : 0.55;
    const rippleRows = [18, 36, 54];
    for (let r = 0; r < rippleRows.length; r++) {
        const ryOff = rippleRows[r];
        for (let x = 36 + r * 34; x < width - 28; x += 92) {
            const drift = Math.sin(elapsed * 1.35 + x * 0.03 + r) * 6;
            const wx = x + drift;
            const wy = groundHeightAt(groundY, wx) + ryOff;
            if (wy < height - 10) {
                ctx.beginPath();
                ctx.moveTo(wx - 13, wy);
                ctx.quadraticCurveTo(wx - 6, wy - 2.4, wx, wy);
                ctx.quadraticCurveTo(wx + 6, wy + 2.4, wx + 13, wy);
                ctx.stroke();
            }
        }
    }

    // Soft moon reflection shimmer on night water
    if (nf > 0.35) {
        const refX = Math.max(220, width - 96);
        ctx.save();
        ctx.globalAlpha = 0.22 * ((nf - 0.35) / 0.65);
        ctx.strokeStyle = '#fef9c3';
        ctx.lineWidth = 2.0;
        for (let m = 0; m < 4; m++) {
            const ry = groundY + 26 + m * 22;
            const rw = 24 - m * 3.5 + Math.sin(elapsed * 2.4 + m) * 4;
            if (ry < height - 14) {
                ctx.beginPath();
                ctx.moveTo(refX - rw, ry);
                ctx.lineTo(refX + rw, ry);
                ctx.stroke();
            }
        }
        ctx.restore();
    }

    if (isSkiResort) {
        // Small floating ice floes bobbing gently on the icy alpine lake
        const floes = [
            [width * 0.25, 24],
            [width * 0.56, 33],
            [width * 0.80, 22],
        ];
        ctx.globalAlpha = 0.88;
        for (let i = 0; i < floes.length; i++) {
            const fx = floes[i][0] + Math.sin(elapsed * 0.85 + i * 2.1) * 3;
            const fy = groundHeightAt(groundY, fx) + floes[i][1];
            if (fy < height - 12) {
                ctx.fillStyle = lerpRgb([240, 249, 255], [147, 197, 253], nf * 0.65);
                ctx.strokeStyle = '#38bdf8';
                ctx.lineWidth = 1.15;
                ctx.beginPath();
                ctx.ellipse(fx, fy, 13, 4.5, 0.04, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            }
        }
    } else if (!isBeach && !isSchoolyard) {
        // Little floating lily pads on the park pond
        const pads = [
            [width * 0.24, 24],
            [width * 0.58, 32],
            [width * 0.79, 22],
        ];
        ctx.globalAlpha = 0.85;
        for (let i = 0; i < pads.length; i++) {
            const px = pads[i][0] + Math.sin(elapsed * 0.9 + i * 2) * 3;
            const py = groundHeightAt(groundY, px) + pads[i][1];
            if (py < height - 12) {
                ctx.fillStyle = lerpRgb([134, 239, 172], [74, 222, 128], nf * 0.6);
                ctx.strokeStyle = '#4d7c0f';
                ctx.lineWidth = 1.1;
                ctx.beginPath();
                ctx.ellipse(px, py, 11, 4.2, 0.06, 0.2, Math.PI * 1.9);
                ctx.lineTo(px, py);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }
        }
    }

    ctx.restore();
}

export function drawGrassStrip(ctx, width, groundY, elapsed, scene = 'park') {
    ctx.save();
    const isBeach = scene === 'beach';
    const isSchoolyard = scene === 'schoolyard';
    const isTownSquare = scene === 'townSquare';
    const isSkiResort = scene === 'skiResort';

    // Layered hand-drawn grass (park), golden sand (beach), stone curb (schoolyard), cobblestone (townSquare), or crisp snow bank (skiResort)
    const strokes = isBeach
        ? [
            { color: '#d97706', width: 6.4, offsetY: 2.9, alpha: 0.78 },
            { color: '#f59e0b', width: 4.5, offsetY: 0, alpha: 0.94 },
            { color: '#fde68a', width: 2.8, offsetY: -2.1, alpha: 0.92 },
        ]
        : (isSchoolyard
            ? [
                { color: '#64748b', width: 6.8, offsetY: 2.8, alpha: 0.85 },
                { color: '#94a3b8', width: 4.8, offsetY: 0, alpha: 0.95 },
                { color: '#e2e8f0', width: 3.0, offsetY: -2.2, alpha: 0.95 },
            ]
            : (isTownSquare
                ? [
                    { color: '#78716c', width: 7.4, offsetY: 2.8, alpha: 0.88 },
                    { color: '#a8a29e', width: 5.2, offsetY: 0, alpha: 0.95 },
                    { color: '#e7e5e4', width: 3.0, offsetY: -2.3, alpha: 0.96 },
                ]
                : (isSkiResort
                    ? [
                        { color: '#93c5fd', width: 7.2, offsetY: 2.8, alpha: 0.88 },
                        { color: '#e0f2fe', width: 5.4, offsetY: 0, alpha: 0.97 },
                        { color: '#ffffff', width: 3.4, offsetY: -2.3, alpha: 0.98 },
                    ]
                    : [
                        { color: '#4d7c0f', width: 6.2, offsetY: 2.8, alpha: 0.78 },
                        { color: '#65a30d', width: 4.3, offsetY: 0, alpha: 0.95 },
                        { color: '#84cc16', width: 2.4, offsetY: -2.0, alpha: 0.85 },
                    ])));
    for (const s of strokes) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 16) {
            const y = groundHeightAt(groundY, x) + s.offsetY + Math.sin(x * 0.09) * 0.8;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.globalAlpha = s.alpha;
        ctx.stroke();
    }

    if (isSkiResort) {
        // Fresh sparkling snowdrifts along the ski slope edge
        ctx.globalAlpha = 0.86;
        for (let x = 32; x < width - 24; x += 58) {
            const gy = groundHeightAt(groundY, x);
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.ellipse(x, gy - 1.5, 9, 2.4, 0, Math.PI, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#bae6fd';
            ctx.beginPath();
            ctx.arc(x + 22, gy + 1.5, 1.3, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
        return;
    }

    if (isTownSquare) {
        // Old European cobblestone paver arcs along the town plaza
        ctx.globalAlpha = 0.78;
        ctx.strokeStyle = '#57534e';
        ctx.lineWidth = 1.2;
        for (let x = 18; x < width - 16; x += 22) {
            const gy = groundHeightAt(groundY, x);
            ctx.beginPath();
            ctx.arc(x, gy + 1.2, 8.5, Math.PI, 0);
            ctx.stroke();
        }
        ctx.restore();
        return;
    }

    if (isSchoolyard) {
        // Playful sidewalk chalk stars, hopscotch squares & chalk dots along schoolyard pavement
        ctx.globalAlpha = 0.85;
        const step = 76;
        const chalkPalette = ['#f472b6', '#38bdf8', '#facc15', '#4ade80'];
        for (let x = 156; x < width - 148; x += step) {
            const gy = groundHeightAt(groundY, x);
            const idx = Math.round(x / step);
            const col = chalkPalette[idx % chalkPalette.length];
            ctx.strokeStyle = col;
            ctx.fillStyle = col;
            ctx.lineWidth = 1.4;
            if (idx % 2 === 0) {
                ctx.strokeRect(x - 6, gy - 5, 11, 5);
                ctx.strokeRect(x + 6, gy - 5, 11, 5);
            } else {
                ctx.beginPath();
                ctx.arc(x, gy - 2.5, 2.2, 0, Math.PI * 2);
                ctx.arc(x + 9, gy - 1.5, 1.6, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.restore();
        return;
    }

    if (isBeach) {
        // Warm golden sand speckles, tiny seashells & starfish along shore
        ctx.globalAlpha = 0.88;
        const step = 62;
        for (let x = 34; x < width - 28; x += step) {
            const gy = groundHeightAt(groundY, x);
            const idx = Math.round(x / step);
            ctx.fillStyle = '#b45309';
            ctx.beginPath();
            ctx.arc(x - 10, gy + 1, 1.1, 0, Math.PI * 2);
            ctx.arc(x + 14, gy - 0.5, 1.0, 0, Math.PI * 2);
            ctx.fill();

            if (idx % 3 === 1) {
                // Tiny pastel seashell
                ctx.fillStyle = idx % 2 === 0 ? '#fecdd3' : '#fffbeb';
                ctx.strokeStyle = PENCIL_LIGHT;
                ctx.lineWidth = 0.95;
                ctx.beginPath();
                ctx.arc(x, gy - 1.5, 4.2, Math.PI, 0);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            } else if (idx % 5 === 2) {
                // Small coral-orange beach starfish
                ctx.fillStyle = '#fb923c';
                ctx.strokeStyle = '#9a3412';
                ctx.lineWidth = 0.9;
                ctx.beginPath();
                for (let p = 0; p < 10; p++) {
                    const rad = p % 2 === 0 ? 4.8 : 2.1;
                    const ang = (p * Math.PI) / 5 - Math.PI / 2;
                    const sx = x + 6 + Math.cos(ang) * rad;
                    const sy = gy - 2.5 + Math.sin(ang) * rad;
                    if (p === 0) ctx.moveTo(sx, sy);
                    else ctx.lineTo(sx, sy);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }
        }
        ctx.restore();
        return;
    }

    // Swaying grass tufts & tiny park wildflowers
    ctx.globalAlpha = 0.88;
    const tuftStep = 46;
    for (let x = 28; x < width - 24; x += tuftStep) {
        const gy = groundHeightAt(groundY, x);
        const sway = Math.sin(elapsed * 2 + x * 0.05) * 1.6;
        ctx.strokeStyle = '#4d7c0f';
        ctx.lineWidth = 1.55;
        sketchLine(ctx, x, gy + 1, x - 4 + sway, gy - 8, x * 7, 0.5);
        sketchLine(ctx, x + 2, gy + 1, x + 4 + sway, gy - 9, x * 7 + 3, 0.5);
        if (Math.round(x / tuftStep) % 3 === 1) {
            const fy = gy - 7;
            ctx.fillStyle = (Math.round(x / tuftStep) % 2 === 0) ? '#fbbf24' : '#f472b6';
            ctx.beginPath();
            ctx.arc(x + 12, fy, 2.7, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#4d7c0f';
            sketchLine(ctx, x + 12, fy + 2.5, x + 12, gy + 1, x + 99, 0.4);
        }
    }

    ctx.restore();
}

export function drawAirplane(ctx, plane, elapsed) {
    if (!plane || !plane.active) return;
    const bob = Math.sin(elapsed * 4.5) * 2.5;
    ctx.save();
    ctx.globalAlpha = typeof plane.alpha === 'number' ? plane.alpha : 1;
    ctx.translate(plane.x, plane.y + bob);
    if (plane.dir < 0) {
        ctx.scale(-1, 1);
    }

    // Faint hand-drawn engine trail behind tail
    ctx.save();
    ctx.globalAlpha *= 0.4;
    ctx.strokeStyle = PENCIL_LIGHT;
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    ctx.moveTo(-36, 0);
    ctx.lineTo(-78, -2);
    ctx.stroke();
    ctx.restore();

    // Tail fin
    sketchPolygon(ctx, [[-34, -2], [-42, -16], [-24, -14], [-18, -2]], 701, '#fb7185', PENCIL, 1.5, 0.4, '#e11d48');

    // Fuselage (warm pastel red-and-cream toy propeller plane)
    sketchEllipse(ctx, -2, 0, 32, 11, 705, '#fffbeb', PENCIL, 1.65, 0.6, '#fde68a');

    // Red stripe along fuselage
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    sketchLine(ctx, -26, 1, 22, 1, 708, 0.35);

    // Cockpit bubble
    sketchEllipse(ctx, 4, -7, 10, 6.5, 710, '#bae6fd', PENCIL, 1.35, 0.3, '#7dd3fc');

    // Top wing
    sketchPolygon(ctx, [[-12, -4], [14, -4], [8, 4], [-14, 4]], 714, '#fde047', PENCIL, 1.5, 0.4, '#eab308');

    // Nose cone & spinning propeller
    sketchEllipse(ctx, 29, 0, 5, 6, 718, '#ef4444', PENCIL, 1.4, 0.25);
    const propH = Math.abs(Math.sin(elapsed * 28)) * 15 + 3;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(33, -propH);
    ctx.lineTo(33, propH);
    ctx.stroke();

    ctx.restore();
}

export function drawSantaSleigh(ctx, carrier, elapsed) {
    if (!carrier || !carrier.active) return;
    const bob = Math.sin(elapsed * 3.8) * 3.2;
    ctx.save();
    ctx.globalAlpha = typeof carrier.alpha === 'number' ? carrier.alpha : 1;
    ctx.translate(carrier.x, carrier.y + bob);
    if (carrier.dir < 0) {
        ctx.scale(-1, 1);
    }

    // Golden Christmas stardust trail behind sleigh
    ctx.save();
    for (let s = 0; s < 5; s++) {
        const sx = -42 - s * 11;
        const sy = Math.sin(elapsed * 6 + s * 1.3) * 4 + 2;
        ctx.globalAlpha = 0.72 - s * 0.12;
        ctx.fillStyle = s % 2 === 0 ? '#fef08a' : '#facc15';
        ctx.beginPath();
        ctx.arc(sx, sy, 2.4 - s * 0.25, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();

    // Two prancing reindeer ahead of the sleigh
    const reindeerXs = [44, 72];
    for (let i = 0; i < reindeerXs.length; i++) {
        const rx = reindeerXs[i];
        const gallop = Math.sin(elapsed * 12 + i * 1.5);
        const ry = -2 + gallop * 2.2;
        const isRudolph = i === 1;

        ctx.save();
        ctx.translate(rx, ry);
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        sketchLine(ctx, -6, 4, -9 - gallop * 4, 12, 810 + i, 0.2);
        sketchLine(ctx, 6, 4, 9 + gallop * 4, 12, 815 + i, 0.2);
        sketchEllipse(ctx, 0, 1, 10, 5.8, 820 + i, '#b45309', PENCIL, 1.35, 0.35, '#92400e');
        sketchPolygon(ctx, [[5, -1], [10, -11], [14, -9], [10, 2]], 825 + i, '#b45309', PENCIL, 1.2);
        sketchEllipse(ctx, 13.5, -10.5, 5.2, 3.8, 830 + i, '#b45309', PENCIL, 1.25, 0.2);
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.35;
        sketchLine(ctx, 11, -14, 8, -21, 832 + i, 0.2);
        sketchLine(ctx, 9.5, -17.5, 13, -19.5, 833 + i, 0.2);
        ctx.fillStyle = isRudolph ? '#ef4444' : PENCIL;
        ctx.beginPath();
        ctx.arc(18.5, -10.5, isRudolph ? 2.5 : 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    // Golden reins from sleigh to reindeer
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.moveTo(14, -5);
    ctx.quadraticCurveTo(28, 3, 44, -3);
    ctx.lineTo(74, -6);
    ctx.stroke();

    // Curved gold sleigh runner
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-36, 12);
    ctx.lineTo(24, 12);
    ctx.quadraticCurveTo(33, 12, 34, 4);
    ctx.stroke();

    // Toy gift sack behind Santa
    sketchEllipse(ctx, -20, -9, 11, 11, 840, '#16a34a', PENCIL, 1.45, 0.4, '#15803d');

    // Jolly Santa Claus sitting in sleigh
    sketchEllipse(ctx, -4, -12, 9.5, 10, 845, '#dc2626', PENCIL, 1.45, 0.3, '#b91c1c');
    sketchEllipse(ctx, -3, -18, 7.5, 3, 846, '#ffffff', PENCIL, 1.1, 0.1);
    sketchEllipse(ctx, -2, -25, 6.8, 6.5, 848, '#fde8d4', PENCIL, 1.35, 0.2);
    sketchEllipse(ctx, 0.5, -21.5, 6.2, 4.5, 849, '#ffffff', PENCIL, 1.2, 0.15);
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.arc(3.5, -25, 1.6, 0, Math.PI * 2);
    ctx.fill();
    sketchPolygon(ctx, [[-8, -28], [-11, -39], [-1, -33], [5, -29]], 850, '#dc2626', PENCIL, 1.25);
    sketchEllipse(ctx, -2, -29, 7.4, 2.3, 851, '#ffffff', PENCIL, 1.1, 0.1);
    sketchEllipse(ctx, -11.5, -39.5, 2.6, 2.6, 852, '#ffffff', PENCIL, 1.1, 0.1);

    // Red-and-gold curved sleigh body foreground
    sketchPolygon(
        ctx,
        [[-34, -8], [-22, -11], [-8, -5], [14, -7], [26, -12], [23, 8], [-32, 8]],
        860,
        '#dc2626',
        PENCIL,
        1.65,
        0.45,
        '#b91c1c'
    );
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-31, -4);
    ctx.quadraticCurveTo(-4, 0, 23, -7);
    ctx.stroke();

    ctx.restore();
}

export function drawHelicopter(ctx, carrier, elapsed) {
    if (!carrier || !carrier.active) return;
    const bob = Math.sin(elapsed * 5.2) * 2.4;
    ctx.save();
    ctx.globalAlpha = typeof carrier.alpha === 'number' ? carrier.alpha : 1;
    ctx.translate(carrier.x, carrier.y + bob);
    if (carrier.dir < 0) {
        ctx.scale(-1, 1);
    }

    // Soft pale-yellow night searchlight beam pointing downward-forward
    ctx.save();
    const beamGrad = ctx.createLinearGradient(18, 8, 52, 84);
    beamGrad.addColorStop(0, 'rgba(254, 249, 195, 0.24)');
    beamGrad.addColorStop(1, 'rgba(254, 249, 195, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(14, 6);
    ctx.lineTo(24, 6);
    ctx.lineTo(64, 84);
    ctx.lineTo(6, 84);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Landing skids
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.9;
    ctx.lineCap = 'round';
    sketchLine(ctx, -14, 15, 22, 15, 870, 0.2);
    sketchLine(ctx, -6, 9, -8, 15, 871, 0.15);
    sketchLine(ctx, 12, 9, 14, 15, 872, 0.15);
    ctx.beginPath();
    ctx.moveTo(22, 15);
    ctx.quadraticCurveTo(27, 15, 28, 11);
    ctx.stroke();

    // Tail boom & tail fin
    sketchPolygon(ctx, [[-44, -2], [-18, -5], [-18, 2], [-44, 1]], 874, '#38bdf8', PENCIL, 1.4, 0.35, '#0284c7');
    sketchPolygon(ctx, [[-46, -12], [-40, -12], [-37, 0], [-44, 0]], 875, '#facc15', PENCIL, 1.25);

    // Spinning tail rotor
    const tailRotorH = Math.abs(Math.sin(elapsed * 30)) * 9 + 2;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-45, -6 - tailRotorH);
    ctx.lineTo(-45, -6 + tailRotorH);
    ctx.stroke();

    // Rounded sky-blue & yellow night chopper cabin
    sketchEllipse(ctx, 4, 0, 25, 13, 878, '#38bdf8', PENCIL, 1.65, 0.5, '#0284c7');
    // Glowing cockpit bubble at front
    sketchEllipse(ctx, 16, -2.5, 11, 7.5, 880, '#fef9c3', PENCIL, 1.35, 0.2, '#fde68a');
    // Yellow stripe along fuselage side
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    sketchLine(ctx, -18, 4, 10, 4, 882, 0.25);

    // Top rotor mast & rapid spinning main rotor blades
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 2.2;
    sketchLine(ctx, 4, -13, 4, -19, 884, 0.15);
    const bladeSpan = 20 + Math.abs(Math.sin(elapsed * 32)) * 28;
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(4 - bladeSpan, -19);
    ctx.lineTo(4 + bladeSpan, -19);
    ctx.stroke();
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.restore();
}

export function drawGhostCarrier(ctx, carrier, elapsed) {
    if (!carrier || !carrier.active) return;
    const bob = Math.sin(elapsed * 3.4) * 5.0;
    ctx.save();
    ctx.globalAlpha = typeof carrier.alpha === 'number' ? carrier.alpha : 1;
    ctx.translate(carrier.x, carrier.y + bob);
    if (carrier.dir < 0) {
        ctx.scale(-1, 1);
    }

    // Ethereal lavender-white glow aura
    const halo = ctx.createRadialGradient(0, -2, 8, 0, -2, 52);
    halo.addColorStop(0, 'rgba(224, 231, 255, 0.45)');
    halo.addColorStop(1, 'rgba(224, 231, 255, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, -2, 52, 0, Math.PI * 2);
    ctx.fill();

    // Trailing floating ghost wisps behind body
    ctx.save();
    for (let i = 0; i < 4; i++) {
        ctx.globalAlpha = 0.55 - i * 0.11;
        ctx.fillStyle = '#e0e7ff';
        const wx = -28 - i * 11;
        const wy = Math.sin(elapsed * 5 + i * 1.4) * 5;
        ctx.beginPath();
        ctx.arc(wx, wy, 4.2 - i * 0.7, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();

    // Billowy hand-drawn ghost silhouette with wavy scalloped bottom hem
    const w1 = Math.sin(elapsed * 7) * 2.5;
    const w2 = Math.cos(elapsed * 7) * 2.5;
    const traceGhost = () => {
        ctx.beginPath();
        ctx.moveTo(-22, 10 + w1);
        ctx.bezierCurveTo(-26, -12, -16, -28, 2, -28);
        ctx.bezierCurveTo(18, -28, 26, -12, 23, 11 + w2);
        ctx.quadraticCurveTo(16, 19 - w1, 9, 10 + w1);
        ctx.quadraticCurveTo(2, 2, -5, 11 - w2);
        ctx.quadraticCurveTo(-13, 19 + w2, -22, 10 + w1);
        ctx.closePath();
    };

    ctx.save();
    traceGhost();
    ctx.fillStyle = '#f5f3ff';
    ctx.fill();
    ctx.clip();
    pencilHatchClip(ctx, -28, -30, 28, 22, '#ddd6fe', 892, 4.5, 0.35);
    ctx.restore();

    traceGhost();
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.65;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Cute outstretched ghost arms
    ctx.fillStyle = '#f5f3ff';
    sketchEllipse(ctx, 22, -4, 7.5, 4.0, 894, '#f5f3ff', PENCIL, 1.35, 0.15);
    sketchEllipse(ctx, -18, -2, 6.5, 3.6, 895, '#f5f3ff', PENCIL, 1.35, 0.15);

    // Friendly wide storybook eyes + rosy glow cheeks + 'o' mouth
    ctx.save();
    ctx.globalAlpha = 0.45;
    ctx.fillStyle = '#c4b5fd';
    ctx.beginPath();
    ctx.ellipse(2, -5, 3.0, 1.8, 0, 0, Math.PI * 2);
    ctx.ellipse(15, -5, 2.8, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath();
    ctx.arc(4, -10, 2.7, 0, Math.PI * 2);
    ctx.arc(13, -10, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(4.8, -11, 0.9, 0, Math.PI * 2);
    ctx.arc(13.8, -11, 0.9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#c4b5fd';
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(9, -3.2, 2.4, 3.0, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
}

export function drawUfoCarrier(ctx, ufo, elapsed) {
    if (!ufo || !ufo.active) return;
    const bob = Math.sin(elapsed * 4.2) * 3.5;
    ctx.save();
    ctx.globalAlpha = typeof ufo.alpha === 'number' ? ufo.alpha : 1;
    ctx.translate(ufo.x, ufo.y + bob);

    // Soft glowing alien tractor aura underneath saucer
    const beam = ctx.createRadialGradient(0, 10, 4, 0, 12, 34);
    beam.addColorStop(0, 'rgba(94, 234, 212, 0.42)');
    beam.addColorStop(1, 'rgba(94, 234, 212, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.ellipse(0, 14, 30, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Translucent cyan glass cockpit dome + little green alien pilot inside
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, -10, 19, Math.PI, 0, false);
    ctx.closePath();
    ctx.fillStyle = 'rgba(186, 230, 253, 0.78)';
    ctx.fill();
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Cute green alien pilot silhouette peeking through glass
    sketchEllipse(ctx, 0, -14.5, 6.2, 6.8, 940, '#4ade80', PENCIL, 1.15);
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(-2.2, -15, 1.3, 1.8, -0.2, 0, Math.PI * 2);
    ctx.ellipse(2.2, -15, 1.3, 1.8, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-2.5, -20.8);
    ctx.lineTo(-4.5, -24.5);
    ctx.moveTo(2.5, -20.8);
    ctx.lineTo(4.5, -24.5);
    ctx.stroke();
    ctx.restore();

    // Lower metallic saucer belly + sleek upper disc hull
    sketchEllipse(ctx, 0, 4.5, 24, 7.5, 944, '#64748b', PENCIL, 1.45, 0.25, '#475569');
    sketchEllipse(ctx, 0, -2.5, 38, 11.5, 946, '#cbd5e1', PENCIL, 1.65, 0.35, '#94a3b8');

    // Animated blinking neon UFO rim lights
    const palette = ['#4ade80', '#38bdf8', '#fde047'];
    const tick = Math.floor(elapsed * 5);
    for (let i = -2; i <= 2; i++) {
        const lx = i * 13.5;
        const ly = Math.abs(i) === 2 ? -1 : 1.8;
        ctx.fillStyle = palette[(tick + i + 3) % palette.length];
        ctx.beginPath();
        ctx.arc(lx, ly, 2.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 0.8;
        ctx.stroke();
    }

    ctx.restore();
}

export function drawWoodenBox(ctx, box, elapsed, canvasWidth = 1280) {
    if (!box) return;

    const w = 52;
    const h = 46;
    const isSliding = box.pondPhase === 'sliding';
    const isFloating = box.pondPhase === 'floating';
    const isSinking = box.pondPhase === 'sinking';
    const isRestingLow = isSinking && box.sinkStage === 'resting';
    const inWaterline = isSliding || isFloating || isSinking;
    const isPond = inWaterline;
    const isAirOrFading = box.pondPhase === 'air' || box.pondPhase === 'fading';
    const bob = isFloating
        ? Math.sin(elapsed * 2.2 + box.id) * 2.2
        : (isRestingLow ? Math.sin(elapsed * 1.9 + box.id) * 1.3 : 0);
    const sinkY = (isSinking || isSliding) ? (box.sinkDepth || 0) : 0;

    let landTilt = 0;
    let landShiftX = 0;
    let landScaleX = 1;
    let landScaleY = 1;
    let landBounceY = 0;
    let dustProgress = -1;
    const landDur = box.landAnimDuration || 0.68;
    if (box.pondPhase === 'ground' && typeof box.landAnimAge === 'number' && box.landAnimAge < landDur) {
        const p = Math.max(0, Math.min(1, box.landAnimAge / landDur));
        const dir = box.landDir || 1;
        const decay = Math.pow(1 - p, 2.1);
        const osc = Math.sin(p * Math.PI * 3.5);
        landTilt = dir * osc * 0.145 * decay;
        landShiftX = dir * osc * 4.5 * decay;
        if (p < 0.22) {
            const sq = Math.sin((p / 0.22) * Math.PI) * 0.11;
            landScaleX = 1 + sq;
            landScaleY = 1 - sq;
        }
        if (p > 0.14 && p < 0.42) {
            landBounceY = -Math.sin(((p - 0.14) / 0.28) * Math.PI) * 2.5;
        }
        if (p < 0.42) {
            dustProgress = p / 0.42;
        }
    }

    const tilt = isFloating ? Math.sin(elapsed * 1.7 + box.id) * 0.045 : (isSinking ? 0.08 : landTilt);
    const scale = isAirOrFading ? (box.scale ?? 1) : 1;
    const x = box.x;
    const y = box.y;

    ctx.save();
    if (typeof box.alpha === 'number' && box.alpha < 1) {
        ctx.globalAlpha = Math.max(0, box.alpha);
    }

    // Ground shadow only while on or descending onto the park grass
    if (!isPond && box.groundY) {
        const air = Math.max(0, box.groundY - y);
        const s = Math.max(0.35, 1 - air / 220) * scale;
        ctx.save();
        ctx.fillStyle = `rgba(68, 64, 60, ${(0.16 * s).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(x + landShiftX * 0.7, box.groundY + 2, 26 * s * landScaleX, 5 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    // Brief ground-impact dust puffs expanding from both bottom corners
    if (dustProgress >= 0) {
        const puffAlpha = (1 - dustProgress) * 0.45;
        const spread = 6 + dustProgress * 16;
        const lift = dustProgress * 7;
        const r = 4.8 - dustProgress * 1.6;
        ctx.save();
        ctx.fillStyle = `rgba(168, 162, 158, ${puffAlpha.toFixed(3)})`;
        for (const side of [-1, 1]) {
            const px = x + side * (w * 0.42 + spread);
            const py = y - 2 - lift;
            ctx.beginPath();
            ctx.arc(px, py, Math.max(1.5, r), 0, Math.PI * 2);
            ctx.arc(px - side * 5, py + 2, Math.max(1.2, r * 0.72), 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    ctx.translate(x + landShiftX, y + landBounceY);
    if (scale !== 1 || landScaleX !== 1 || landScaleY !== 1) {
        ctx.scale(scale * landScaleX, scale * landScaleY);
    }

    if (inWaterline) {
        // Clip strictly at the fixed pond waterline so floating & sinking crates submerge cleanly without fading
        ctx.save();
        ctx.beginPath();
        ctx.rect(-w * 1.3, -h - 48, w * 2.6, h + 37);
        ctx.clip();
        ctx.translate(0, sinkY + bob);
    }

    if (tilt !== 0) {
        ctx.rotate(tilt);
    }

    // Little hand-drawn parachute once box expands out from the airplane tail
    if (!box.landed && isAirOrFading && scale >= 0.45) {
        const sway = Math.sin(elapsed * 4 + box.id) * 0.08;
        ctx.save();
        ctx.globalAlpha *= Math.min(1, (scale - 0.45) / 0.35);
        ctx.rotate(sway);
        ctx.strokeStyle = PENCIL_LIGHT;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-18, -h);
        ctx.lineTo(-24, -h - 30);
        ctx.moveTo(0, -h);
        ctx.lineTo(0, -h - 34);
        ctx.moveTo(18, -h);
        ctx.lineTo(24, -h - 30);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, -h - 28, 25, Math.PI, 0);
        ctx.closePath();
        ctx.fillStyle = '#fef3c7';
        ctx.fill();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
    }

    // Shimmering rays from the sky highlighting the landed correct box (Mrs. Nicole's phone hint)
    if (!isPond && box.hintHighlighted && !box.opened && box.landed) {
        const beamPulse = 0.78 + 0.22 * Math.sin(elapsed * 5.2);
        const beamTop = -(y + landBounceY) - 24;
        ctx.save();
        const beamGrad = ctx.createLinearGradient(0, beamTop, 0, 6);
        beamGrad.addColorStop(0, 'rgba(254, 240, 138, 0.03)');
        beamGrad.addColorStop(0.55, `rgba(253, 224, 71, ${(0.22 * beamPulse).toFixed(3)})`);
        beamGrad.addColorStop(1, `rgba(250, 204, 21, ${(0.42 * beamPulse).toFixed(3)})`);
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(-38, beamTop);
        ctx.lineTo(38, beamTop);
        ctx.lineTo(46, 4);
        ctx.lineTo(-46, 4);
        ctx.closePath();
        ctx.fill();

        // Three inner luminous sunbeam shafts + sparkle motes
        ctx.fillStyle = `rgba(255, 251, 235, ${(0.24 * beamPulse).toFixed(3)})`;
        for (const [tx, bx0, bx1] of [[-18, -28, -14], [0, -10, 10], [18, 14, 28]]) {
            ctx.beginPath();
            ctx.moveTo(tx - 6, beamTop);
            ctx.lineTo(tx + 6, beamTop);
            ctx.lineTo(bx1, 2);
            ctx.lineTo(bx0, 2);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#fef08a';
        for (let i = 0; i < 4; i++) {
            const spX = -22 + i * 15 + Math.sin(elapsed * 2.7 + i) * 4;
            const spY = -h - 14 - ((elapsed * 28 + i * 19) % 44);
            ctx.beginPath();
            ctx.arc(spX, spY, 2.2, 0, Math.PI * 2);
            ctx.fill();
        }

        // Golden aura around the crate itself
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 12 * beamPulse;
        sketchRoundedRect(ctx, -w * 0.5 - 5, -h - 5, w + 10, h + 10, 9, box.id * 29, null, '#facc15', 2.8);
        ctx.restore();
    }

    // Gentle highlight when player is standing right beside and facing the box
    if (!isPond && box.canOpen && !box.opened && box.landed) {
        ctx.save();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.6;
        ctx.globalAlpha *= 0.8;
        sketchRoundedRect(ctx, -w * 0.5 - 4, -h - 4, w + 8, h + 8, 8, box.id * 17, null, '#f59e0b', 2.2);
        ctx.restore();
    }

    // Crate body (supports wood crate, Santa gift wrap, mystical Ghost box, and sci-fi UFO crate)
    const topY = -h;
    const leftX = -w * 0.5;
    const theme = box.boxTheme || (box.fromSanta ? 'santa' : 'wood');
    const isSantaBox = theme === 'santa';
    const isGhostBox = theme === 'ghost';
    const isUfoBox = theme === 'ufo';

    const bodyFill = isSantaBox ? '#dc2626' : (isGhostBox ? '#6366f1' : (isUfoBox ? '#14b8a6' : '#deb072'));
    const bodyHatch = isSantaBox ? '#b91c1c' : (isGhostBox ? '#4f46e5' : (isUfoBox ? '#0f766e' : '#b97b38'));
    const openRimFill = isSantaBox ? '#b91c1c' : (isGhostBox ? '#4f46e5' : (isUfoBox ? '#0f766e' : '#d99b52'));
    const openRimHatch = isSantaBox ? '#991b1b' : (isGhostBox ? '#4338ca' : (isUfoBox ? '#115e59' : '#b4742d'));
    const openLidFill = isSantaBox ? '#ef4444' : (isGhostBox ? '#818cf8' : (isUfoBox ? '#2dd4bf' : '#e7b16a'));

    if (box.opened) {
        sketchRoundedRect(ctx, leftX + 3, topY + 6, w - 6, h - 8, 4, box.id * 29 + 1, isGhostBox ? '#312e81' : (isUfoBox ? '#134e4a' : '#57361c'), PENCIL, 1.4);
        sketchRoundedRect(ctx, leftX, topY + 14, w, h - 14, 4, box.id * 29 + 2, openRimFill, PENCIL, 1.65, openRimHatch);
        ctx.save();
        ctx.translate(leftX + 2, topY + 8);
        ctx.rotate(-0.62);
        sketchRoundedRect(ctx, 0, -9, w - 4, 9, 3, box.id * 29 + 3, openLidFill, PENCIL, 1.5);
        ctx.restore();
    } else {
        sketchRoundedRect(ctx, leftX, topY, w, h, 4, box.id * 29, bodyFill, PENCIL, 1.75, bodyHatch);
        if (isSantaBox) {
            ctx.fillStyle = '#facc15';
            ctx.strokeStyle = '#ca8a04';
            ctx.lineWidth = 1.1;
            ctx.fillRect(-3.5, topY + 1, 7, h - 2);
            ctx.strokeRect(-3.5, topY + 1, 7, h - 2);
            ctx.fillRect(leftX + 1, topY + h * 0.45 - 3, w - 2, 6);
            ctx.strokeRect(leftX + 1, topY + h * 0.45 - 3, w - 2, 6);
            sketchEllipse(ctx, -6.5, topY - 2, 5.5, 3.2, box.id * 37, '#facc15', '#ca8a04', 1.2);
            sketchEllipse(ctx, 6.5, topY - 2, 5.5, 3.2, box.id * 38, '#facc15', '#ca8a04', 1.2);
        } else if (isGhostBox || isUfoBox) {
            ctx.strokeStyle = isUfoBox ? '#a7f3d0' : '#c7d2fe';
            ctx.lineWidth = 1.6;
            sketchLine(ctx, leftX + 3, topY + 9, leftX + w - 3, topY + 9, box.id * 31 + 1, 0.3);
            sketchLine(ctx, leftX + 3, topY + h - 8, leftX + w - 3, topY + h - 8, box.id * 31 + 2, 0.3);
            ctx.fillStyle = isUfoBox ? '#bef264' : '#e0e7ff';
            for (const [sx, sy] of [
                [leftX + 6, topY + 5],
                [leftX + w - 6, topY + 5],
                [leftX + 6, topY + h - 4.5],
                [leftX + w - 6, topY + h - 4.5],
            ]) {
                ctx.beginPath();
                ctx.arc(sx, sy, 1.8, 0, Math.PI * 2);
                ctx.fill();
            }
        } else {
            ctx.strokeStyle = '#925d25';
            ctx.lineWidth = 1.25;
            sketchLine(ctx, leftX + 3, topY + 11, leftX + w - 3, topY + 11, box.id * 31 + 1, 0.35);
            sketchLine(ctx, leftX + 3, topY + h - 10, leftX + w - 3, topY + h - 10, box.id * 31 + 2, 0.35);
            sketchLine(ctx, leftX + 5, topY + 4, leftX + w - 5, topY + h - 4, box.id * 31 + 3, 0.4);
            ctx.fillStyle = PENCIL;
            for (const [nx, ny] of [
                [leftX + 5.5, topY + 5.5],
                [leftX + w - 5.5, topY + 5.5],
                [leftX + 5.5, topY + h - 5.5],
                [leftX + w - 5.5, topY + h - 5.5],
            ]) {
                ctx.beginPath();
                ctx.arc(nx, ny, 1.35, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    // Prominent parchment number label centered on crate front (widens smoothly for 2- to 4-digit values)
    const valStr = String(box.value);
    const digits = valStr.length;
    const labelW = digits >= 4 ? 44 : (digits === 3 ? 40 : (digits === 2 ? 34 : 28));
    const labelH = 22;
    const labelY = box.opened ? topY + 18 : topY + 12;
    sketchRoundedRect(ctx, -labelW * 0.5, labelY, labelW, labelH, 5, box.id * 41, '#fffef7', PENCIL, 1.45);

    ctx.fillStyle = INK;
    ctx.font = `700 ${digits >= 4 ? 12.5 : (digits === 3 ? 14 : (digits === 2 ? 16 : 17))}px "Comfortaa", "Trebuchet MS", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(valStr, 0, labelY + labelH * 0.5 + 1);

    if (inWaterline) {
        ctx.restore();
        const rippleFade = isSinking ? Math.max(0, 1 - Math.max(0, sinkY - 56) / 20) : 1;
        if (rippleFade > 0.02) {
            ctx.save();
            ctx.globalAlpha = 0.78 * rippleFade;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.ellipse(0, -10.5, 29, 3.8, 0, 0.15, Math.PI - 0.15);
            ctx.stroke();
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.ellipse(0, -9.2, 32, 4.4, 0, 0.25, Math.PI - 0.25);
            ctx.stroke();
            ctx.restore();
        }
        // Subtle rising air bubbles while the crate actively sinks into the water
        if (isSinking && !isRestingLow && sinkY < 74) {
            ctx.save();
            ctx.strokeStyle = '#ffffff';
            ctx.fillStyle = 'rgba(255,255,255,0.55)';
            ctx.lineWidth = 1.1;
            for (let b = 0; b < 3; b++) {
                const bx = (b - 1) * 11 + Math.sin(elapsed * 4 + b * 2 + box.id) * 2.5;
                const phase = (elapsed * 1.6 + b * 0.37) % 1;
                const by = -12 - phase * 18;
                const br = 2.1 + (b % 2) * 0.9;
                ctx.globalAlpha = 0.85 * (1 - phase);
                ctx.beginPath();
                ctx.arc(bx, by, br, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            }
            ctx.restore();
        }
    }

    ctx.restore();
}

export function drawApple(ctx, apple, elapsed) {
    if (!apple) return;
    const isSliding = apple.pondPhase === 'sliding';
    const isFloating = apple.pondPhase === 'floating';
    const isSinking = apple.pondPhase === 'sinking';
    const inWaterline = isSliding || isFloating || isSinking;
    const bob = isFloating ? Math.sin(elapsed * 2.5 + apple.seed) * 1.8 : 0;
    const sinkY = inWaterline ? (apple.sinkDepth || 0) : 0;
    const { x, y, r = 10, rotten = false, rot = 0, tint = 0 } = apple;

    ctx.save();
    if (typeof apple.alpha === 'number' && apple.alpha < 1) {
        ctx.globalAlpha = Math.max(0, apple.alpha);
    }
    ctx.translate(x, y);

    if (inWaterline) {
        // Clip strictly at the fixed pond waterline while floating/sinking
        ctx.save();
        ctx.beginPath();
        ctx.rect(-r * 2.2, -r * 2.8, r * 4.4, r * 3.15);
        ctx.clip();
        ctx.translate(0, sinkY + bob);
    }

    ctx.rotate(inWaterline ? Math.sin(elapsed * 1.9 + apple.seed) * 0.12 : rot);

    const rewardKind = apple.rewardKind || 'apple';
    if (rewardKind === 'candyCane') {
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 5.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, r * 0.9);
        ctx.lineTo(0, -r * 0.45);
        ctx.arc(4.2, -r * 0.45, 4.2, Math.PI, 0, false);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3.4;
        ctx.stroke();

        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3.2;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
    } else if (rewardKind === 'lollipop') {
        ctx.strokeStyle = PENCIL_LIGHT;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(0, 2);
        ctx.lineTo(0, r * 1.15);
        ctx.stroke();
        const swirlFill = tint > 0.5 ? '#f472b6' : '#38bdf8';
        sketchEllipse(ctx, 0, -2, r * 0.78, r * 0.78, apple.seed, swirlFill, PENCIL, 1.3);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, -2, r * 0.42, 0.2, Math.PI * 1.6);
        ctx.stroke();
    } else if (rewardKind === 'wrappedCandy') {
        const candyColor = tint > 0.5 ? '#14b8a6' : '#a855f7';
        sketchPolygon(ctx, [[-11, -4], [-6, 0], [-11, 4]], apple.seed + 1, '#facc15', PENCIL, 1.1);
        sketchPolygon(ctx, [[11, -4], [6, 0], [11, 4]], apple.seed + 2, '#facc15', PENCIL, 1.1);
        sketchEllipse(ctx, 0, 0, 6.8, 5.2, apple.seed, candyColor, PENCIL, 1.35);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.3;
        sketchLine(ctx, -2, -4, 1, 4, apple.seed + 3, 0.15);
    } else if (rewardKind === 'snowflake') {
        ctx.save();
        // Crisp 6-pointed sky-blue & frost-white alpine snowflake crystal
        for (let i = 0; i < 6; i++) {
            ctx.save();
            ctx.rotate((i * Math.PI) / 3);
            ctx.strokeStyle = '#0284c7';
            ctx.lineWidth = 2.1;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -r * 0.96);
            ctx.moveTo(0, -r * 0.52);
            ctx.lineTo(-r * 0.28, -r * 0.78);
            ctx.moveTo(0, -r * 0.52);
            ctx.lineTo(r * 0.28, -r * 0.78);
            ctx.stroke();

            ctx.strokeStyle = '#e0f2fe';
            ctx.lineWidth = 1.05;
            ctx.stroke();
            ctx.restore();
        }
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    } else if (rewardKind === 'mitten') {
        const mitFill = tint > 0.5 ? '#f43f5e' : '#0ea5e9';
        const mitHatch = tint > 0.5 ? '#e11d48' : '#0284c7';
        ctx.save();
        // Cozy winter mitten body + thumb bump
        ctx.fillStyle = mitFill;
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.roundRect(-5.2, -r * 0.95, 10.4, r * 1.45, 5.2);
        ctx.fill();
        ctx.stroke();
        sketchEllipse(ctx, -6.2, -1.2, 3.0, 2.4, apple.seed + 2, mitHatch, PENCIL, 1.15);
        // Fluffy white ribbed cuff at wrist
        sketchRoundedRect(ctx, -6.0, r * 0.35, 12.0, 4.4, 2.0, apple.seed + 4, '#ffffff', PENCIL, 1.2);
        ctx.restore();
    } else if (rewardKind === 'beanie') {
        const hatFill = tint > 0.5 ? '#8b5cf6' : '#f97316';
        const hatStripe = tint > 0.5 ? '#ddd6fe' : '#fef3c7';
        ctx.save();
        // Fluffy pom-pom on top
        sketchEllipse(ctx, 0, -r * 0.85, 3.2, 3.2, apple.seed + 1, '#ffffff', PENCIL, 1.15);
        // Cozy domed knit beanie
        ctx.fillStyle = hatFill;
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.arc(0, 2.5, 8.8, Math.PI, 0, false);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = hatStripe;
        ctx.fillRect(-7.6, -1.6, 15.2, 2.2);
        // Folded white ribbed brim
        sketchRoundedRect(ctx, -9.8, 1.5, 19.6, 4.5, 2.0, apple.seed + 3, '#ffffff', PENCIL, 1.25);
        ctx.restore();
    } else if (rewardKind === 'teddyBear') {
        sketchEllipse(ctx, -5, -7, 2.8, 2.8, apple.seed + 1, '#d97706', PENCIL, 1.1);
        sketchEllipse(ctx, 5, -7, 2.8, 2.8, apple.seed + 2, '#d97706', PENCIL, 1.1);
        sketchEllipse(ctx, 0, 3, 6.4, 6.2, apple.seed + 3, '#d97706', PENCIL, 1.25, 0.25, '#b45309');
        sketchEllipse(ctx, 0, -4, 6.0, 5.2, apple.seed + 4, '#d97706', PENCIL, 1.25);
        sketchEllipse(ctx, 0, -2.5, 2.6, 2.0, apple.seed + 5, '#fef3c7', PENCIL_LIGHT, 0.8);
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(-2.2, -5.2, 0.9, 0, Math.PI * 2);
        ctx.arc(2.2, -5.2, 0.9, 0, Math.PI * 2);
        ctx.fill();
    } else if (rewardKind === 'toyCar') {
        sketchRoundedRect(ctx, -10, -2, 20, 7.5, 2.5, apple.seed + 1, '#ef4444', PENCIL, 1.3);
        sketchPolygon(ctx, [[-6, -2], [-3, -7], [4, -7], [7, -2]], apple.seed + 2, '#bae6fd', PENCIL, 1.2);
        ctx.fillStyle = '#1c1917';
        ctx.beginPath();
        ctx.arc(-5.5, 6, 2.8, 0, Math.PI * 2);
        ctx.arc(5.5, 6, 2.8, 0, Math.PI * 2);
        ctx.fill();
    } else if (rewardKind === 'star') {
        // Glowing hand-drawn 5-point night star reward from correct Ghost boxes
        const twinkle = 1 + Math.sin(elapsed * 7.5 + apple.seed) * 0.07;
        ctx.scale(twinkle, twinkle);
        ctx.save();
        const g = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 1.65);
        g.addColorStop(0, 'rgba(254, 240, 138, 0.58)');
        g.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.beginPath();
        const outerR = r * 1.12;
        const innerR = r * 0.48;
        for (let p = 0; p < 10; p++) {
            const rad = p % 2 === 0 ? outerR : innerR;
            const ang = (p * Math.PI) / 5 - Math.PI / 2;
            const px = Math.cos(ang) * rad;
            const py = Math.sin(ang) * rad;
            if (p === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = tint > 0.72 ? '#bae6fd' : '#fde047';
        ctx.fill();
        ctx.strokeStyle = tint > 0.72 ? '#0284c7' : '#ca8a04';
        ctx.lineWidth = 1.75;
        ctx.lineJoin = 'round';
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, -1, Math.max(2.2, r * 0.2), 0, Math.PI * 2);
        ctx.fill();
    } else if (rewardKind === 'beachBall') {
        // Hand-drawn colorful beach volleyball / beach ball
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.clip();

        // Red & blue curved side panels + sunny yellow center wedge
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.ellipse(-r * 0.56, 0, r * 0.52, r * 1.05, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.ellipse(r * 0.56, 0, r * 0.52, r * 1.05, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, r * 1.05, -0.58 * Math.PI, -0.42 * Math.PI);
        ctx.closePath();
        ctx.fill();

        // Curved seam lines across the panels
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.arc(-r * 0.52, 0, r * 0.92, -0.42 * Math.PI, 0.42 * Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(r * 0.52, 0, r * 0.92, 0.58 * Math.PI, 1.42 * Math.PI);
        ctx.stroke();

        // Central white top cap dot
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, -r * 0.08, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.4;
        ctx.stroke();
    } else if (rewardKind === 'basketball') {
        sketchEllipse(ctx, 0, 0, r, r, apple.seed, '#f97316', PENCIL, 1.45, 0.45, '#ea580c');
        ctx.strokeStyle = '#431407';
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(-r, 0);
        ctx.lineTo(r, 0);
        ctx.moveTo(0, -r);
        ctx.lineTo(0, r);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-r * 0.72, 0, r * 0.78, -0.35 * Math.PI, 0.35 * Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(r * 0.72, 0, r * 0.78, 0.65 * Math.PI, 1.35 * Math.PI);
        ctx.stroke();
    } else if (rewardKind === 'pencil') {
        ctx.rotate(0.45);
        sketchRoundedRect(ctx, -9.5, -2.8, 14, 5.6, 1.2, apple.seed, '#facc15', PENCIL, 1.2);
        sketchPolygon(ctx, [[4.5, -2.8], [10.5, 0], [4.5, 2.8]], apple.seed + 2, '#fde68a', PENCIL, 1.1);
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.moveTo(8.5, -1.0);
        ctx.lineTo(10.8, 0);
        ctx.lineTo(8.5, 1.0);
        ctx.closePath();
        ctx.fill();
        sketchRoundedRect(ctx, -12.5, -2.7, 3.2, 5.4, 1, apple.seed + 3, '#cbd5e1', PENCIL, 1.0);
        sketchRoundedRect(ctx, -15.2, -2.6, 2.8, 5.2, 1.2, apple.seed + 4, '#fda4af', PENCIL, 1.0);
    } else if (rewardKind === 'notebook') {
        const cover = tint > 0.5 ? '#a855f7' : '#38bdf8';
        const coverHatch = tint > 0.5 ? '#7e22ce' : '#0284c7';
        sketchRoundedRect(ctx, -7.5, -9, 15, 18, 2.2, apple.seed, cover, PENCIL, 1.35, coverHatch);
        sketchRoundedRect(ctx, -3.5, -5, 8.5, 5.5, 1.2, apple.seed + 2, '#ffffff', PENCIL_LIGHT, 0.9);
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.3;
        for (const ry of [-6, -2, 2, 6]) {
            ctx.beginPath();
            ctx.moveTo(-9, ry);
            ctx.lineTo(-5.5, ry);
            ctx.stroke();
        }
    } else if (rewardKind === 'planet') {
        // Miniature purple ringed Saturn planet from UFO boxes
        sketchEllipse(ctx, 0, 0, r * 0.85, r * 0.85, apple.seed, '#a855f7', PENCIL, 1.35, 0.4, '#7e22ce');
        ctx.save();
        ctx.rotate(-0.32);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 1.4, r * 0.38, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#ca8a04';
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.restore();
    } else if (rewardKind === 'rocket') {
        ctx.rotate(-0.35);
        // Little fiery exhaust flame
        sketchPolygon(ctx, [[-3, 6], [0, 12], [3, 6]], apple.seed + 1, '#fb923c', '#fde047', 1.0);
        // Fins + sleek rocket fuselage + red nose cone
        sketchPolygon(ctx, [[-4.5, 2], [-8.5, 7], [-4, 6]], apple.seed + 2, '#ef4444', PENCIL, 1.0);
        sketchPolygon(ctx, [[4.5, 2], [8.5, 7], [4, 6]], apple.seed + 3, '#ef4444', PENCIL, 1.0);
        sketchEllipse(ctx, 0, -1, 4.8, 8.2, apple.seed + 4, '#f8fafc', PENCIL, 1.25);
        sketchPolygon(ctx, [[-3.8, -6], [0, -12.5], [3.8, -6]], apple.seed + 5, '#ef4444', PENCIL, 1.15);
        sketchEllipse(ctx, 0, -2, 2.2, 2.2, apple.seed + 6, '#38bdf8', PENCIL, 0.9);
    } else if (rewardKind === 'crystal') {
        // Faceted glowing cyan/teal alien crystal
        const pts = [[0, -11], [6.5, -4], [5, 7], [0, 10.5], [-5.5, 6], [-6, -4]];
        sketchPolygon(ctx, pts, apple.seed + 1, '#2dd4bf', '#0f766e', 1.35, 0.3, '#5eead4');
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.moveTo(-2, -6);
        ctx.lineTo(0, -1);
        ctx.lineTo(-1, 5);
        ctx.stroke();
    } else if (!rotten) {
        const bodyFill = tint > 0.68 ? '#84cc16' : '#ef4444';
        const hatchFill = tint > 0.68 ? '#4d7c0f' : '#b91c1c';
        // Plump crisp apple
        sketchEllipse(ctx, 0, 1, r, r * 0.94, apple.seed, bodyFill, PENCIL, 1.35, 0.5, hatchFill);
        // Gloss highlight
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.beginPath();
        ctx.ellipse(-r * 0.34, -r * 0.18, r * 0.22, r * 0.34, -0.35, 0, Math.PI * 2);
        ctx.fill();
        // Little twig stem + leaf
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.72);
        ctx.quadraticCurveTo(2, -r * 1.15, 3.5, -r * 1.25);
        ctx.stroke();

        ctx.fillStyle = '#4ade80';
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.ellipse(5, -r * 0.95, 4.2, 2.2, -0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    } else {
        // Bruised olive-brownish rotten apple
        sketchEllipse(ctx, 0, 1, r * 0.95, r * 0.88, apple.seed, '#787143', PENCIL, 1.35, 0.85, '#4d4a26');
        // Dark brown rot spots
        ctx.fillStyle = '#453218';
        ctx.beginPath();
        ctx.arc(-r * 0.32, r * 0.08, r * 0.28, 0, Math.PI * 2);
        ctx.arc(r * 0.36, -r * 0.12, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
        // Crooked dry stem
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.7);
        ctx.lineTo(-2.5, -r * 1.12);
        ctx.stroke();

        // Squiggly green stink fumes & buzzing fly above rotten apple
        ctx.rotate(-rot);
        ctx.strokeStyle = '#65a30d';
        ctx.lineWidth = 1.15;
        ctx.globalAlpha *= 0.75;
        for (const sx of [-4, 4]) {
            const wave = Math.sin(elapsed * 5 + apple.seed + sx) * 2.2;
            ctx.beginPath();
            ctx.moveTo(sx, -r - 3);
            ctx.quadraticCurveTo(sx + wave, -r - 9, sx - wave, -r - 15);
            ctx.stroke();
        }
        const flyX = Math.cos(elapsed * 7 + apple.seed) * 9;
        const flyY = -r - 14 + Math.sin(elapsed * 9 + apple.seed) * 4;
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(flyX, flyY, 1.6, 0, Math.PI * 2);
        ctx.fill();
    }

    if (inWaterline) {
        ctx.restore();
        const rippleFade = isSinking ? Math.max(0, 1 - Math.max(0, sinkY - 20) / 14) : 1;
        if (rippleFade > 0.02) {
            ctx.save();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.2;
            ctx.globalAlpha = 0.72 * rippleFade;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.35, r * 1.15, 2.2, 0, 0.15, Math.PI - 0.15);
            ctx.stroke();
            ctx.restore();
        }
    }

    ctx.restore();
}

export function drawBoxPiece(ctx, piece, elapsed) {
    if (!piece) return;
    const isSliding = piece.pondPhase === 'sliding';
    const isFloating = piece.pondPhase === 'floating';
    const isSinking = piece.pondPhase === 'sinking';
    const inWaterline = isSliding || isFloating || isSinking;
    const bob = isFloating ? Math.sin(elapsed * 2.4 + piece.seed) * 1.6 : 0;
    const sinkY = inWaterline ? (piece.sinkDepth || 0) : 0;
    const { x, y, shape = 'plank', rot = 0, seed = 100 } = piece;

    ctx.save();
    ctx.translate(x, y);

    if (inWaterline) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(-24, -26, 48, 28);
        ctx.clip();
        ctx.translate(0, sinkY + bob);
    }

    const angle = inWaterline ? rot * 0.15 + Math.sin(elapsed * 2.0 + seed) * 0.09 : rot;
    ctx.rotate(angle);

    const pTheme = piece.boxTheme || (piece.fromSanta ? 'santa' : 'wood');
    const isSantaPiece = pTheme === 'santa';
    const isGhostPiece = pTheme === 'ghost';
    const isUfoPiece = pTheme === 'ufo';
    const pieceFill = isSantaPiece ? '#dc2626' : (isGhostPiece ? '#6366f1' : (isUfoPiece ? '#14b8a6' : '#deb072'));
    const pieceHatch = isSantaPiece ? '#b91c1c' : (isGhostPiece ? '#4f46e5' : (isUfoPiece ? '#0f766e' : '#b97b38'));
    const cornerFill = isSantaPiece ? '#dc2626' : (isGhostPiece ? '#6366f1' : (isUfoPiece ? '#14b8a6' : '#d99b52'));
    const cornerHatch = isSantaPiece ? '#b91c1c' : (isGhostPiece ? '#4f46e5' : (isUfoPiece ? '#0f766e' : '#b4742d'));

    if (shape === 'label') {
        const boardPts = [
            [-14, -11],
            [12, -12],
            [15, -2],
            [12, 10],
            [-13, 11],
            [-16, 1],
        ];
        sketchPolygon(ctx, boardPts, seed, pieceFill, PENCIL, 1.4, 0.45, pieceHatch);
        // Torn parchment label corner showing part of crate
        const paperPts = [
            [-10, -8],
            [10, -9],
            [11, 5],
            [-3, 8],
            [-11, 6],
        ];
        sketchPolygon(ctx, paperPts, seed + 4, '#fffef7', PENCIL, 1.15, 0.2);
        if (piece.labelValue !== undefined && piece.labelValue !== null) {
            const pStr = String(piece.labelValue);
            const pFontSize = pStr.length >= 4 ? 8.5 : (pStr.length === 3 ? 10 : (pStr.length === 2 ? 12 : 13));
            ctx.fillStyle = INK;
            ctx.font = `700 ${pFontSize}px "Comfortaa", "Trebuchet MS", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(pStr, 0, -0.5);
        }
    } else if (shape === 'corner') {
        const cornerPts = [
            [-11, -9],
            [11, -10],
            [10, -2],
            [-2, 0],
            [-4, 10],
            [-12, 9],
        ];
        sketchPolygon(ctx, cornerPts, seed, cornerFill, PENCIL, 1.4, 0.45, cornerHatch);
        if (isSantaPiece) {
            ctx.strokeStyle = '#facc15';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(-7, -8);
            ctx.lineTo(-7, 8);
            ctx.stroke();
        } else if (isGhostPiece || isUfoPiece) {
            ctx.fillStyle = isUfoPiece ? '#bef264' : '#e0e7ff';
            ctx.beginPath();
            ctx.arc(-7.5, -5.5, 1.6, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillStyle = PENCIL;
            ctx.beginPath();
            ctx.arc(-7.5, -5.5, 1.2, 0, Math.PI * 2);
            ctx.fill();
        }
    } else {
        // Snapped crate slat / gift wrap / ghost / ufo box strip
        const plankPts = [
            [-15, -5],
            [13, -6],
            [16, -1],
            [11, 5],
            [-14, 5],
            [-11, 0],
        ];
        sketchPolygon(ctx, plankPts, seed, pieceFill, PENCIL, 1.4, 0.45, pieceHatch);
        if (isSantaPiece || isGhostPiece || isUfoPiece) {
            ctx.strokeStyle = isGhostPiece ? '#c7d2fe' : (isUfoPiece ? '#a7f3d0' : '#facc15');
            ctx.lineWidth = 2.2;
            sketchLine(ctx, -10, -0.5, 10, -1, seed + 2, 0.2);
        } else {
            ctx.strokeStyle = '#925d25';
            ctx.lineWidth = 1.05;
            sketchLine(ctx, -10, -1, 10, -1.5, seed + 2, 0.3);
            ctx.fillStyle = PENCIL;
            ctx.beginPath();
            ctx.arc(-10.5, 1.5, 1.1, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    if (inWaterline) {
        ctx.restore();
        const rippleFade = isSinking ? Math.max(0, 1 - Math.max(0, sinkY - 16) / 14) : 1;
        if (rippleFade > 0.02) {
            ctx.save();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.2;
            ctx.globalAlpha = 0.72 * rippleFade;
            ctx.beginPath();
            ctx.ellipse(0, 2.2, 16, 2.3, 0, 0.15, Math.PI - 0.15);
            ctx.stroke();
            ctx.restore();
        }
        if (isSinking && sinkY < 34) {
            ctx.save();
            ctx.strokeStyle = '#ffffff';
            ctx.fillStyle = 'rgba(255,255,255,0.55)';
            ctx.lineWidth = 1.0;
            for (let b = 0; b < 2; b++) {
                const bx = (b === 0 ? -5 : 5) + Math.sin(elapsed * 4 + b * 2 + seed) * 2;
                const phase = (elapsed * 1.7 + b * 0.45) % 1;
                const by = -2 - phase * 11;
                ctx.globalAlpha = 0.8 * (1 - phase);
                ctx.beginPath();
                ctx.arc(bx, by, 1.8, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            }
            ctx.restore();
        }
    }

    ctx.restore();
}

export function drawElf(ctx, elf, elapsed) {
    if (!elf) return;
    const facing = elf.dir < 0 ? -1 : 1;
    const isRunning = elf.phase === 'running';
    const hop = isRunning ? Math.abs(Math.sin(elf.runCycle || 0)) * 3.8 : 0;
    const stride = isRunning ? Math.sin(elf.runCycle || 0) * 6.5 : 2.5;

    ctx.save();
    ctx.globalAlpha = typeof elf.alpha === 'number' ? elf.alpha : 1;
    ctx.translate(elf.x, elf.y);

    ctx.fillStyle = 'rgba(68, 64, 60, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 1.5, 10, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(facing, 1);

    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    sketchLine(ctx, -2.5, -10 - hop, -3.5 - stride, -2 - hop * 0.3, elf.seed + 1, 0.15);
    sketchLine(ctx, 2.5, -10 - hop, 3.5 + stride, -2 - hop * 0.3, elf.seed + 2, 0.15);

    sketchPolygon(ctx, [[-6 - stride, -2], [1 - stride, -2], [3 - stride, -5], [-6 - stride, 0]], elf.seed + 3, '#dc2626', PENCIL, 1.1);
    sketchPolygon(ctx, [[0 + stride, -2], [7 + stride, -2], [9 + stride, -5.5], [1 + stride, 0]], elf.seed + 4, '#dc2626', PENCIL, 1.1);

    sketchPolygon(
        ctx,
        [[-6, -21 - hop], [6, -21 - hop], [7.5, -9.5 - hop], [-7.5, -9.5 - hop]],
        elf.seed + 5,
        '#16a34a',
        PENCIL,
        1.35,
        0.35,
        '#15803d'
    );
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(-6.8, -14.5 - hop, 13.6, 2.4);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-1.8, -15 - hop, 3.6, 3.4);

    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.6;
    sketchLine(ctx, 3, -19 - hop, 8 - stride * 0.5, -13 - hop, elf.seed + 7, 0.2);

    const hy = -26.5 - hop;
    sketchPolygon(ctx, [[-4.5, hy - 1], [-10, hy - 4], [-5, hy + 2]], elf.seed + 8, '#fde8d4', PENCIL, 1.0);
    sketchEllipse(ctx, 0.5, hy, 6.2, 5.8, elf.seed + 9, '#fde8d4', PENCIL, 1.35, 0.2);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(3.0, hy - 0.8, 1.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(2.5, hy + 2.0, 1.9, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    sketchPolygon(
        ctx,
        [[-5.5, hy - 3], [-12 - Math.sin(elapsed * 12) * 1.5, hy - 14], [1, hy - 11], [6.5, hy - 3]],
        elf.seed + 10,
        '#16a34a',
        PENCIL,
        1.3
    );
    sketchEllipse(ctx, 0.5, hy - 3.2, 6.8, 2.0, elf.seed + 11, '#dc2626', PENCIL, 1.05);
    sketchEllipse(ctx, -12.5, hy - 14.5, 2.3, 2.3, elf.seed + 12, '#facc15', PENCIL, 1.0);

    ctx.restore();
}

export function drawGoat(ctx, goat, elapsed) {
    if (!goat) return;
    const facing = goat.dir < 0 ? -1 : 1;
    const isRunning = goat.phase === 'running';
    const hop = isRunning ? Math.abs(Math.sin(goat.runCycle || 0)) * 5.0 : 0;
    const stride = isRunning ? Math.sin(goat.runCycle || 0) * 7.5 : 3.0;
    const bodyTilt = isRunning ? Math.cos(goat.runCycle || 0) * 0.08 : -0.12;

    const coats = [
        { fill: '#fafaf9', hatch: '#d6d3d1', farLeg: '#a8a29e', muzzle: '#fde8d4' },
        { fill: '#e7c89b', hatch: '#c99b63', farLeg: '#b89463', muzzle: '#f5deb3' },
        { fill: '#d6d3d1', hatch: '#a8a29e', farLeg: '#78716c', muzzle: '#f5f5f4' },
    ];
    const coat = coats[(goat.variant || 0) % coats.length];

    ctx.save();
    ctx.globalAlpha = typeof goat.alpha === 'number' ? goat.alpha : 1;
    ctx.translate(goat.x, goat.y);

    // Subtle ground shadow beneath bounding goat
    ctx.fillStyle = 'rgba(68, 64, 60, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 1.5, 14, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(facing, 1);

    const drawLeg = (hipX, hipY, footX, color) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        sketchLine(ctx, hipX, hipY, footX, -1.5 - hop * 0.35, goat.seed + Math.round(hipX * 3), 0.12);
        ctx.fillStyle = '#44403c';
        ctx.beginPath();
        ctx.ellipse(footX + 0.6, -1.2 - hop * 0.35, 2.3, 1.4, 0, 0, Math.PI * 2);
        ctx.fill();
    };

    // 1. Far-side hind & front legs
    drawLeg(-9, -12 - hop, -10.5 + stride * 0.85, coat.farLeg);
    drawLeg(5.5, -12 - hop, 7.5 - stride * 0.85, coat.farLeg);

    // 2. Tail & tilted plump body
    ctx.save();
    ctx.translate(-2, -16 - hop);
    ctx.rotate(bodyTilt);
    const tailWag = Math.sin(elapsed * 14 + goat.seed) * 1.4;
    sketchPolygon(
        ctx,
        [[-12, -3], [-18.5, -8.5 + tailWag], [-14.5, -0.5]],
        goat.seed + 11,
        coat.fill,
        PENCIL,
        1.15
    );
    sketchEllipse(ctx, 0, 0, 13.5, 8.2, goat.seed + 13, coat.fill, PENCIL, 1.4, 0.35, coat.hatch);
    ctx.restore();

    // 3. Near-side hind & front legs
    drawLeg(-7, -11.5 - hop, -8.5 - stride * 0.9, coat.fill);
    drawLeg(6.5, -11.5 - hop, 8.5 + stride * 0.9, coat.fill);

    // 4. Neck, drooping ear, curved horns, oblong snout, goatee & eye
    sketchPolygon(
        ctx,
        [[3, -17 - hop], [9.5, -24.5 - hop], [13.5, -21 - hop], [8.5, -13 - hop]],
        goat.seed + 17,
        coat.fill,
        PENCIL,
        1.25
    );

    const hx = 11.5;
    const hy = -23.5 - hop;

    // Ear behind head
    sketchEllipse(ctx, hx - 5.2, hy - 1.2, 4.2, 1.9, goat.seed + 19, coat.farLeg, PENCIL, 1.1);

    // Pair of curved little horns sweeping up and back
    for (const [dxOff, strokeW] of [[-1.6, 2.1], [0.8, 2.3]]) {
        ctx.strokeStyle = '#a8a29e';
        ctx.lineWidth = strokeW + 1.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(hx - 1.5 + dxOff, hy - 4.2);
        ctx.quadraticCurveTo(hx - 5.0 + dxOff, hy - 11.5, hx - 9.2 + dxOff, hy - 12.2);
        ctx.stroke();

        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.0;
        ctx.stroke();
    }

    // Head & muzzle snout
    sketchEllipse(ctx, hx + 1.0, hy + 0.2, 6.8, 4.9, goat.seed + 23, coat.fill, PENCIL, 1.35, 0.2);
    sketchEllipse(ctx, hx + 5.8, hy + 1.6, 3.6, 2.7, goat.seed + 29, coat.muzzle, PENCIL, 1.15);

    // Goatee tuft under chin
    sketchPolygon(
        ctx,
        [[hx + 3.2, hy + 3.8], [hx + 6.0, hy + 4.1], [hx + 4.3, hy + 8.6]],
        goat.seed + 31,
        coat.hatch,
        PENCIL,
        1.0
    );

    // Nostril & expressive eye
    ctx.fillStyle = PENCIL;
    ctx.beginPath();
    ctx.arc(hx + 7.7, hy + 1.1, 0.85, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(hx + 1.6, hy - 1.1, 1.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(hx + 2.0, hy - 1.5, 0.45, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

export function drawAlien(ctx, alien, elapsed) {
    if (!alien) return;
    const facing = alien.dir < 0 ? -1 : 1;
    const isRunning = alien.phase === 'running';
    const hop = isRunning ? Math.abs(Math.sin(alien.runCycle || 0)) * 4.5 : 0;
    const stride = isRunning ? Math.sin(alien.runCycle || 0) * 6.5 : 2.5;

    ctx.save();
    ctx.globalAlpha = typeof alien.alpha === 'number' ? alien.alpha : 1;
    ctx.translate(alien.x, alien.y);

    // Ground shadow
    ctx.fillStyle = 'rgba(68, 64, 60, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 1.5, 9.5, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(facing, 1);

    // Scurrying little green legs
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    sketchLine(ctx, -2.5, -10 - hop, -3.5 - stride, -1.5 - hop * 0.3, alien.seed + 1, 0.12);
    sketchLine(ctx, 2.5, -10 - hop, 3.5 + stride, -1.5 - hop * 0.3, alien.seed + 2, 0.12);
    sketchEllipse(ctx, -3.5 - stride, -1.2, 3.2, 1.6, alien.seed + 3, '#16a34a', PENCIL, 1.0);
    sketchEllipse(ctx, 3.8 + stride, -1.2, 3.2, 1.6, alien.seed + 4, '#16a34a', PENCIL, 1.0);

    // Metallic space suit tunic & glowing neon belt
    sketchPolygon(
        ctx,
        [[-5.5, -20.5 - hop], [5.5, -20.5 - hop], [6.5, -9 - hop], [-6.5, -9 - hop]],
        alien.seed + 5,
        '#94a3b8',
        PENCIL,
        1.3,
        0.35,
        '#64748b'
    );
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(-6, -13.5 - hop, 12, 2.2);

    // Waving little green arm
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2.2;
    sketchLine(ctx, 3.5, -18.5 - hop, 9 - stride * 0.5, -13 - hop, alien.seed + 7, 0.2);

    // Oversized oval green alien head + springy antennae
    const hy = -27.5 - hop;
    const antSway = Math.sin(elapsed * 12 + alien.seed) * 1.8;
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 1.4;
    sketchLine(ctx, -2.5, hy - 6, -5.5 + antSway, hy - 14.5, alien.seed + 8, 0.15);
    sketchLine(ctx, 2.5, hy - 6, 5.0 + antSway, hy - 14.5, alien.seed + 9, 0.15);
    sketchEllipse(ctx, -5.5 + antSway, hy - 15, 2.1, 2.1, alien.seed + 10, '#bef264', PENCIL, 0.9);
    sketchEllipse(ctx, 5.0 + antSway, hy - 15, 2.1, 2.1, alien.seed + 11, '#bef264', PENCIL, 0.9);

    sketchEllipse(ctx, 0.5, hy, 7.6, 6.8, alien.seed + 12, '#4ade80', PENCIL, 1.4, 0.3, '#22c55e');

    // Big shiny black almond eyes with white sparkles
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(-1.4, hy - 0.5, 2.1, 2.8, -0.2, 0, Math.PI * 2);
    ctx.ellipse(4.4, hy - 0.5, 2.1, 2.8, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-1.8, hy - 1.3, 0.75, 0, Math.PI * 2);
    ctx.arc(4.0, hy - 1.3, 0.75, 0, Math.PI * 2);
    ctx.fill();

    // Cheeky 'o' mouth
    ctx.strokeStyle = '#14532d';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(1.8, hy + 3.2, 1.4, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
}

export function drawSpirit(ctx, spirit, elapsed) {
    if (!spirit) return;
    const facing = spirit.dir < 0 ? -1 : 1;
    const wave = Math.sin(elapsed * 9 + spirit.seed) * 3.0;
    ctx.save();
    ctx.globalAlpha = typeof spirit.alpha === 'number' ? spirit.alpha : 1;
    ctx.translate(spirit.x, spirit.y);
    ctx.scale(facing, 1);

    // Translucent cyan-lavender spirit aura
    const glow = ctx.createRadialGradient(0, -4, 2, 0, -4, 22);
    glow.addColorStop(0, 'rgba(165, 243, 252, 0.52)');
    glow.addColorStop(1, 'rgba(165, 243, 252, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -4, 22, 0, Math.PI * 2);
    ctx.fill();

    // Tapering wisp tail & translucent rounded head
    ctx.beginPath();
    ctx.moveTo(-18, 2 + wave);
    ctx.quadraticCurveTo(-8, -14, 4, -14);
    ctx.bezierCurveTo(13, -14, 14, -1, 7, 3 - wave * 0.4);
    ctx.quadraticCurveTo(0, 6, -6, 3 + wave * 0.5);
    ctx.quadraticCurveTo(-12, 7, -18, 2 + wave);
    ctx.closePath();

    ctx.fillStyle = 'rgba(224, 242, 254, 0.88)';
    ctx.fill();
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 1.35;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Glowing little eyes & mischievous spirit expression
    ctx.fillStyle = '#312e81';
    ctx.beginPath();
    ctx.arc(3.2, -6.5, 1.6, 0, Math.PI * 2);
    ctx.arc(8.2, -6.5, 1.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(3.6, -7.0, 0.6, 0, Math.PI * 2);
    ctx.arc(8.6, -7.0, 0.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

export function drawYeti(ctx, yeti, elapsed) {
    if (!yeti) return;
    const facing = yeti.dir < 0 ? -1 : 1;
    const isRunning = yeti.phase === 'running';
    const hop = isRunning ? Math.abs(Math.sin(yeti.runCycle || 0)) * 3.8 : 0;
    const stride = isRunning ? Math.sin(yeti.runCycle || 0) * 6.0 : 2.2;

    ctx.save();
    ctx.globalAlpha = typeof yeti.alpha === 'number' ? yeti.alpha : 1;
    ctx.translate(yeti.x, yeti.y - hop);
    ctx.scale(facing, 1);

    // Big stompy furry legs & snow feet
    sketchEllipse(ctx, -3.5 - stride * 0.75, -3.0, 4.2, 3.0, yeti.seed + 1, '#e2e8f0', PENCIL, 1.25);
    sketchEllipse(ctx, 4.0 + stride * 0.75, -3.0, 4.2, 3.0, yeti.seed + 2, '#f8fafc', PENCIL, 1.25);

    // Swinging furry back arm
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    sketchLine(ctx, -6, -15, -11 - stride * 0.6, -9, yeti.seed + 3, 0.2);

    // Plump fluffy white/ice-blue Yeti body
    sketchEllipse(ctx, 0, -14.5, 10.2, 10.5, yeti.seed + 5, '#f8fafc', PENCIL, 1.5, 0.25, '#dbeafe');

    // Swinging furry front arm + ice-blue claws
    sketchLine(ctx, 6, -15, 11 + stride * 0.6, -9, yeti.seed + 6, 0.2);
    ctx.fillStyle = '#93c5fd';
    ctx.beginPath();
    ctx.arc(11.6 + stride * 0.6, -8.5, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Fluffy shaggy head
    const hy = -26.5;
    sketchEllipse(ctx, 0.5, hy, 8.8, 7.6, yeti.seed + 8, '#ffffff', PENCIL, 1.45, 0.2, '#e0f2fe');

    // Cute icy-grey curved Yeti horns
    sketchPolygon(ctx, [[-5.5, hy - 5.5], [-8.5, hy - 11], [-3.0, hy - 7.0]], yeti.seed + 10, '#cbd5e1', PENCIL, 1.2);
    sketchPolygon(ctx, [[5.5, hy - 5.5], [9.2, hy - 11], [3.5, hy - 7.0]], yeti.seed + 11, '#cbd5e1', PENCIL, 1.2);

    // Pale ice-blue Yeti face oval
    sketchEllipse(ctx, 2.2, hy + 0.5, 6.2, 4.8, yeti.seed + 12, '#bfdbfe', PENCIL_LIGHT, 1.0);

    // Dark eyes with white catchlights
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(0.5, hy - 0.5, 1.45, 0, Math.PI * 2);
    ctx.arc(4.8, hy - 0.5, 1.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0.8, hy - 1.0, 0.5, 0, Math.PI * 2);
    ctx.arc(5.1, hy - 1.0, 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Cheeky toothed grin
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.arc(2.6, hy + 1.8, 2.6, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(1.5, hy + 3.2, 1.2, 1.3);
    ctx.fillRect(3.2, hy + 3.2, 1.2, 1.3);

    ctx.restore();
}
