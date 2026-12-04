// Turns a tilted, unevenly lit phone photo into a flat black-on-white page.

const LIMIT = 45;

/** Brightness compared with the surrounding paper, so shadows disappear. */
function flatten({ data, width, height }: ImageData): Uint8ClampedArray {
  const row = width + 1;
  const sums = new Float64Array(row * (height + 1));
  const grey = new Uint8ClampedArray(width * height);
  for (let y = 0; y < height; y++) {
    let line = 0;
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const p = i * 4;
      grey[i] = 0.3 * data[p]! + 0.59 * data[p + 1]! + 0.11 * data[p + 2]!;
      line += grey[i]!;
      sums[(y + 1) * row + x + 1] = sums[y * row + x + 1]! + line;
    }
  }
  const r = Math.max(8, Math.round(Math.max(width, height) / 50));
  const flat = new Uint8ClampedArray(width * height);
  for (let y = 0; y < height; y++) {
    const top = Math.max(0, y - r) * row;
    const bottom = Math.min(height, y + r + 1) * row;
    for (let x = 0; x < width; x++) {
      const left = Math.max(0, x - r);
      const right = Math.min(width, x + r + 1);
      const total =
        sums[bottom + right]! -
        sums[top + right]! -
        sums[bottom + left]! +
        sums[top + left]!;
      const mean = total / (((bottom - top) / row) * (right - left));
      flat[y * width + x] = (grey[y * width + x]! / (mean || 1)) * 235;
    }
  }
  return flat;
}

/** The tilt, in degrees, at which the ink lines up best into rows of text. */
export function findTilt(
  flat: Uint8ClampedArray,
  width: number,
  height: number,
): number {
  const ink: number[] = [];
  flat.forEach((v, i) => {
    if (v < 190) ink.push(i);
  });
  const reach = width + height;
  const score = (degrees: number) => {
    const angle = (degrees * Math.PI) / 180;
    const [sin, cos] = [Math.sin(angle), Math.cos(angle)];
    const rows = new Float64Array(reach * 2);
    for (const i of ink) {
      const y = Math.floor(i / width) * cos - (i % width) * sin;
      // Shared between two rows: rounding would favour 45 degrees.
      const at = Math.floor(y);
      rows[at + reach]! += 1 - (y - at);
      rows[at + reach + 1]! += y - at;
    }
    let sum = 0;
    for (let i = 2; i < rows.length; i++) sum += (rows[i]! - rows[i - 2]!) ** 2;
    return sum;
  };
  const best = (from: number, to: number, step: number) => {
    let [top, at] = [-1, 0];
    for (let d = from; d <= to; d += step) {
      const s = score(d);
      if (s > top) [top, at] = [s, d];
    }
    return at;
  };
  const rough = best(-LIMIT, LIMIT, 1);
  return best(rough - 1, rough + 1, 0.2);
}

function draw(image: CanvasImageSource, w: number, h: number, degrees = 0) {
  const angle = (degrees * Math.PI) / 180;
  const [sin, cos] = [Math.abs(Math.sin(angle)), Math.abs(Math.cos(angle))];
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * cos + h * sin);
  canvas.height = Math.round(w * sin + h * cos);
  const context = canvas.getContext('2d', { willReadFrequently: true })!;
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.translate(canvas.width / 2, canvas.height / 2);
  context.rotate(-angle);
  context.drawImage(image, -w / 2, -h / 2, w, h);
  context.resetTransform();
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
  return { canvas, context, pixels };
}

export function straighten(image: ImageBitmap): HTMLCanvasElement {
  const longest = Math.max(image.width, image.height);
  const size = (limit: number): [number, number] => {
    const scale = Math.min(1, limit / longest);
    return [Math.round(image.width * scale), Math.round(image.height * scale)];
  };
  const small = draw(image, ...size(800)).pixels;
  const tilt = findTilt(flatten(small), small.width, small.height);

  const { canvas, context, pixels } = draw(image, ...size(2400), tilt);
  flatten(pixels).forEach((v, i) => {
    pixels.data.fill(v, i * 4, i * 4 + 3);
  });
  context.putImageData(pixels, 0, 0);
  return canvas;
}
