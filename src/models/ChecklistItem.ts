import mongoose, { Schema, Document } from 'mongoose';

export interface IChecklistItem extends Document {
  title: string;
  description: string;
  category: string;
  country: string;
  visaStatus?: string;
  priority: string;
  estimatedTime: string;
  requiredDocuments: string[];
  relatedLinks: string[];
  order: number;
  isCompleted: boolean;
  completedBy?: mongoose.Types.ObjectId;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ChecklistItemSchema = new Schema<IChecklistItem>({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: [
      'documents',
      'healthcare',
      'housing',
      'banking',
      'employment',
      'education',
      'transportation',
      'legal',
      'social'
    ],
  },
  country: {
    type: String,
    required: true,
    enum: ['US', 'CA', 'UK', 'AU', 'ALL'],
  },
  visaStatus: {
    type: String,
    enum: ['student', 'worker', 'permanent-resident', 'refugee', 'citizen', 'all'],
    default: 'all',
  },
  priority: {
    type: String,
    required: true,
    enum: ['high', 'medium', 'low'],
  },
  estimatedTime: {
    type: String,
    required: true,
  },
  requiredDocuments: [String],
  relatedLinks: [String],
  order: {
    type: Number,
    default: 0,
  },
  isCompleted: {
    type: Boolean,
    default: false,
  },
  completedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
  },
  completedAt: Date,
}, {
  timestamps: true,
});

// Create indexes
ChecklistItemSchema.index({ category: 1, country: 1, visaStatus: 1 });
ChecklistItemSchema.index({ priority: 1, order: 1 });
ChecklistItemSchema.index({ completedBy: 1 });

export default mongoose.models.ChecklistItem || mongoose.model<IChecklistItem>('ChecklistItem', ChecklistItemSchema);
