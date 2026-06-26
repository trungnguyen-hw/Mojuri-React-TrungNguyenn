import mongoose, { Schema } from 'mongoose';

const OrderItemSchema = new Schema({
  productId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  thumbnail: { type: String }
});

const OrderSchema = new Schema(
  {
    customerName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    items: { type: [OrderItemSchema], required: true },
    subtotal: { type: Number, required: true },
    shippingFee: { type: Number, default: 0 },
    total: { type: Number, required: true },
    paymentMethod: { type: String, required: true },
    status: { 
      type: String, 
      enum: ['Pending', 'Processing', 'Shipping', 'Shipped', 'Delivered', 'Completed', 'Cancelled'], 
      default: 'Pending' 
    }
  },
  { timestamps: true }
);

import { getWrappedModel } from '../lib/modelWrapper';

const MongooseOrder = mongoose.models.Order || mongoose.model('Order', OrderSchema);
export const Order = getWrappedModel('Order', MongooseOrder);
export default Order;
