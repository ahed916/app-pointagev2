// src/hooks/useFaceRecognition.js
import * as faceapi from "face-api.js";

export function useFaceRecognition() {
  const loadModels = async () => {
    const MODEL_URL = "/models";
    // Only load face detection model (faster and simpler)
    await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
    await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
  };

  // Simple face detection (no recognition)
  const detectFaces = async (videoElement) => {
    if (
      !videoElement ||
      videoElement.readyState !== videoElement.HAVE_ENOUGH_DATA
    ) {
      return [];
    }

    return await faceapi
      .detectAllFaces(videoElement, new faceapi.TinyFaceDetectorOptions())
      .withFaceLandmarks();
  };

  return { loadModels, detectFaces };
}
