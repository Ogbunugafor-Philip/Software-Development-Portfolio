# Branding

## Typography

- **Body:** Inter, loaded with `next/font/google` and exposed as `--font-inter`.
- **Headings:** Plus Jakarta Sans, loaded with `next/font/google` and exposed as `--font-plus-jakarta-sans`.
- Tailwind utilities: `font-sans` for body copy and `font-heading` for headings and display text.

## Color palette

| Token | Light mode | Dark mode | Purpose |
| --- | --- | --- | --- |
| `background` | Slate 50 | Slate 950 | Page backgrounds |
| `foreground` | Deep Navy | Slate 50 | Primary text |
| `card` | White | Deep Navy | Elevated surfaces |
| `muted` | Slate 100 | Slate 800 | Subdued surfaces |
| `muted-foreground` | Slate 600 | Slate 400 | Secondary text |
| `border` | Slate 200 | Slate 700 | Dividers and controls |
| `primary` | `#0f172a` | Slate 50 | Primary actions and emphasis |
| `accent` | `#d97706` | `#d97706` | Gold/amber highlights |
| `ring` | Amber 600 | Amber 500 | Keyboard focus |

The palette is defined as RGB CSS variables in `frontend/src/app/globals.css` and mapped to Tailwind colors in `frontend/tailwind.config.js`. Add the `.dark` class to the root element for explicit dark mode. Without an explicit `.light` class, the stylesheet also respects the operating system preference.

## Logo usage

- Use `ChurchLogo` when only the church identity is required.
- Use `SystemLogo` for a compact product mark with the system title and Lucide church icon.
- Use `DualLogo` for formal headers: military logo on the left, full system title centered, and church logo on the right.
- Source logo files remain in `assets/logo/`. Runtime copies live in `frontend/public/logo/`.
- Preserve each logo's aspect ratio, keep clear space around it, and do not recolor, crop, distort, or add effects.
- Use descriptive alternative text. Decorative duplicates should be hidden from assistive technology at the call site.
- PNG is used because it is the supplied format. If approved SVG originals are added later, copy them to `frontend/public/logo/` and update the component source paths deliberately.
