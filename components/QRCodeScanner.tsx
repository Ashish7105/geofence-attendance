import { useEffect, useRef } from "react";
import { Html5Qrcode, Html5QrcodeScanner, Html5QrcodeSupportedFormats } from "html5-qrcode";

const QRCodeScanner = ({ onScan }: { onScan: (data: string) => void }) => {
  const qrCodeRegionId = "qr-reader";
  const html5QrCodeRef = useRef<Html5Qrcode | null>(null);

  useEffect(() => {
    let isMounted = true;

    const initScanner = async () => {
      const qrElement = document.getElementById(qrCodeRegionId);
      if (!qrElement) return;

      html5QrCodeRef.current = new Html5Qrcode(qrCodeRegionId);

      try {
        const devices = await Html5Qrcode.getCameras();
        if (!devices || devices.length === 0) {
          console.warn("No camera devices found.");
          return;
        }

        const cameraId = devices[0].id;

        await html5QrCodeRef.current.start(
          cameraId,
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
            formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
          },
          (decodedText) => {
            if (!isMounted) return;
            console.log("✅ Scanned QR Token:", decodedText);
            onScan(decodedText);

            html5QrCodeRef.current?.stop().then(() => {
              html5QrCodeRef.current?.clear();
            });
          },
          (errorMessage) => {
            // Optional: log scan errors if needed
          }
        );
      } catch (err) {
        console.error("QR Code Start Error:", err);
      }
    };

    setTimeout(initScanner, 100); // Slight delay for div to render

    return () => {
      isMounted = false;
      html5QrCodeRef.current?.stop().catch(() => {});
    };
  }, []);

  return <div id={qrCodeRegionId} style={{ width: "300px", margin: "auto" }} />;
};

export default QRCodeScanner;
