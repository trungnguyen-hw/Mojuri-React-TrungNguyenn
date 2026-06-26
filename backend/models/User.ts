import mongoose, { Schema } from 'mongoose';

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'user'], default: 'user' },
    status: { type: String, enum: ['Active', 'Inactive', 'Blocked'], default: 'Active' },
  },
  { timestamps: true }
);

import { getWrappedModel } from '../lib/modelWrapper';

const MongooseUser = mongoose.models.User || mongoose.model('User', UserSchema);
export const User = getWrappedModel('User', MongooseUser);
export default User;
