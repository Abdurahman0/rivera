import * as faceapi from 'face-api.js';

const MODEL_URL = '/models';
let loadPromise: Promise<void> | null = null;

export function loadFaceModels() {
  if (!loadPromise) {
    loadPromise = Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
      faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
      faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
    ]).then(async () => {
      // The first inference compiles the model graphs and runs several times slower
      // than the rest — pay that cost on a blank canvas at load time, not on the
      // person's first real capture.
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 224;
        canvas.height = 224;
        canvas.getContext('2d')?.fillRect(0, 0, 224, 224);
        await faceapi.detectSingleFace(canvas, detectorOptions).withFaceLandmarks().withFaceDescriptor();
      } catch {
        // Warm-up is best-effort; real captures still work without it.
      }
    });
  }
  return loadPromise;
}

const detectorOptions = new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.5 });

export async function detectFaceBox(video: HTMLVideoElement) {
  const detection = await faceapi.detectSingleFace(video, detectorOptions);
  if (!detection) return null;
  return detection.box;
}

export async function computeFaceDescriptor(video: HTMLVideoElement) {
  const detection = await faceapi
    .detectSingleFace(video, detectorOptions)
    .withFaceLandmarks()
    .withFaceDescriptor();
  if (!detection) return null;
  return Array.from(detection.descriptor);
}
