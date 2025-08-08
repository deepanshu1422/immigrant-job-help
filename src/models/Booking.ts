import mongoose, { Schema, Document } from 'mongoose';

export interface IBooking extends Document {
  userId: mongoose.Types.ObjectId;
  serviceType: string;
  appointmentDate: Date;
  status: string;
  price: number;
  stripePaymentIntentId?: string;
  stripeSessionId?: string;
  notes?: string;
  providerNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  serviceType: {
    type: String,
    required: true,
    enum: [
      'resume-review',
      'mock-interview',
      'legal-consultation',
      'career-coaching',
      'document-translation'
    ],
  },
  appointmentDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    required: true,
    enum: ['pending', 'confirmed', 'completed', 'cancelled', 'refunded'],
    default: 'pending',
  },
  price: {
    type: Number,
    required: true,
  },
  stripePaymentIntentId: String,
  stripeSessionId: String,
  notes: String,
  providerNotes: String,
}, {
  timestamps: true,
});

// Create indexes
BookingSchema.index({ userId: 1, createdAt: -1 });
BookingSchema.index({ status: 1 });
BookingSchema.index({ appointmentDate: 1 });
BookingSchema.index({ serviceType: 1 });

export default mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);
