# Hero flow evidence: 2026-10-11

Working production preview: http://127.0.0.1:3104/. All six public routes returned 200; homepage contains the new owner-confirmed headline and tagline. This local revision was not committed, pushed or published to Cloudflare.

Five JPEGs were captured through the Codex in-app browser after asserting actual innerWidth. Viewport requests: 320/390/720/768/1440px. Screenshot pixels cover the browser content area and may exclude scrollbar pixels. geometry.json records actual viewport, document width and element rectangles. No horizontal overflow; phone/emblem images loaded.

extrema contains twenty-five controlled frames from the existing local review harness against actual production HTML/CSS and compiled controller. Its toolbar selects Start, Phone high/low, Emblem high/low. Next hydration is removed in this clone. Geometry confirms mobile phone +/-3px, desktop +/-6px; emblem +/-2px mobile and +/-4px with +/-2degrees desktop. These simulations do not establish actual OS or hidden-tab behavior.

hero-flow.gif is a short sample encoded from nine actual production-browser screenshots, using observed timestamps. frames/timing.json retains capture timing in the chat workspace. It is a sampled recording, not an animation FPS or physical-device benchmark.

Real hydrated preview checks: footer reduction stops phone and tracks; keyboard Space changes the preference; offscreen animation pauses and resumes on returning to the hero. Mobile menu opens, Escape closes it and restores focus. Production reduction was separately checked and continuous motion restored. Browser console inspection showed no warnings/errors on the development page. No provider submissions were made.

Ben's independent final disposition is in BEN-REVIEW.md. Source gates: 34 tests across five files, strict typecheck, final separate yarn lint (110.29s) and yarn build (170.32s). Build includes final TypeScript validation and all six public routes/API handlers.
