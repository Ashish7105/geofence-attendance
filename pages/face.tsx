// pages/face.tsx
import FaceScanner from '@/components/FaceScanner';

export default function FacePage() {
  const handleCapture = (descriptor: Float32Array) => {
    console.log('Captured Face Descriptor:', descriptor);
    // send to backend or store locally
  };

  return (
    <div>
      <h1>Face Login</h1>
      <FaceScanner onCapture={handleCapture} />
    </div>
  );
}
