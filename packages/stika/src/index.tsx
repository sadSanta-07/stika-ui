
import type { ComponentProps } from "react";

import { CommunitySticker as BaseCommunitySticker } from "../../../src/components/sticker/community-sticker";
import { STIKA_URL } from "./config";

// Generic building blocks
export { Sticker, type StickerProps } from "../../../src/components/sticker/sticker";
export { ArtSticker } from "../../../src/components/sticker/art-sticker";

// Individual stickers
export * from "../../../src/components/stickers";

export function CommunitySticker(
  props: ComponentProps<typeof BaseCommunitySticker>
) {
  return <BaseCommunitySticker baseUrl={STIKA_URL} {...props} />;
}
