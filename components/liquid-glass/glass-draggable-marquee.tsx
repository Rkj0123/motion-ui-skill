"use client";

import { type ComponentProps, type ReactNode } from "react";
import Image from "next/image";
import DraggableMarquee from "../craft/draggable-marquee";
import { MediaOptic } from "./lanes/media/optic";

interface MediaFrame {
  src: string;
  id?: string | number;
  alt?: string;
  width?: number;
  height?: number;
  imageClassName?: string;
}

type TrackProps = Omit<ComponentProps<typeof DraggableMarquee>, "items" | "renderItem">;
export type GlassDraggableMarqueeProps<T = MediaFrame> = TrackProps & {
  items?: T[];
  renderItem?: (item: T, index: number) => ReactNode;
};

// The original track delegates its frame contents to renderItem and retains ownership of drag and keyboard navigation.
const Track = DraggableMarquee as unknown as <T>(props: GlassDraggableMarqueeProps<T>) => ReactNode;

export function GlassDraggableMarquee<T = MediaFrame>({ renderItem, ...props }: GlassDraggableMarqueeProps<T>) {
  function renderFrame(item: T, index: number) {
    const frame = item as MediaFrame;
    return (
      <div data-media-surface="window" className="relative h-full overflow-hidden rounded-[inherit]">
        {renderItem ? renderItem(item, index) : (
          <Image src={frame.src} alt={frame.alt ?? "marquee-item"} width={frame.width ?? 400}
            height={frame.height ?? 500} className={frame.imageClassName ?? "h-auto max-w-full object-cover"} />
        )}
        <MediaOptic finish="window" />
      </div>
    );
  }
  return <Track {...props} renderItem={renderFrame} />;
}
export default GlassDraggableMarquee;
