# Summer Reading Quiz — Export

This folder contains a self-contained version of the Summer Reading Quiz for integration into your own React build.

## Files

- `SummerReadingQuiz.tsx` — The main quiz component (no external UI library deps).
- `styles.css` — Standalone CSS with brand tokens (no Tailwind required).

## Brand Specs

- **Headlines:** Helvetica Neue / Helvetica / Arial, 28px (reduce to 24px if long)
- **Body:** Georgia, 18px, line-height 1.5
- **Colors:**
  - Black: `#000000`
  - White: `#ffffff`
  - Red: `#FF291B`

## Integration

1. Copy `SummerReadingQuiz.tsx` into your React project.
2. Include `styles.css` in your app (global `<style>` or CSS import).
3. Wire up the optional `onEmailSubmit` prop to your own newsletter backend:

```tsx
<SummerReadingQuiz
  onEmailSubmit={async (email, category) => {
    // Send to your API / Supabase / etc.
    await fetch("/api/newsletter-signup", {
      method: "POST",
      body: JSON.stringify({ email, category }),
    });
  }}
/>
```

## Iframe Auto-Resize

The component posts its height to `window.parent` on every step change. If you embed it in an iframe, listen for the message:

```js
window.addEventListener("message", (event) => {
  if (event.data?.type === "resize") {
    document.getElementById("quiz-iframe").style.height = event.data.height + "px";
  }
});
```

## Dependencies

- React 18+
- No other runtime dependencies required (all UI is plain JSX + CSS).
