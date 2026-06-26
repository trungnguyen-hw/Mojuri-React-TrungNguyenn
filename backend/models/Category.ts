import mongoose, { Schema } from 'mongoose';

const CategorySchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, default: '' },
    status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
  },
  { timestamps: true }
);

import { getWrappedModel } from '../lib/modelWrapper';

const MongooseCategory = mongoose.models.Category || mongoose.model('Category', CategorySchema);
export const Category = getWrappedModel('Category', MongooseCategory);
export default Category;
