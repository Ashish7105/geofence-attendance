// pages/api/qr.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const token = `QR-${Date.now()}`; // or use UUID
  res.status(200).json({ token });
}
