# Aegion Nexus

Astro generates the homepage and event pages. React powers the photo explorer, profiles, filters and puzzles. Tailwind CSS and src/style.css handle layout. Framer Motion animates the gallery and event list.

## Development

Use Node 24 and npm. Run `npm ci` and `npm run dev` from the project directory. Run `npm run check` and `npm run build` before review. Use `npm run preview` to serve the static build from dist. Configure static hosting to build with `npm run build` and publish dist.

## Hero and UI components

The Three.js scene lives in `src/components/ui/asteroid-belt-planet.tsx`. The Aegion copy, responsive framing and scroll-linked camera zoom live in `src/PlanetHero.tsx`. The WebGL strip in `src/components/ui/arc-gallery.tsx` uses the same local photos and viewer as the grid. Use `@/components/ui` for reusable components so shadcn imports resolve consistently and page-specific content stays separate. The `@/*` alias resolves to `src/*`.

Tailwind v4 uses the Vite plugin and `src/style.css`. TypeScript uses Astro strict mode. The shadcn paths are already configured in `components.json`. To add a new component, run `npx shadcn@latest add <component>` from the repository root. On a fresh Astro project without that configuration, install React and TypeScript, configure Tailwind using `@tailwindcss/vite`, set up the alias and run `npx shadcn@latest init` first.

## Contributing

1. Create a branch and edit the corresponding JSON file in src/content. Keep event IDs unique and URL-safe. A schedule places an event in Upcoming. Remove the schedule to archive it.
2. Add approved images as numbered JPEGs to public/photos. Match each number to its array index in photos.json and add the number to the relevant event. The gallery includes all event photos. Adjust the featured order in src/PhotoGallery.tsx and the optional rotating selection in src/Orbit.tsx.
3. Include only member details and photographs cleared for publication. Verify links, quotes and schedules.
4. Run both checks, review the page on narrow and wide screens and submit a pull request with a summary and screenshots.

The original contact details and member testimonials came from the previous website. Confirm their current accuracy before launch. No API credentials are needed.
