import mongoose, { Schema, Document } from 'mongoose';

export interface IGuide extends Document {
  title: string;
  slug: string;
  description: string;
  content: string;
  category: string;
  country: string;
  tags: string[];
  author: string;
  readTime: number;
  views: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GuideSchema = new Schema<IGuide>({
  title: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: [
      'visa-immigration',
      'housing',
      'employment',
      'education',
      'healthcare',
      'legal',
      'community',
      'mental-health',
      'language'
    ],
  },
  country: {
    type: String,
    required: true,
    enum: ['US', 'CA', 'UK', 'AU', 'ALL'],
  },
  tags: [String],
  author: {
    type: String,
    required: true,
  },
  readTime: {
    type: Number,
    default: 5,
  },
  views: {
    type: Number,
    default: 0,
  },
  isPublished: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

// Create indexes
GuideSchema.index({ slug: 1 });
GuideSchema.index({ category: 1, country: 1 });
GuideSchema.index({ tags: 1 });
GuideSchema.index({ isPublished: 1, createdAt: -1 });

export default mongoose.models.Guide || mongoose.model<IGuide>('Guide', GuideSchema);
