import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { dbConnect } from '../lib/db';
import { User } from '../models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'mojuripremiumjewelrysecretkey2026';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateToken(payload: { userId: string; email: string; role: string }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

export async function getAuthUser(req: Request) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.split(' ')[1];
  const decoded: any = verifyToken(token);
  if (!decoded || !decoded.userId) {
    return null;
  }

  await dbConnect();
  const user = await User.findById(decoded.userId).select('-password');
  return user;
}

export async function isAdmin(req: Request): Promise<boolean> {
  const user = await getAuthUser(req);
  return !!(user && user.role === 'admin');
}
export default {
  hashPassword,
  comparePassword,
  generateToken,
  verifyToken,
  getAuthUser,
  isAdmin
};
