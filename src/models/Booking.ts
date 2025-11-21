import mongoose, { Schema, Document } from 'mongoose';

export interface IBooking extends Document {
  bookingId: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  event: {
    package: string;
    date: Date;
    time: string;
    hours: number;
    address: string;
    city: string;
    zip: string;
    distance: number;
  };
  addOns: string[];
  pricing: {
    basePrice: number;
    addOnsTotal: number;
    travelFee: number;
    subtotal: number;
    tax: number;
    total: number;
  };
  payment: {
    status: 'pending' | 'deposit_paid' | 'paid' | 'refunded';
    depositPaid: boolean;
    depositAmount: number;
    squarePaymentId?: string;
  };
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    bookingId: {
      type: String,
      required: true,
      unique: true,
    },
    customer: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
    },
    event: {
      package: { type: String, required: true },
      date: { type: Date, required: true },
      time: { type: String, required: true },
      hours: { type: Number, required: true },
      address: { type: String, required: true },
      city: { type: String, required: true },
      zip: { type: String, required: true },
      distance: { type: Number, default: 0 },
    },
    addOns: [{ type: String }],
    pricing: {
      basePrice: { type: Number, required: true },
      addOnsTotal: { type: Number, default: 0 },
      travelFee: { type: Number, default: 0 },
      subtotal: { type: Number, required: true },
      tax: { type: Number, required: true },
      total: { type: Number, required: true },
    },
    payment: {
      status: {
        type: String,
        enum: ['pending', 'deposit_paid', 'paid', 'refunded'],
        default: 'pending',
      },
      depositPaid: { type: Boolean, default: false },
      depositAmount: { type: Number, default: 0 },
      squarePaymentId: { type: String },
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending',
    },
    notes: { type: String, default: '' },
  },
  {
    timestamps: true,
  }
);

// Generate booking ID before save
BookingSchema.pre('save', async function (next) {
  if (!this.bookingId) {
    const count = await mongoose.model('Booking').countDocuments();
    this.bookingId = `BK${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

export default mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);
