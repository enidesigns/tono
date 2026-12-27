// The outlines and colours every sticker is cut from.
export const INK = {
  pink: "#f067a6",
  softPink: "#ffb3d9",
  blue: "#4a8aea",
  sky: "#8cc8ff",
  orange: "#ff6b1f",
  yellow: "#f8ec3c",
  sun: "#ffc629",
  green: "#12623f",
  mint: "#1fb573",
  lime: "#d9f27e",
  black: "#1f1d24",
} as const;

/** Draws a closed outline whose distance from the middle changes with the angle. */
function polar(radiusAt: (angle: number) => number): string {
  const steps = 240;
  let path = "";
  for (let step = 0; step < steps; step++) {
    const angle = (step / steps) * Math.PI * 2;
    const radius = radiusAt(angle);
    path += `${step ? "L" : "M"}${(Math.sin(angle) * radius).toFixed(1)} ${(-Math.cos(angle) * radius).toFixed(1)}`;
  }
  return `${path}Z`;
}

/** Long rounded petals, each given as [direction in degrees, length, width]. */
function petals(list: [number, number, number][]): string {
  return list
    .map(([degrees, length, width]) => {
      const cos = Math.cos((degrees * Math.PI) / 180);
      const sin = Math.sin((degrees * Math.PI) / 180);
      const point = (x: number, y: number) => `${(x * cos - y * sin).toFixed(1)} ${(x * sin + y * cos).toFixed(1)}`;
      return `M${point(-14, 0)}C${point(-width, -length * 0.45)} ${point(-width, -length)} ${point(0, -length)}C${point(width, -length)} ${point(width, -length * 0.45)} ${point(14, 0)}Z`;
    })
    .join("");
}

/** A postage stamp with round bites along every side. */
function stamp(width: number, height: number, spacing: number): string {
  const bite = 3.6;
  const side = (count: number, stepX: number, stepY: number) => {
    const length = Math.hypot(stepX, stepY);
    const unitX = stepX / length;
    const unitY = stepY / length;
    const toBite = `l${stepX / 2 - unitX * bite} ${stepY / 2 - unitY * bite}`;
    return `${toBite}a${bite} ${bite} 0 0 0 ${unitX * 2 * bite} ${unitY * 2 * bite}${toBite}`.repeat(count);
  };
  const across = Math.round(width / spacing);
  const down = Math.round(height / spacing);
  return `M${-width / 2} ${-height / 2}${side(across, width / across, 0)}${side(down, 0, height / down)}${side(across, -width / across, 0)}${side(down, 0, -height / down)}Z`;
}

export const SHAPES = {
  asterisk: petals([[4, 132, 35], [62, 122, 33], [124, 130, 35], [184, 120, 33], [240, 128, 35], [302, 124, 33]]) + polar(() => 56),
  smallAsterisk: petals([0, 60, 120, 180, 240, 300].map((degrees) => [degrees, 40, 11])),
  comma: "M0-66C44-66 70-34 68 6C66 66 26 112-24 128C-42 133-48 112-32 100C-10 84 2 70 4 60C-42 64-68 36-68 0C-68-38-40-66 0-66Z",
  questionHook: "M-48-58C-52-122 56-128 54-64C53-26 4-30 2 14",
  flower: polar((angle) => 60 + 5 * Math.cos(9 * angle)),
  scallop14: polar((angle) => 62 + 12 * Math.abs(Math.cos(7 * angle))),
  scallop16: polar((angle) => 61 + 10 * Math.abs(Math.cos(8 * angle))),
  /** Sixteen straight points, like a price burst. */
  burst: `${Array.from({ length: 32 }, (_, index) => {
    const angle = (index / 32) * Math.PI * 2;
    const radius = index % 2 ? 62 : 76;
    return `${index ? "L" : "M"}${(Math.sin(angle) * radius).toFixed(1)} ${(-Math.cos(angle) * radius).toFixed(1)}`;
  }).join("")}Z`,
  bubble: "M0-52C48-52 78-32 78-3C78 26 48 44 6 44C-4 44-10 43-18 42C-28 56-42 64-60 66C-50 56-47 46-48 34C-68 26-78 12-78-3C-78-32-48-52 0-52Z",
  ticket: "M-74-46H74Q84-46 84-36V-14A14 14 0 0 0 84 14V36Q84 46 74 46H-74Q-84 46-84 36V14A14 14 0 0 0-84-14V-36Q-84-46-74-46Z",
  exclamation: "M-34-74C-38-106 38-106 34-74L20 8C17 24-17 24-20 8Z",
  stamp: stamp(170, 86, 17),
  heart: "M0 34C-52 2-46-36-20-36C-7-36 0-25 0-17C0-25 7-36 20-36C46-36 52 2 0 34Z",
  cursor: "M-22-30L30-4L6 6L-6 30Z",
  rainbow: "M-118 40A118 118 0 0 1 118 40H70A70 70 0 0 0-70 40Z",
  spark: "M0-20Q3-3 20 0Q3 3 0 20Q-3 3-20 0Q-3-3 0-20Z",
};
