// components/QRCodeDisplay.tsx
import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { v4 as uuidv4 } from 'uuid';

const QRCodeDisplay: React.FC = () => {
  const [qrValue, setQrValue] = useState('');
  const [qrImageUrl, setQrImageUrl] = useState('');

  const generateQR = async () => {
    const sessionToken = uuidv4(); // create a new unique token
    setQrValue(sessionToken);

    const url = await QRCode.toDataURL(sessionToken);
    setQrImageUrl(url);
  };

  useEffect(() => {
    generateQR(); // generate initially
    const interval = setInterval(generateQR, 10000); // rotate every 10 seconds

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div style={{ textAlign: 'center' }}>
      <h3>Session QR Code</h3>
      <img src={qrImageUrl} alt="QR Code" width={200} height={200} />
      <p style={{ wordBreak: 'break-word' }}>Token: {qrValue}</p>
    </div>
  );
};

export default QRCodeDisplay;
