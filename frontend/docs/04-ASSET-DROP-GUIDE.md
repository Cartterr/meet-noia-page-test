# Asset Drop Guide

Use `public/assets` for all visual files you want to drop quickly.

## Folder map

```txt
public/assets/
  icons/
  images/
```

## How to reference assets

Anything inside `public/` is served from `/` at runtime.

### HTML/TS example
```ts
const hero = "/assets/images/landing-hero.png";
const logo = "/assets/images/company-logo.png";
const icon = "/assets/icons/arrow-right.svg";
```

### CSS example
```css
.hero {
  background-image: url('/assets/images/home-gradient.jpg');
}
```

### Favicon example (`index.html`, stored in `images` or `icons`)
```html
<link rel="icon" href="/assets/icons/favicon.ico" />
```

## Naming rules (recommended)

- Use lowercase kebab-case: `team-photo-01.jpg`
- No spaces, no special chars.
- Prefer `.svg` for icons.
- Use modern formats where possible (`.webp`, `.avif`) for photos.

## Workflow

1. Drop files in the right folder.
2. Reference using `/assets/...` paths.
3. Run `npm run dev` and verify visuals load.
