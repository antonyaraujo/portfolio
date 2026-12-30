import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const tau = Math.PI * 2;
function draw(canvas: HTMLCanvasElement, variant: number) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(3, 0, 0, 3, 780, 660);
    ctx.clearRect(-260, -220, 520, 440);
    ctx.fillStyle = "#f04b23";
    ctx.beginPath();
    ctx.arc(112, -94, 100, 0, tau);
    ctx.fill();

    // Sweep circular cross sections along a closed spatial curve.
    const curve = (t: number) => {
        const n = [3, 5, 4][variant];
        const r = 128 + 36 * Math.cos(n * t);
        const a = (variant === 2 ? 1 : 2) * t - .42;
        return [r * Math.cos(a), r * Math.sin(a), 68 * Math.sin(n * t)];
    };
    const rings = Array.from({ length: 208 }, (_, i) => {
        const t = tau * i / 208;
        const p = curve(t);
        const [x,y,z] = curve(t + .0001).map((v,k) => v - p[k]);
        const d = Math.hypot(x,y);
        const length = Math.hypot(d,z);
        const radius = [49,32,55][variant];
        return Array.from({ length: 40 }, (_, j) => {
            const u = radius * Math.cos(tau * j / 40);
            const v = radius * Math.sin(tau * j / 40) / length;
            return [p[0] - (u*y + v*x*z)/d, p[1] + (u*x - v*y*z)/d, p[2] + v*d];
        });
    });
    const faces = rings.flatMap((ring,i) => ring.map((a,j) => {
        const next = rings[(i+1)%rings.length];
        const k = (j+1)%ring.length;
        const points = [a, ring[k], next[k], next[j]];
        return { points, depth: points.reduce((sum,p) => sum+p[2],0) };
    }));
    ctx.fillStyle = "#f6f4eb";
    ctx.strokeStyle = "#1b1b18";
    ctx.lineWidth = .94;
    ctx.lineJoin = "round";
    for (const {points} of faces.sort((a,b) => a.depth-b.depth)) {
        ctx.beginPath();
        for (const [x,y] of points) ctx.lineTo(x,y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
}

export function Sculpture() {
    const canvas = useRef<HTMLCanvasElement>(null);
    const [figure, setFigure] = useState(0);
    const { i18n } = useTranslation();
    const pt = i18n.resolvedLanguage === "pt";
    useEffect(() => {
        if (canvas.current) draw(canvas.current, figure);
    }, [figure]);
    return <div className="hero-art">
        <canvas ref={canvas} width="1560" height="1320" aria-hidden="true" />
        <div className="figure-controls">
            <button aria-label={pt ? "Figura anterior" : "Previous figure"} onClick={() => setFigure((figure+2)%3)}><ArrowLeft size={17}/></button>
            <span aria-live="polite">FIG. 0{figure+1} / 03</span>
            <button aria-label={pt ? "Próxima figura" : "Next figure"} onClick={() => setFigure((figure+1)%3)}><ArrowRight size={17}/></button>
        </div>
    </div>;
}
