import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '../../utils/dbConnect';
import User from '../../models/User';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const { usn, name, mobile, faceDescriptor } = req.body;

  if (!usn || !name || !mobile || !Array.isArray(faceDescriptor)) {
    return res.status(400).json({ success: false, error: 'Missing or invalid fields' });
  }

  await dbConnect();

  try {
    const existing = await User.findOne({ usn });
    if (existing) {
      return res.status(409).json({ success: false, error: 'User with this USN already exists' });
    }

    const user = await User.create({ usn, name, mobile, faceDescriptor });
    res.status(201).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
}
