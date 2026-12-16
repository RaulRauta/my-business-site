type Direction = "out" | "back" | "down" | "up";

const strokes: Record<Direction, string> = {
  out: "M3 13 13 3M5 3h8v8",
  back: "M13 13 3 3m0 8V3h8",
  down: "M8 2.5v11m-4.5-4.5L8 13.5 12.5 9",
  up: "M8 13.5v-11m-4.5 4.5L8 2.5 12.5 7",
};

export default function StudioArrow({direction = "out"}: {direction?: Direction}) {
  return (
    <svg data-studio-arrow width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false" fill="none">
      <path d={strokes[direction]} stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
