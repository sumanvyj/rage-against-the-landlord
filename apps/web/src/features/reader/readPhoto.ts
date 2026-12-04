// Reads text from a photo on this device. The reader's own files are served
// with the app (public/ocr), so neither the photo nor its text is ever sent.

interface Worker {
  recognize(image: HTMLCanvasElement): Promise<{ data: { text: string } }>;
  terminate(): Promise<unknown>;
}

interface Tesseract {
  createWorker(
    lang: string,
    mode: number,
    options: Record<string, unknown>,
  ): Promise<Worker>;
}

const base = () =>
  new URL(`${import.meta.env.BASE_URL}ocr/`, document.baseURI).href;

let library: Promise<Tesseract> | undefined;

function loadLibrary(): Promise<Tesseract> {
  library ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${base()}tesseract.min.js`;
    script.onload = () =>
      resolve((window as unknown as { Tesseract: Tesseract }).Tesseract);
    script.onerror = () => {
      library = undefined;
      reject(new Error('The text reader did not load.'));
    };
    document.head.append(script);
  });
  return library;
}

/** Phone photos are huge; a smaller greyscale copy reads faster and better. */
async function prepare(photo: Blob): Promise<HTMLCanvasElement> {
  const image = await createImageBitmap(photo, {
    imageOrientation: 'from-image',
  });
  const scale = Math.min(1, 2200 / Math.max(image.width, image.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  const context = canvas.getContext('2d')!;
  context.filter = 'grayscale(1)';
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  return canvas;
}

export async function readPhoto(
  photo: Blob,
  onProgress: (percent: number) => void,
): Promise<string> {
  const [tesseract, canvas] = await Promise.all([
    loadLibrary(),
    prepare(photo),
  ]);
  const worker = await tesseract.createWorker('eng', 1, {
    workerPath: `${base()}worker.min.js`,
    corePath: `${base()}tesseract-core-simd-lstm.wasm.js`,
    langPath: base().replace(/\/$/, ''),
    workerBlobURL: false,
    cacheMethod: 'none',
    logger: (m: { status: string; progress: number }) => {
      if (m.status === 'recognizing text') {
        onProgress(Math.round(m.progress * 100));
      }
    },
  });
  try {
    return (await worker.recognize(canvas)).data.text;
  } finally {
    await worker.terminate();
  }
}
