# Aegion Nexus visual references

Firecrawl desktop captures on 20 December 2026 included branding, text, screenshot and image references. The observations describe single frames. Timing and interaction details are local design choices.

- [HuyML](https://huyml.co/) showed an overlapping image sequence with project titles and a compact counter on a light gray canvas. Firecrawl identified BT Grotesk and F37 Bolton Trial. The Stack layout keeps the counter and layers Aegion photographs at alternating angles.
- [K95](https://k95.it/en) exposed Rings and Spiral modes in the page text and a [cover asset](https://cdn.k95.it/small_cover_9f63b925ac.webp). The screenshot captured a blue loading panel. The extractor reported Adaptive and #1500E1. The orbit geometry is a custom interpretation.
- [Digital Panda](https://www.digitalpanda.com/) placed a large desk scene below a centered introduction on a lavender field with compact navigation at the edges. Firecrawl reported PP Mori and PP Editorial New. Aegion uses that hierarchy with a star field and the community gallery.

## Implementation

Use the #080B16 background, #F6F7FF foreground and #AFBAFF accent. Space Grotesk and italic DM Serif Display share the title. Inter sets interface text. The header and photo controls occupy 94% of the viewport width. The editorial sections occupy 88% up to 1320px.

The 4.6-second Framer Motion intro uses a custom SVG walker and a sliding panel to reveal the periwinkle wordmark. Visitors can skip it or replay it from the footer. Section links and reduced-motion preferences bypass autoplay.

The homepage opens on a cratered planet and asteroid belt. The supplied Three.js component uses pale blue ink on midnight navy. Visitors can drag the belt, throw rocks at the title, pause motion, jump to People or open the photo gallery.

Scrolling zooms the Three.js camera as the title and actions fade. Arc Gallery rises over the planet on a continuous navy background. Native vertical scrolling moves the strip without trapping the page. Horizontal swipes, drag, trackpad gestures and arrows browse the photos. The full-screen viewer cycles through the selected album.

Grid view opens the photo mosaic and serves as the fallback for reduced motion or missing WebGL. Orbit view opens a rotating photo ring that unfolds into a two-turn helix on scroll. Reduced motion skips the camera zoom, automatic rotation, pinned spiral transition and spring effects. Event rows show a cursor-following image on desktop and inline covers on small screens.
