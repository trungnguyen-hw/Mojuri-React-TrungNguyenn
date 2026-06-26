import mongoose, { Schema } from 'mongoose';

const ProductSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, default: '' },
    thumbnail: { type: String, required: true },
    gallery: { type: [String], default: [] },
    price: { type: Number, required: true, min: 0 },
    salePrice: { type: Number, default: 0 },
    stock: { type: Number, required: true, default: 0 },
    category: { type: String, required: true },
    status: { type: String, enum: ['in_stock', 'out_of_stock'], default: 'in_stock' },
    isTrending: { type: Boolean, default: false },
    isNew: { type: Boolean, default: true }
  },
  { 
    timestamps: true,
    suppressReservedKeysWarning: true
  }
);

import { getWrappedModel } from '../lib/modelWrapper';

const MongooseProduct = mongoose.models.Product || mongoose.model('Product', ProductSchema);
export const Product = getWrappedModel('Product', MongooseProduct);
export default Product;
