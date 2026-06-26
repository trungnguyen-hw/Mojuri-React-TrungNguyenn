import mongoose, { Schema } from 'mongoose';

const BlogSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    excerpt: { type: String, default: '' },
    content: { type: String, default: '' },
    coverImage: { type: String, default: '' },
    category: { type: String, default: '' },
    status: { type: String, enum: ['Draft', 'Published'], default: 'Draft' }
  },
  { timestamps: true }
);

import { getWrappedModel } from '../lib/modelWrapper';

const MongooseBlog = mongoose.models.Blog || mongoose.model('Blog', BlogSchema);
export const Blog = getWrappedModel('Blog', MongooseBlog);
export default Blog;
