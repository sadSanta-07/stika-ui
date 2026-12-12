# stika-ui

Die-cut stickers for React. A starter set you import by name, plus community stickers you load by id.

```bash
npm i stika-ui
```

## Use a sticker

```tsx
import { PopCat, LaptopBuddy, ChefBuddy } from "stika-ui";

export default function App() {
  return (
    <div>
      <PopCat size={96} peel />
      <LaptopBuddy size={96} />
      <ChefBuddy size={96} />
    </div>
  );
}
```

Built-in exports include `PopCat`, `LaptopBuddy`, `ChefBuddy`, `KyodoCats`,
`BananaCat`, `PsyduckSweat`, `FormulaOne`, and many more. Browse the
[Stika sticker library](https://stika-ui.vercel.app/stickers) to explore them.

The package supports tree-shaking, so bundlers can omit unused sticker components
from your production bundle.

## Use a community sticker

Anyone can draw a sticker on the Stika site and publish it. Each publish gets an id like
`handle/name@version`. Pin the version so it never changes under you:

```tsx
import { CommunitySticker } from "stika-ui";

<CommunitySticker id="david/cat@2" size={140} peel />;
```

It loads on the client, renders nothing while loading, and renders nothing if the sticker was
removed.

## Built-in sticker props

Built-in stickers such as `PopCat`, `LaptopBuddy`, and `ChefBuddy` share these props:

| Prop           | Type                          | Description                                   |
| -------------- | ----------------------------- | --------------------------------------------- |
| `alt`          | `string` (optional)           | Accessible description.                       |
| `size`         | `number \| string`            | Rendered width. Height scales proportionally. |
| `peel`         | `boolean`                     | Enables the cursor-tilt peel effect.          |
| `sheen`        | `"sheen" \| "holo" \| "none"` | Reflection mode when peel is enabled.         |
| `spinOnClick`  | `boolean`                     | Triggers a 360° spin when clicked.            |
| `rotate`       | `number`                      | Initial rotation in degrees.                  |
| `color`        | `string`                      | Optional hex color tint.                      |
| `outline`      | `number`                      | Die-cut border thickness.                     |
| `outlineShape` | `"square" \| "round"`         | Die-cut border shape.                         |
| `draggable`    | `boolean`                     | Allows grabbing and dragging.                 |
| `className`    | `string`                      | CSS class name.                               |
| `style`        | `CSSProperties`               | Inline styles.                                |

## CommunitySticker props

| Prop          | Type                | Description                               |
| ------------- | ------------------- | ----------------------------------------- |
| `id`          | `string` (required) | Versioned sticker ID, e.g. `david/cat@2`. |
| `size`        | `number`            | Rendered width.                           |
| `peel`        | `boolean`           | Enables the peel effect.                  |
| `rotate`      | `number`            | Initial rotation in degrees.              |
| `color`       | `string`            | Optional hex color tint.                  |
| `className`   | `string`            | CSS class name.                           |
| `alt`         | `string`            | Accessible description.                   |
| `spinOnClick` | `boolean`           | Triggers a 360° spin when clicked.        |
| `baseUrl`     | `string`            | Custom base URL for the sticker API.      |

## Generic Sticker props

Use `Sticker` when wrapping your own SVG art or image.

| Prop           | Type                          | Default    | Description                           |
| -------------- | ----------------------------- | ---------- | ------------------------------------- |
| `alt`          | `string` (required)           | —          | Accessible description.               |
| `src`          | `string`                      | —          | Transparent PNG/WebP image source.    |
| `width`        | `number`                      | —          | Art width in its own units.           |
| `height`       | `number`                      | —          | Art height in its own units.          |
| `children`     | `ReactNode`                   | —          | Inline SVG art.                       |
| `size`         | `number \| string`            | `96`       | Rendered width.                       |
| `outline`      | `number`                      | `6`        | Die-cut border thickness.             |
| `outlineShape` | `"square" \| "round"`         | `"square"` | Die-cut border shape.                 |
| `peel`         | `boolean`                     | —          | Enables the cursor-tilt peel effect.  |
| `sheen`        | `"sheen" \| "holo" \| "none"` | —          | Reflection mode when peel is enabled. |
| `draggable`    | `boolean`                     | —          | Allows grabbing and dragging.         |
| `rotate`       | `number`                      | `0`        | Initial rotation in degrees.          |
| `color`        | `string`                      | —          | Optional hex color tint.              |
| `className`    | `string`                      | —          | CSS class name.                       |
| `style`        | `CSSProperties`               | —          | Inline styles.                        |
| `spinOnClick`  | `boolean`                     | —          | Triggers a 360° spin when clicked.    |

## Give any SVG the sticker look

```tsx
import { Sticker } from "stika-ui";

<Sticker alt="My blob" width={100} height={100} size={120} peel>
  <circle cx={50} cy={50} r={40} fill="hotpink" />
</Sticker>;
```

## Next.js

Works in the App Router. The components are client components, so you can import them from
server or client files.

## License

MIT
