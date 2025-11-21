import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  name: string;
  phone?: string;
  profile: {
    level: number;
    xp: number;
    xpToNextLevel: number;
    achievements: string[];
    guild: string;
    totalBookings: number;
    memberSince: Date;
  };
  role: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
    },
    profile: {
      level: { type: Number, default: 1 },
      xp: { type: Number, default: 0 },
      xpToNextLevel: { type: Number, default: 100 },
      achievements: [{ type: String }],
      guild: { type: String, default: 'none' },
      totalBookings: { type: Number, default: 0 },
      memberSince: { type: Date, default: Date.now },
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
