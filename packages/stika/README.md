# stika

Die-cut stickers for React. A starter set you import by name, plus community stickers you load by id.

```bash
npm i stika-ui
```

## Use a sticker

```tsx
import { PopCat, LaptopBuddy, ChefBuddy } from "stika";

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

The starter set: `StarSticker`, `HeartSticker`, `SmileSticker`, `CatSticker`, `RocketSticker`,
`CoffeeSticker`, `SunSticker`, `MoonSticker`, `BoltSticker`, `CloudSticker`, `FlowerSticker`,
`ArrowSticker`.

Import only what you use. Each sticker is tree-shakeable: importing one adds roughly 4 KB
(minified, React excluded) to your bundle.

## Use a community sticker

Anyone can draw a sticker on the Stika site and publish it. Each publish gets an id like
`handle/name@version`. Pin the version so it never changes under you:

```tsx
import { CommunitySticker } from "stika";

<CommunitySticker id="david/cat@2" size={140} peel />
```

It loads on the client, renders nothing while loading, and renders nothing if the sticker was
removed.

## Props

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `size` | `number \| string` | `96` | Rendered width. Height follows the sticker's shape. |
| `peel` | `boolean` | `false` | Tilts toward the cursor on hover (mouse only, respects reduced motion). |
| `alt` | `string` | the sticker's name | Accessible description. |
| `outline` | `number` | `6` | Die-cut border thickness, in art units (scales with `size`). |
| `outlineShape` | `"square" \| "round"` | `"round"` | |
| `className` | `string` | | |
| `style` | `CSSProperties` | | Setting `transform` here turns the peel tilt off. To rotate or position a sticker, wrap it in an element and style that. |

## Give any SVG the sticker look

```tsx
import { Sticker } from "stika";

<Sticker alt="My blob" width={100} height={100} size={120} peel>
  <circle cx={50} cy={50} r={40} fill="hotpink" />
</Sticker>
```

## Next.js

Works in the App Router. The components are client components, so you can import them from
server or client files.

## License

MIT
