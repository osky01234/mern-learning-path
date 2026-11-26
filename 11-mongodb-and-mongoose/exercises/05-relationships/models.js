import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    // TODO: name: required String, trimmed
    // TODO: email: required String, unique, lowercase, trimmed
  },
  { timestamps: true },
);

// An embedded sub-document schema: comments live INSIDE a post
const commentSchema = new mongoose.Schema(
  {
    // TODO: text: required String
    // TODO: authorName: required String
  },
  { timestamps: true },
);

const postSchema = new mongoose.Schema(
  {
    // TODO: title: required String, trimmed
    // TODO: body: String
    // TODO: author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
    // TODO: comments: [commentSchema] (an array of comments, default [])
  },
  { timestamps: true },
);

export const User = mongoose.models.User || mongoose.model('User', userSchema);
export const Post = mongoose.models.Post || mongoose.model('Post', postSchema);
