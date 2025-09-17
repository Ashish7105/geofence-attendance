import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IAttendanceLog extends Document {
  userId: Types.ObjectId;
  usn: string;
  name: string;
  mobile: string;
  timestamp: Date;
  location: { lat: number; lng: number };
  qrSessionToken: string;
  faceDistance: number;
  faceVerified: boolean;
}

const AttendanceLogSchema = new Schema<IAttendanceLog>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  usn: { type: String, required: true },
  name: { type: String, required: true },
  mobile: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  qrSessionToken: { type: String, required: true },
  faceDistance: { type: Number, required: true },
  faceVerified: { type: Boolean, required: true }
});

const AttendanceLog = mongoose.models.AttendanceLog || mongoose.model<IAttendanceLog>('AttendanceLog', AttendanceLogSchema);
export default AttendanceLog;
