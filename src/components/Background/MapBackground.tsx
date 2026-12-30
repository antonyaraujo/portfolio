import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowDown, ChevronLeft, ChevronRight, Minus, Plus, Scan } from "lucide-react";
import "./map.css";

// The decorative route follows streets from the same OpenStreetMap excerpt as the background.
const route = "M168 522L178 521L188 520L186 497L184 482L183 473L201 472L202 471L203 471L205 470L205 458L205 452L205 447L217 442L223 441L233 439L233 436L233 417L238 417L240 417L243 417L287 427L291 400L295 369L299 365L303 362L304 331L310 332L310 356L310 332L319 333L322 333L323 334L327 334L337 334L344 334L349 333L348 332L347 331L340 314L337 304L332 277L332 275L340 246L340 244L345 229L346 225L349 210L354 191L355 184L362 157L362 154L383 159L402 159L416 160L457 162L497 164L498 140L498 139L498 119L462 118";
const routeStops = [
    [168, 522],
    [190, 473],
    [233, 433],
    [287, 424],
    [303, 354],
    [310, 335],
    [337, 304],
    [344, 232],
    [361, 160],
    [430, 161],
    [497, 157],
    [462, 118],
] as const;

const levels = [1, 1.5, 2.25, 3];
const clamp = (value: number, max: number) => Math.max(0, Math.min(value, max));

export function MapBackground() {
    const { i18n, t } = useTranslation();
    const pt = i18n.resolvedLanguage === "pt";
    const [level, setLevel] = useState(0);
    const [stop, setStop] = useState<number | null>(null);
    const destinations = [
        { index: 0, id: "projects", name: t("navbar.projects") },
        { index: 3, id: "experience", name: t("navbar.experience") },
        { index: 5, id: "education", name: pt ? "Formação" : "Education" },
        { index: 7, id: "skills", name: t("navbar.skills") },
        { index: 8, id: "interests", name: pt ? "Interesses" : "Interests" },
        { index: 11, id: "contact", name: t("navbar.contact") },
    ];
    const last = destinations.length - 1;
    const [x, y] = stop === null ? [320, 312.5] : routeStops[destinations[stop].index];
    const width = 640 / levels[level];
    const height = 535 / levels[level];
    const left = clamp(x - width / 2, 640 - width);
    const top = level === 0 ? 45 : clamp(y - height / 2, 656 - height);


    return (
        <div className="site-map" role="group" aria-label={pt ? "Mapa interativo do trajeto" : "Interactive route map"}>
            <div className="map-window">
                <svg className="site-map-art" viewBox={[left, top, width, height].join(" ")} aria-hidden="true">
                    <image href="/feira-de-santana-map.svg" width="640" height="656" />
                    <path className="site-map-track" d={route} vectorEffect="non-scaling-stroke" />
                    <path className="site-map-route" d={route} vectorEffect="non-scaling-stroke" />
                    {routeStops.map(([cx, cy], index) => (
                        <circle key={index} cx={cx} cy={cy} r={5 / levels[level]} fill="white" stroke="#096b54" strokeWidth={2 / levels[level]} />
                    ))}
                </svg>
                {destinations.map(({ index, id, name }, i) => {
                    const [cx, cy] = routeStops[index];
                    const px = (cx - left) / width * 100;
                    const py = (cy - top) / height * 100;
                    if (px < 3 || px > 97 || py < 6 || py > 94) return null;
                    return (
                        <a key={id} href={"#" + id} className="map-stop"
                            data-side={px > 60 || (px > 40 && i % 2 === 0) ? "left" : "right"}
                            data-selected={stop === i}
                            style={{ left: px + "%", top: py + "%" }}
                            onClick={() => setStop(i)}>
                            <span>{name}</span>
                        </a>
                    );
                })}
            </div>
            <div className="map-tools">
                <button aria-label={pt ? "Parada anterior" : "Previous stop"} disabled={stop === 0}
                    onClick={() => setStop(stop === null ? last : stop - 1)}><ChevronLeft /></button>
                <span aria-live="polite">
                    {stop === null ? (pt ? "Explorar" : "Explore") : (
                        <a href={"#" + destinations[stop].id}>{destinations[stop].name} <ArrowDown /></a>
                    )}
                </span>
                <button aria-label={pt ? "Próxima parada" : "Next stop"} disabled={stop === last}
                    onClick={() => setStop(stop === null ? 0 : stop + 1)}><ChevronRight /></button>
                <button aria-label={pt ? "Diminuir zoom" : "Zoom out"} disabled={!level} onClick={() => setLevel(level - 1)}><Minus /></button>
                <button aria-label={pt ? "Aumentar zoom" : "Zoom in"} disabled={level === levels.length - 1} onClick={() => setLevel(level + 1)}><Plus /></button>
                <button aria-label={pt ? "Restaurar mapa" : "Reset map"} onClick={() => { setLevel(0); setStop(null); }}><Scan /></button>
            </div>
        </div>
    );
}
