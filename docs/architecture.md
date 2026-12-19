# Architecture

The home page uses HTML, CSS and JavaScript. It loads neither React nor Three.js. The visitor's language, theme and project layout are stored separately. Native links, buttons, dialogs and range inputs provide the controls. Liquid Glass enhances the name, navigation, panels, sliders and segmented controls. Apple Buttons adds spring feedback. The tab groups handle native clicks and the library's drag events.

## Motion and scenes

- The theme transition expands from the selected tab. When the language changes, View Transitions move snapshots of the glass lettering in sequence. Repeated input finishes the pending update once and cancels its visual effect. Browsers without View Transitions use local animations. Reduced motion skips both effects.

- `js/orbit.js` draws a WebGL full-screen triangle over the original still. The shader adds moving light streams in polar coordinates and in a tilted disk plane. The ring and disk are an artistic model. The lab sends speed, glow, pause and reset events to the shared renderer.
- Native scrolling moves the hero image and the glass text together. The header measures section positions on resize and only changes the active link at section boundaries.
- An IntersectionObserver creates SVG artwork from `js/covers.js` on first visibility. Each card and dialog has its own SVG IDs. Offscreen covers and covers behind an open dialog pause. List view hides the illustrations. The SVG viewBox sets the dialog aspect ratio, so short screens scroll the dialog without adding side bars. View timelines reveal project covers in supporting browsers. Other browsers show the complete covers. Reduced motion starts the graphics paused and disables scroll effects.
- `lab.html` and `src/lab.ts` drive the standalone lab. Link to `#knot`, `#cube` or `#orbit`. Use touch, mouse or arrows to turn a scene. The lab inherits the portfolio language and theme by default. Visitors can override the lab theme with light, dark or system, then choose Site to follow the home page again.
- `src/webgl/solids.ts` uses Three.js to render a torus knot and the 32 edges of a tesseract. Rotation in the XW plane precedes perspective projection into 3D. A shader models studio reflections and color dispersion. The former particle demo is outside the entry graph.
- Hidden and offscreen scenes stop drawing. Without WebGL the site uses still previews, including renders of the two meshes. An HTTP server is required for the interactive build.

## Input

The shared stylesheet suppresses text selection and native image and link dragging. `js/interactions.js` also disables native drag previews. Keep the lab pointer controls, tab dragging, keyboard navigation and copy email action available. If clipboard access fails, the email action explicitly selects the address for manual copying.

## Smoke checks

Build and preview both entry pages. Check narrow and wide layouts, both portfolio themes, language persistence, the menu, category filters in both layouts, project dialogs and email copying. Drag across a link and a paragraph, then verify an ordinary click still navigates. Test each lab deep link, sliders, pause, reset, arrow keys and the theme selector. Repeat with reduced motion and with WebGL disabled.
