import mongoose from 'mongoose';

export const STATUSES = ['wishlist', 'applied', 'interview', 'offer', 'rejected'];

const applicationSchema = new mongoose.Schema(
  {
    // Who owns this application. Every query filters by this, so users only ever see their own.
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
      maxlength: [100, 'Company must be 100 characters or less'],
    },
    position: {
      type: String,
      required: [true, 'Position is required'],
      trim: true,
      maxlength: [100, 'Position must be 100 characters or less'],
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: 'Status must be one of: ' + STATUSES.join(', ') },
      default: 'wishlist',
    },
    location: { type: String, trim: true, maxlength: 100, default: '' },
    url: {
      type: String,
      trim: true,
      default: '',
      match: [/^(https?:\/\/.+)?$/, 'Link must start with http:// or https://'],
    },
    salary: { type: String, trim: true, maxlength: 50, default: '' },
    notes: { type: String, maxlength: [2000, 'Notes must be 2000 characters or less'], default: '' },
    appliedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

export const Application =
  mongoose.models.Application || mongoose.model('Application', applicationSchema);
