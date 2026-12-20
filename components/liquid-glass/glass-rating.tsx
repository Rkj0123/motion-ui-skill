"use client";

import { type ComponentPropsWithRef } from "react";
import { Rating } from "../motion/rating";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/rating";
export type GlassRatingProps = ComponentPropsWithRef<typeof Rating>;

export function GlassRating(props: GlassRatingProps) {
  return <Rating {...props}
      renderStar={on => on >= 0 ? <InputFacet part="star-meniscus" finish={"active"} pulse={on} style={{ position: "absolute", bottom: -1, left: "15%", width: on === 50 ? "35%" : "70%", height: 3 }} /> : null} />;
}

export default GlassRating;
