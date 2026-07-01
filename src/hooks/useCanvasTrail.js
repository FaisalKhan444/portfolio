import { useRef, useEffect } from 'react';
export function useCursorTrail(maxPoints = 60) {
    const pointsRef = useRef([]);
    useEffect(() => {
        const handle = (e) => {
            pointsRef.current.push({ x: e.clientX, y: e.clientY, age: Date.now() });
            if (pointsRef.current.length > maxPoints)
                pointsRef.current.shift();
        };
        window.addEventListener('mousemove', handle);
        return () => window.removeEventListener('mousemove', handle);
    }, [maxPoints]);
    return pointsRef;
}
export function useCanvasTrail(canvasRef, pointsRef) {
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        const ctx = canvas.getContext('2d');
        if (!ctx)
            return;
        let animId;
        const particles = [];
        let lastSpawn = 0;
        const resize = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.scale(dpr, dpr);
        };
        resize();
        window.addEventListener('resize', resize);
        const draw = () => {
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            const now = Date.now();
            const maxAge = 300;
            pointsRef.current = pointsRef.current.filter(p => now - p.age < maxAge);
            const pts = pointsRef.current;
            const themeColor = getComputedStyle(canvas)
                .getPropertyValue('--mauve').trim() || '#7F77DD';
            // --- Spawn particles at the newest cursor point ---
            if (pts.length >= 2 && now - lastSpawn > 16) {
                const head = pts[pts.length - 1];
                const count = Math.floor(Math.random() * 2) + 1; // 1–2 per frame
                for (let i = 0; i < count; i++) {
                    const angle = Math.random() * Math.PI * 2;
                    const speed = Math.random() * 0.6 + 0.2;
                    particles.push({
                        x: head.x + (Math.random() - 0.5) * 6,
                        y: head.y + (Math.random() - 0.5) * 6,
                        vx: Math.cos(angle) * speed,
                        vy: Math.sin(angle) * speed - 0.3, // slight upward drift
                        born: now,
                        life: 500 + Math.random() * 400,
                        r: Math.random() * 1.5 + 0.5
                    });
                }
                lastSpawn = now;
            }
            // --- Draw & age particles ---
            ctx.globalCompositeOperation = 'source-over';
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                const elapsed = now - p.born;
                if (elapsed > p.life) {
                    particles.splice(i, 1);
                    continue;
                }
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.012; // gentle gravity pull
                const t = elapsed / p.life; // 0 → 1 over lifetime
                const alpha = Math.sin(t * Math.PI) * 0.35; // fade in, then out
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.globalAlpha = alpha;
                ctx.fillStyle = themeColor;
                ctx.fill();
            }
            // --- Cursor rings (unchanged) ---
            if (pts.length > 0) {
                const head = pts[pts.length - 1];
                const prevHead = pts[pts.length - 2] || head;
                const speed = Math.hypot(head.x - prevHead.x, head.y - prevHead.y);
                const baseRadius = 12;
                const dynamicRadius = baseRadius + Math.min(speed * 0.8, 30);
                ctx.save();
                ctx.translate(head.x, head.y);
                ctx.beginPath();
                ctx.arc(0, 0, dynamicRadius, 0, Math.PI * 2);
                ctx.strokeStyle = themeColor;
                ctx.globalAlpha = 0.4;
                ctx.lineWidth = 1.5;
                ctx.stroke();
                ctx.rotate(now * 0.0015);
                ctx.beginPath();
                ctx.arc(0, 0, dynamicRadius + 6, 0, Math.PI * 2);
                ctx.setLineDash([4, 6]);
                ctx.strokeStyle = themeColor;
                ctx.globalAlpha = 0.6;
                ctx.lineWidth = 1;
                ctx.stroke();
                ctx.setLineDash([]);
                ctx.beginPath();
                ctx.arc(0, 0, 2, 0, Math.PI * 2);
                ctx.fillStyle = '#ffffff';
                ctx.globalAlpha = 0.9;
                ctx.fill();
                ctx.restore();
            }
            ctx.globalAlpha = 1;
            animId = requestAnimationFrame(draw);
        };
        draw();
        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animId);
        };
    }, [canvasRef, pointsRef]);
}
