import mongoose, { Schema } from 'mongoose';

const ContactSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: { type: String, enum: ['unread', 'read'], default: 'unread' }
  },
  { timestamps: true }
);

import { getWrappedModel } from '../lib/modelWrapper';

const MongooseContact = mongoose.models.Contact || mongoose.model('Contact', ContactSchema);
export const Contact = getWrappedModel('Contact', MongooseContact);
export default Contact;
