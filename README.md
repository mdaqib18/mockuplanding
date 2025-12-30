# LUMEN — Focus-First Landing Page

A premium, calm landing page built for LUMEN — a focus-first digital workspace for people who build things.

## Philosophy

This is not a marketing site. It's an environment.

Every element exists to create calm, not demand attention. Motion is slow, intentional, and finite. Performance and accessibility are first-class concerns.

## Design Principles

- **Calm over Loud** — No flashy animations, no urgent CTAs
- **Intentional over Flashy** — Every element earns its place
- **Fewer elements, More clarity** — Less is better
- **Motion with meaning only** — Slow, finite, purposeful

## Tech Stack

- **Three.js** — 3D graphics for Hero and Interactive sections
- **GSAP + ScrollTrigger** — Scroll-driven animations
- **Tailwind CSS** — Utility-first styling
- **Vanilla JavaScript** — No framework overhead

## Structure

1. **Hero** — Emotional arrival with ambient 3D object
2. **Trust** — Philosophy-driven credibility
3. **Problem** — Scroll-driven emotional tension
4. **Solution** — Relief and introduction to LUMEN
5. **Principles** — Beliefs over features
6. **Interactive Moment** — Cursor-responsive 3D spheres
7. **Final CTA** — Quiet, inevitable decision
8. **Footer** — Minimal silence

## Performance Features

- ✅ Lazy-loaded Three.js scenes
- ✅ Optimized asset loading
- ✅ Reduced motion support
- ✅ Mobile-optimized animations
- ✅ Smooth 60fps animations
- ✅ Minimal JavaScript bundle

## Accessibility

- Full keyboard navigation
- `prefers-reduced-motion` respect
- Semantic HTML structure
- ARIA labels on interactive elements
- High contrast text
- Focus visible states

## Getting Started

Simply open `index.html` in a modern browser. No build step required.

For local development:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari 14+
- Chrome Android 90+

## Performance Targets

- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Lighthouse Score: 95+

## File Structure

```
lumen-landing-page/
├── index.html          # Main HTML structure
├── styles.css          # All styling (calm aesthetics)
├── main.js            # Animation and interaction logic
├── coplilot.md        # Design philosophy & context
└── README.md          # This file
```

## Customization

### Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --color-bg: #0a0a0a;
    --color-text: #e8e8e8;
    --color-accent: #ffffff;
}
```

### Animations

All animations respect `prefers-reduced-motion`. Adjust timing in `main.js`:

```javascript
gsap.to(element, {
    duration: 2,  // Slow, calm timing
    ease: 'power2.out'  // Gentle easing
});
```

### Three.js Objects

Modify geometry and materials in `main.js` for Hero and Interactive sections.

## Production Checklist

Before deployment:

- [ ] Compress images (if any added)
- [ ] Minify CSS and JavaScript
- [ ] Test on mobile devices
- [ ] Verify reduced motion behavior
- [ ] Check accessibility with screen reader
- [ ] Run Lighthouse audit
- [ ] Test on slow 3G connection
- [ ] Verify email form endpoint

## Notes

- No analytics by default (respects privacy)
- No tracking scripts
- No cookies
- Form submission requires backend endpoint configuration
- Three.js scenes are lazy-loaded for performance

## License

Built for LUMEN. All rights reserved.

---

**Remember:** Great design never asks for attention — it earns it.
