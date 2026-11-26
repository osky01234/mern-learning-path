import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [60, 'Name must be 60 characters or less'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true, // creates a unique index; duplicates fail with error code 11000
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false, // never returned from queries unless we ask for it with .select('+password')
    },
  },
  {
    timestamps: true,
    toJSON: {
      // Whenever a user is turned into JSON (e.g. res.json(user)), remove these fields
      transform: (doc, ret) => {
        delete ret.password;
        delete ret.__v;
        return ret;
      },
    },
  },
);

// Hash the password before saving. NEVER store plain-text passwords!
userSchema.pre('save', async function hashPassword() {
  if (!this.isModified('password')) return; // only hash when the password is new or changed
  this.password = await bcrypt.hash(this.password, 12);
});

// Compare a login attempt with the stored hash
userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

export const User = mongoose.models.User || mongoose.model('User', userSchema);
