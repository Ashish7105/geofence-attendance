import { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react"; // ✅ named import

const DynamicQR = () => {
  const [token, setToken] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const newToken = `token-${Date.now()}`;
      setToken(newToken);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ marginTop: "2rem" }}>
      <h2>Scan This QR Code</h2>
      <QRCodeCanvas value={token} size={256} /> {/* ✅ use QRCodeCanvas */}
      <p style={{ marginTop: "1rem" }}>{token}</p>
    </div>
  );
};

export default DynamicQR;
