import React, { useState, useLayoutEffect, useRef, useEffect } from "react";
import { Choices } from "./Playground";
import artwork from "./layouts.svg";
const layoutScenes = {
  Grid: {
    top: 94.5,
    height: 584,
    mobile: [549, 518],
    description: "Four equal cards in two columns.",
  },
  Staggered: {
    top: 809.5,
    height: 543,
    mobile: [549, 518],
    description: "Two equal-width columns of cards with varying heights.",
  },
  "Vertical List": {
    top: 1459.5,
    height: 750,
    mobile: [590, 435],
    description: "Six centred cards with different heights.",
  },
  "Horizontal List": {
    top: 2346.5,
    height: 399,
    mobile: [152.5, 1310],
    description: "Five portrait cards in a horizontal row.",
  },
};

export function Arrangements() {
  const [layout, set] = useState("Grid");
  const query = matchMedia("(max-width: 640px)");
  const [mobile, narrow] = useState(query.matches);
  useEffect(() => {
    const update = () => narrow(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const scene = layoutScenes[layout],
    [left, width] = mobile ? scene.mobile : [152.5, 1310];
  return (
    <>
      <div
        id="card-layout-preview"
        className="svg-arrangement-stage"
        data-layout={layout}
        role="region"
        aria-label={layout + ". " + scene.description}
      >
        <svg
          aria-hidden
          viewBox={[left, scene.top, width, scene.height].join(" ")}
          width={width}
          height={scene.height}
        >
          <image width="1614" height="2902" href={artwork} />
        </svg>
      </div>
      <div className="pattern-controls">
        <div id="card-layout-options">
          <Choices
            label="Arrangement"
            values={Object.keys(layoutScenes)}
            value={layout}
            onChange={set}
          />
        </div>
      </div>
    </>
  );
}
export function usePattern() {
  const [pattern, select] = useState("Image Card"),
    [loading, load] = useState(false),
    stage = useRef(null);
  const [lines, draw] = useState([]);
  useLayoutEffect(() => {
    if (!loading) return;
    const measure = () => {
      const s = stage.current,
        base = s.getBoundingClientRect(),
        boxes = [];
      for (const target of s.querySelectorAll(
        ".pattern-pane:not([hidden]) .pattern-copy > *, .pattern-pane:not([hidden]) footer button",
      )) {
        const r = document.createRange();
        r.selectNodeContents(target);
        for (const b of target.matches("button")
          ? [target.getBoundingClientRect()]
          : r.getClientRects())
          boxes.push({
            left: b.left - base.left,
            top: b.top - base.top + b.height * 0.18,
            width: b.width,
            height: Math.max(3, b.height * 0.64),
          });
      }
      draw(boxes);
    };
    measure();
    window.addEventListener("resize", measure);
    const id = setTimeout(() => load(false), 1900);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(id);
    };
  }, [loading]);
  return {
    stage,
    pattern,
    loading,
    refresh: () => load(!loading),
    choose: (x) => {
      load(false);
      select(x);
    },
    overlay: loading && (
      <div className="pattern-skeleton-overlay" aria-hidden>
        {lines.map((style, i) => (
          <span key={i} style={style} />
        ))}
      </div>
    ),
  };
}
