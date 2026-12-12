# stika-ui

Die-cut stickers for React. Use built-in stickers, your own SVG art, or community stickers.

```bash
npm i stika-ui
```

## Built-in stickers

Import the stickers you need:

```tsx
import { PopCat, LaptopBuddy, ChefBuddy } from "stika-ui";

export default function App() {
  return (
    <div>
      <PopCat size={96} peel spinOnClick />
      <LaptopBuddy size={96} />
      <ChefBuddy size={96} />
    </div>
  );
}
```

## Spin on click

Add `spinOnClick` to make a sticker rotate 360° when clicked, then return to its original angle. It is disabled by default.

```tsx
<PopCat size={120} spinOnClick />
```

You can combine it with `peel` and `rotate`.

## Community stickers

Publish a sticker on the Stika site, then use its id:

```tsx
import { CommunitySticker } from "stika-ui";

<CommunitySticker id="david/cat@2" size={140} peel spinOnClick />
```

Pin a version (such as `@2`) to keep the sticker from changing when a newer version is published.

## Custom SVG

Use `Sticker` to give your own SVG art the die-cut look:

```tsx
import { Sticker } from "stika-ui";

<Sticker alt="My blob" width={100} height={100} size={120} spinOnClick>
  <circle cx={50} cy={50} r={40} fill="hotpink" />
</Sticker>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `number \| string` | `96` | Rendered width; height follows the sticker shape. |
| `peel` | `boolean` | `false` | Tilt toward the cursor on hover. |
| `spinOnClick` | `boolean` | `false` | Spin 360° when clicked. |
| `rotate` | `number` | `0` | Set the sticker's initial rotation in degrees. |
| `alt` | `string` | — | Accessible description. |
| `outline` | `number` | `6` | Die-cut border thickness (on `Sticker`). |
| `outlineShape` | `"square" \| "round"` | `"square"` | Die-cut border shape (on `Sticker`). |

## Next.js

Works with the App Router. Components are client components and can be imported from server or client files.

## License

MIT
