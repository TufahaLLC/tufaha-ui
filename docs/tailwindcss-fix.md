# Tailwind + shadcn + Storybook Integration Guide

This document walks through re-initializing Tailwind CSS for the `packages/web-components` package from a clean slate and wiring it into Storybook. Follow the steps in order; each section assumes the previous one is done.

---

## 0. Start From a Clean State

1. Delete any previous Tailwind/PostCSS configs in `packages/web-components` and `apps/storybook` (already done in git).
2. Remove stale generated CSS files if they exist (e.g., old `tailwind.css`).

You should now have no Tailwind-related config files in the repo.

---

## 1. Install Tailwind + PostCSS and Initialize

From the repo root:

```
cd packages/web-components
pnpm add -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

This scaffolds fresh `tailwind.config.js` and `postcss.config.js` files inside `packages/web-components`.

---

## 2. Configure `tailwind.config.js`

Open `packages/web-components/tailwind.config.js` and replace its content with:

```
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./registry/**/*.{ts,tsx,js,jsx}",
    "../../shared/src/**/*.{ts,tsx,js,jsx}",
    "../../../apps/storybook/**/*.{ts,tsx,js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};
```

Why these paths?

- `./registry/**/*` covers shadcn components and their stories that live inside the package.
- `../../shared/src/**/*` ensures shared utilities that emit class names are scanned.
- `../../../apps/storybook/**/*` makes sure MDX + story files contribute classes during Storybook dev.

Adjust if you reorganize folders later.

---

## 3. Configure `postcss.config.js`

Update the generated `packages/web-components/postcss.config.js` to:

```
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

This lets Vite (and any other bundler) run Tailwind when processing CSS emitted by the package.

---

## 4. Create the Tailwind Entry Stylesheet

```
mkdir -p packages/web-components/src/styles
cat <<'EOF' > packages/web-components/src/styles/tailwind.css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Add global shadcn overrides or tokens here if needed */
EOF
```

The exact folder name isn’t critical, but `src/styles/tailwind.css` keeps things predictable.

---

## 5. Import Tailwind Once in the Package Entry Point

If you already expose components through `packages/web-components/src/index.ts`, import the stylesheet there:

```
import "./styles/tailwind.css";

export * from "../registry/default/button/button";
// export other components...
```

If no entry exists yet, create `src/index.ts` (or `.tsx`) with the import above and update `package.json` exports to point at it. This guarantees any consumer—Storybook, apps, or other packages—receives Tailwind automatically.

---

## 6. Import Tailwind Globally in Storybook

Storybook still needs the CSS when rendering registry stories directly. Edit `apps/storybook/.storybook/preview.ts`:

```
import type { Preview } from "@storybook/react";
import "../../../packages/web-components/src/styles/tailwind.css";

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
```

Use a relative path that resolves from `.storybook` into the package’s `src/styles` folder. Importing here ensures both registry stories and any native stories share the same Tailwind baseline.

---

## 7. Storybook `main.ts` Check

`apps/storybook/.storybook/main.ts` already:

1. Uses `@storybook/react-vite`.
2. Points stories at both registry folders.
3. Adds `react-native` → `react-native-web` aliasing via `viteFinal`.

No Tailwind-specific edits are required there. Vite will discover `postcss.config.js` adjacent to the imported CSS automatically.

---

## 8. Run and Validate

From the repo root:

```
pnpm install   # ensures deps are synced
pnpm --filter storybook dev
```

Visit `http://localhost:6006` and verify:

1. Web components render with shadcn styles (buttons, inputs, etc.).
2. Native components continue to function via `react-native-web` (Tailwind only applies to shared globals).

---

## 9. Troubleshooting Checklist

1. **CSS import missing?** Confirm both the package entry point and `.storybook/preview.ts` import `src/styles/tailwind.css`.
2. **Content paths wrong?** Double-check `tailwind.config.js` includes registry, shared, and Storybook folders.
3. **PostCSS skipped?** Ensure `postcss.config.js` lives inside `packages/web-components` (Vite auto-loads it relative to the CSS import).
4. **Cache issues?** Restart the Storybook dev server after any Tailwind config change.

---

With these steps complete, the Storybook app shares a single Tailwind pipeline sourced from the freshly re-initialized `web-components` package, guaranteeing consistent shadcn styling.

