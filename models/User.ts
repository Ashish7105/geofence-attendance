import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  usn: string;
  name: string;
  mobile: string;
  faceDescriptor: number[];
}

const UserSchema = new Schema<IUser>({
  usn: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  mobile: { type: String, required: true },
  faceDescriptor: { type: [Number], required: true },
});

const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
export default User;
