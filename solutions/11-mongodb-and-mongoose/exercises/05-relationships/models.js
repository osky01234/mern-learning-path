import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  },
  { timestamps: true },
);

const commentSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    authorName: { type: String, required: true },
  },
  { timestamps: true },
);

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    body: String,
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    comments: { type: [commentSchema], default: [] },
  },
  { timestamps: true },
);

export const User = mongoose.models.User || mongoose.model('User', userSchema);
export const Post = mongoose.models.Post || mongoose.model('Post', postSchema);
