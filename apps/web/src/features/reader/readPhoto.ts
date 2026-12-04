// Reads text from a photo on this device. The reader's own files are served
// with the app (public/ocr), so neither the photo nor its text is ever sent.

import { straighten } from './straighten.ts';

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

const loading = new Map<string, Promise<void>>();

function loadScript(name: string): Promise<void> {
  let script = loading.get(name);
  if (!script) {
    script = new Promise((resolve, reject) => {
      const element = document.createElement('script');
      element.src = base() + name;
      element.onload = () => resolve();
      element.onerror = () => {
        loading.delete(name);
        reject(new Error(`${name} did not load.`));
      };
      document.head.append(element);
    });
    loading.set(name, script);
  }
  return script;
}

async function loadLibrary(): Promise<Tesseract> {
  await loadScript('tesseract.min.js');
  return (window as unknown as { Tesseract: Tesseract }).Tesseract;
}

interface HeifImage {
  get_width(): number;
  get_height(): number;
  display(target: ImageData, done: (result: ImageData | null) => void): void;
}

interface Heif {
  HeifDecoder: new () => { decode(file: ArrayBuffer): HeifImage[] };
}

/** iPhone photos (HEIC), which only Safari can open by itself. */
async function openHeic(photo: Blob): Promise<ImageBitmap> {
  await loadScript('libheif-bundle.js');
  const { libheif } = window as unknown as { libheif: Heif | (() => Heif) };
  const heif = typeof libheif === 'function' ? libheif() : libheif;
  const [image] = new heif.HeifDecoder().decode(await photo.arrayBuffer());
  if (!image) throw new Error('Not a photo.');
  const pixels = await new Promise<ImageData>((resolve, reject) =>
    image.display(
      new ImageData(image.get_width(), image.get_height()),
      (result) =>
        result ? resolve(result) : reject(new Error('Photo did not open.')),
    ),
  );
  return createImageBitmap(pixels);
}

async function prepare(photo: Blob): Promise<HTMLCanvasElement> {
  const image = await createImageBitmap(photo, {
    imageOrientation: 'from-image',
  }).catch(() => openHeic(photo));
  const page = straighten(image);
  image.close();
  return page;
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
