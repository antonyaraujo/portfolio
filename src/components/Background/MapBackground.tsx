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

export function MapBackground() {
    return (
        <div className="site-map" aria-hidden="true">
            <svg className="site-map-art" viewBox="0 45 640 535" focusable="false">
                <image href="/feira-de-santana-map.svg" width="640" height="656" className="site-map-base" />
                <path className="site-map-track" d={route} />
                <path className="site-map-route" d={route} />
                <g className="site-map-points">
                    {routeStops.map(([x, y], index) => (
                        <circle key={x + "," + y} cx={x} cy={y} r={index === 0 || index === routeStops.length - 1 ? 4.8 : 2.8} />
                    ))}
                </g>
            </svg>
        </div>
    );
}
