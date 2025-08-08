import mongoose, { Schema, Document } from 'mongoose';

export interface IReply extends Document {
  content: string;
  author: mongoose.Types.ObjectId;
  likes: number;
  isAnonymous: boolean;
  isBestAnswer: boolean;
  createdAt: Date;
}

export interface IPost extends Document {
  title: string;
  content: string;
  author: mongoose.Types.ObjectId;
  category: string;
  tags: string[];
  likes: number;
  replies: IReply[];
  isAnonymous: boolean;
  isSolved: boolean;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

const ReplySchema = new Schema<IReply>({
  content: {
    type: String,
    required: true,
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  likes: {
    type: Number,
    default: 0,
  },
  isAnonymous: {
    type: Boolean,
    default: false,
  },
  isBestAnswer: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

const PostSchema = new Schema<IPost>({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: [
      'general',
      'jobs',
      'housing',
      'education',
      'healthcare',
      'legal',
      'social',
      'resources'
    ],
  },
  tags: [String],
  likes: {
    type: Number,
    default: 0,
  },
  replies: [ReplySchema],
  isAnonymous: {
    type: Boolean,
    default: false,
  },
  isSolved: {
    type: Boolean,
    default: false,
  },
  views: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

// Create indexes
PostSchema.index({ category: 1, createdAt: -1 });
PostSchema.index({ tags: 1 });
PostSchema.index({ author: 1 });
PostSchema.index({ isSolved: 1 });

export default mongoose.models.Post || mongoose.model<IPost>('Post', PostSchema);
