import React, { useState } from 'react';
import LocationCheck from '@/components/LocationCheck';
import QRCodeScanner from '@/components/QRCodeScanner';
import DynamicQR from '@/components/DynamicQR';

const LAB_LAT = 13.03259317638415;
const LAB_LNG = 77.59256654710273;

const ScanPage: React.FC = () => {
  const [geoStatus, setGeoStatus] = useState<boolean>(false);

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <h1>Secure Attendance Scanner</h1>

      {/* 📍 Geo-Fencing Check */}
      <section style={{ marginBottom: '1.5rem' }}>
        <h3>Geo-Fence Status</h3>
        <LocationCheck
          targetLat={LAB_LAT}
          targetLng={LAB_LNG}
          radiusMeters={100}
          onResult={(within) => {
            console.log('Geo status:', within);
            setGeoStatus(within);
          }}
        />
        <p style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>
          {geoStatus ? '✅ You are within 100m range.' : '❌ You are outside the allowed area.'}
        </p>
      </section>

      {/* 🔁 Dynamic QR Code (Visible only if in range) */}
      {geoStatus && (
        <section style={{ marginBottom: '2rem' }}>
          <h3>QR Code (Auto-refresh)</h3>
          <DynamicQR />
        </section>
      )}

      {/* 📷 QR Scanner (Visible only if in range) */}
      {geoStatus && (
        <section>
          <h3>Scan QR Code</h3>
          <QRCodeScanner
            onScan={(token: string) => {
              console.log('✅ Scanned QR Token:', token);
              // Future: send token to backend for validation
            }}
            onError={(err: Error) => console.warn('QR Error:', err)}
          />
        </section>
      )}
    </div>
  );
};

export default ScanPage;
