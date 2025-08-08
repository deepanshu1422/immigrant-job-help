import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  name: string;
  image?: string;
  country?: string;
  visaStatus?: string;
  points: number;
  level: number;
  checklist: mongoose.Types.ObjectId[];
  completedGuides: mongoose.Types.ObjectId[];
  bookmarkedGuides: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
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
  image: String,
  country: {
    type: String,
    enum: ['US', 'CA', 'UK', 'AU'],
  },
  visaStatus: String,
  points: {
    type: Number,
    default: 0,
  },
  level: {
    type: Number,
    default: 1,
  },
  checklist: [{
    type: Schema.Types.ObjectId,
    ref: 'ChecklistItem',
  }],
  completedGuides: [{
    type: Schema.Types.ObjectId,
    ref: 'Guide',
  }],
  bookmarkedGuides: [{
    type: Schema.Types.ObjectId,
    ref: 'Guide',
  }],
}, {
  timestamps: true,
});

// Create indexes
UserSchema.index({ email: 1 });
UserSchema.index({ country: 1 });
UserSchema.index({ points: -1 });

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
