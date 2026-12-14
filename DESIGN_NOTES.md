> Archived design brief. The December 14, 2026 redesign uses DESIGN.md and assets/edition.css. Both apps shipped v1.2. Current release labels and download URLs follow GitHub Releases via assets/releases.js.

# Desktop Tools — Implemented Design

This site-local note supplements the shared `DESIGN_HANDOFF.md` in the parent folder.
The original handoff describes the four-site contract; this file records the Desktop Tools implementation.

## Identity

- Dark background: `#17120E`; surface: `#241B14`.
- Dark text: `#F6EFE7`; secondary text: `#CABAA9`.
- Primary fill: `#EFB775`; text on that fill: `#2A190B`.
- Copper contours and Neon borders: `#DFA35F` and `#B87958`.
- Light background: `#FAF5EE`; light text: `#332419`; light link color: `#80501F`.
- English typeface: Manrope. Arabic: IBM Plex Sans Arabic.
- Do not revert the site to the previous green identity.

## Layout

- A general software catalog hero, not an AutoDeploy advertisement.
- A two-stage overview explains where each application belongs in the Windows setup workflow.
- Equally discoverable product cards for AutoDeploy and UnattendBuilder use actual supplied screenshots.
- AutoDeploy's catalog and initial detail-page release label are `v1.1`.
- The existing AutoDeploy release lookup may update its displayed version from GitHub Releases.
- UnattendBuilder has its own presentation at `assets/projects/unattendbuilder/`.
- Keep the four-site navigation visible on mobile. Its CSS is copied unchanged from the approved Hub.
- Four equal navigation cells, a fluid maximum width of 38rem, minimum 44px items.
- The desktop header is at least 5.5rem high; below 1100px it uses a second navigation row and a 9rem minimum height.

## Background and motion

- A fixed, viewport-sized SVG contour layer sits behind the whole page, including cards and footer.
- Warm, thin copper curves deliberately distinguish this site from the Hub's cyan Ribbon background.
- Two counter-moving SVG contour groups create clearly visible wave movement with lightweight transforms.
- Fine-pointer wave durations are 8 and 12 seconds; the full-background drift lasts 18 seconds.
- Touch wave durations are 16 and 20 seconds; the full-background drift lasts 22 seconds.
- The background pauses on hidden tabs and respects `prefers-reduced-motion`.
- No Three.js, WebGL, canvas rendering loop, video background, or animation dependency is required.
- Cards use perspective of 1100px, up to four degrees of tilt, and up to 4px of magnetic movement.
- Buttons move by at most 9px; header controls by at most 2px.
- Pointer animation uses one requestAnimationFrame loop only while movement is settling.
- The language-switch wipe uses the shared circular transition from `assets/ds.css` and `assets/ds.js`.
- The 3px scroll-progress bar follows a separate spring-smoothed value while the existing scroll tracker keeps its raw value.
- Theme icons rotate between the sun and moon.

## Buttons and text links

- Main buttons, secondary actions, footer actions, and product actions have copper Neon perimeters.
- A subtle resting border and glow remain visible without hover.
- The perimeter rotates on hover or keyboard focus.
- Section-title perimeter animation runs only when the heading is in or near the viewport.
- The pointer-position circular fill sweep stays behind the text; it does not replace the border.
- No hover text underlines. Keep visible keyboard focus outlines.
- Do not turn interactive card contents into nested anchor elements.

## Content sources and restrictions

- UnattendBuilder copy comes from its English and Arabic README files only.
- Do not inspect its application source unless the user changes that restriction.
- Include all 16 configuration sections, XML preview/validation, profile persistence, and Ventoy integration.
- Clearly say that disk selection and partitioning stay manual.
- Explain that generic Windows installation keys select an edition; they do not activate Windows.
- Security-reducing options are optional settings, not recommendations.
- Never invent an application version, download count, performance score, benchmark, or testimonial.
- The supplied screenshots are copied into this repository, not loaded from a sibling local repository.

## File structure and preservation

- `assets/ds.css` and `assets/ds.js`: existing catalog foundation, left unchanged.
- `assets/desktop.css` imports the original presentation from `assets/desktop-base.css` and the motion refinements from `assets/desktop-motion.css`; `assets/desktop.js` adds the shared language-wipe layers and progressive presentation.
- `assets/site-nav.css`: the shared navigation contract, byte-for-byte identical to the approved Hub copy.
- `assets/projects/autodeploy/autodeploy-core.css` and `autodeploy-core.js`: unchanged copies of the original AutoDeploy stylesheet and interactive engine.
- AutoDeploy's `ds.css` and `ds.js` are small composition entry points. Upload the core files too.
- Keep the existing AutoDeploy HTML and interactive simulator content; the new entry point corrects its old initial version labels before loading the preserved engine.
- Do not remove the core files: the simulator, theme/language switching, release lookup, and additional-step explorer depend on them.
- `assets/projects/unattendbuilder/index.html`: new bilingual product presentation.
- `404.html`: themed error page with repository-root asset resolution for GitHub Pages.
- `sitemap.xml`: includes both product detail routes.

## Delivery rules

- Upload changed and new files preserving their relative paths.
- No build step or backend is required.
- The other three site folders were not changed during this pass.
- Do not push, publish, or deploy without the user's permission.
- A visual preview is not a complete functional or real-device performance test.
- Continue to provide an exact changed-file list after each folder.
