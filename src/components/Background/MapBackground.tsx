export function MapBackground() {
    return (
        <div className="site-map" aria-hidden="true">
            <svg className="site-map-art" viewBox="128 230 304 350" focusable="false">
                <image href="/projects/pegabus.png" width="1280" height="720" className="site-map-base" />
                <path className="site-map-track" d="M164 535 L192 523 L205 493 L230 477 L265 467 L291 439 L294 399 L298 368 L297 333 L298 295 L299 253" />
                <path className="site-map-route" d="M164 535 L192 523 L205 493 L230 477 L265 467 L291 439 L294 399 L298 368 L297 333 L298 295 L299 253" />
                <g className="site-map-points">
                    <circle cx="164" cy="535" r="3.5" />
                    <circle cx="294" cy="399" r="3.5" />
                    <circle cx="299" cy="253" r="3.5" />
                </g>
            </svg>
        </div>
    );
}
