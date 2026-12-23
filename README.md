# TRON 3.0 · v4 "Outbound"

A website first: content scrolls naturally, one CTA at a time, every fact reachable from the nav. Behind it runs a continuous cinematic world: a dusk launch, the climb into the night pass over India, an orbital sunrise, and the stage burning into the sun, where the Register button is born from the flare (the original site's ending, now photographic).

v2 and v3 are untouched in their own folders for comparison.

## Run

- `python3 -m http.server 8733` → http://localhost:8733, or double-click `index.html` (all textures are embedded, so WebGL works from disk).
- `?calm` forces the reduced-motion document, `?q=low|mid|high` forces render quality, `?demo=error` previews the registration error state.
- Event facts: `js/content.js` (any `null` shows as TBA, and nothing is invented).
- Build: `npm install` once, then `node build.mjs` → `js/app.js`.

## What changed from v3, and why

| v3 problem | v4 answer |
|---|---|
| Hold to ignite, 3-2-1, LIFTOFF: operating the site, childish | Removed. Anticipation comes from cinematography: floodlights die bank by bank, vapour thickens, the service arms swing clear, igniter sparks, deluge steam, then light from below. The release is heavy and slow, with the camera locked off. |
| Competing controls: two Registers, Brief, hold, rail, telemetry | One primary CTA at a time (hero → header once the hero CTA leaves → the ending's CTA). A simple four-item nav. Rail, T+, altitude, numbering and the Brief drawer are gone. |
| Purple glowing ball of a planet, screensaver warp | A real Earth (day, night lights, clouds, ocean glint, relief). An analytic single-scattering atmosphere computed per pixel along the view ray, with Earth's cylindrical shadow, so the orbital sunrise limb layers ember → gold → blue → black, plus the faint green airglow line. The real Milky Way. No warp: speed is told by the camera and the burn. |
| Rocket always on the right, always whole, always from the front | Every shot is composed differently: monumental establishing shot, dolly through the HACKATHON letters, a macro along the Tarento livery, a low engine angle at ignition, a wide locked-off liftoff, a burst above the cloud deck, the gravity turn into a horizontal night pass, a nose-on view as the fairing opens, then behind the stage into the sun. |
| Text overlaid in the same left column | Blocks scroll naturally, each with its own composition: right-aligned statement by the hull, a centred mission over the sunset horizon, a right column over the night side, a timeline laid along the curved horizon, a left column beside the payload, a centred Join in the flare. Copy emerges from and dissolves into the environment. |
| Tarento barely on the vehicle | TARENTO runs down the core like an agency livery, with the Tarento mark on every booster. |

## Rendering

- **Two-scale compositing** (standard for space VFX): a kilometre-scale far pass (Earth, atmosphere, sun, Milky Way) with its own camera and depth range, then the metre-scale near pass (pad, vehicle, fire, smoke, clouds) over it with depth cleared.
- **Planet** (`src/world/planet.js`): 4K day/night/bump-roughness-cloud maps; ocean glint from roughness; a separate rotating cloud shell with procedural detail; cloud shadows; amber city lights on the night side; an atmosphere shell with a Rayleigh/Mie phase, altitude-dependent reddening and a real Earth-shadow test. Oriented by latitude and longitude: over India (Tarento's base in Bengaluru), looking east to the sunrise over the Bay of Bengal.
- **Lens** (`src/world/post.js`): bloom, anamorphic sun streak with starburst and ghosts, heat shimmer from the projected exhaust column, smoke and cloud veils for cuts, chromatic aberration with speed, film grain, vignette, exposure that adapts from the night pass to sunrise.
- **Continuity:** dusk launch with the sun setting west → gravity turn → night pass → orbital sunrise east. The light on the vehicle follows the same sun.

## Credits

Earth and Milky Way imagery: Solar System Scope (CC BY 4.0), derived from NASA data. The credit is in the footer.

## Tested (Playwright, Chromium with ANGLE/Metal)

- Desktop 1440×900 and mobile 390×844 (touch): every chapter frame reviewed, plus intermediate transitions.
- One-CTA logic: hidden at the hero, header visible mid-film, hidden at the ending. Hidden CTAs are out of the tab order.
- Nav jumps, eligibility pre-fill, registration (errors, loading, success, edit; the ending's CTA reflects success), mobile menu and Register pill, reduced-motion document, no console errors, no horizontal overflow.
- Frame times while scrolling through the space chapters and the whole film in reverse: median 16.7 ms, 90th percentile 16.7 ms, 0 frames over 33 ms.

## Honest limitations

- **Weight:** desktop loads ≈2.7 MB of embedded textures + ≈1 MB JS; mobile ≈0.9 MB textures. A dark cross-fade covers the first moment. Serve with gzip/brotli.
- **Real devices:** test on mid-range Android and Safari. Headless numbers are good but aren't a phone.
- **Simplified effects:** smoke is lit billboards, not volumetric simulation, and the ascent clouds are procedural layers. A pre-rendered liftoff sequence (Houdini/Embergen → image sequence) would be the next fidelity step if budget allows.
- **Missing facts:** dates, venue, team size, prizes, judging criteria, the registration endpoint and what happens after registering. See `js/content.js`.
