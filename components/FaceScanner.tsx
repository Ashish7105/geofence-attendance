// components/FaceScanner.tsx
import React, { useRef, useEffect, useState } from 'react';
import * as faceapi from 'face-api.js';

const FaceScanner: React.FC<{ onMatch: (descriptor: number[]) => void }> = ({ onMatch }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState('Loading face models...');

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = '/models'; // public/models/
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
      await faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL);
      setStatus('Starting camera...');
      startCamera();
    };

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        setStatus('Failed to access camera');
      }
    };

    loadModels();
  }, []);

  const captureFace = async () => {
    if (!videoRef.current) return;
    const detection = await faceapi
      .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (detection) {
      setStatus('✅ Face captured successfully!');
      onMatch(Array.from(detection.descriptor));
    } else {
      setStatus('❌ No face detected. Try again.');
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h3>Face Recognition</h3>
      <video ref={videoRef} autoPlay muted width={320} height={240} style={{ borderRadius: 8 }} />
      <br />
      <button onClick={captureFace} style={{ marginTop: 10 }}>Scan Face</button>
      <p>{status}</p>
    </div>
  );
};

export default FaceScanner;
