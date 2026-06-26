import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { User } from '@/models/User';
import { hashPassword, generateToken } from '@/utils/auth';
import { RegisterSchema } from '@/utils/validators';
import { corsHeaders, handleOptions } from '@/utils/cors';

export async function OPTIONS() {
  return handleOptions();
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    if (body.fullName && !body.name) {
      body.name = body.fullName;
    }
    
    // Validation
    const parsed = RegisterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Dữ liệu không hợp lệ', errors: parsed.error.format() },
        { status: 400, headers: corsHeaders }
      );
    }
    
    const { name, email, password } = parsed.data;
    
    // Check exist
    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return NextResponse.json(
        { message: 'Email này đã tồn tại trên hệ thống' },
        { status: 400, headers: corsHeaders }
      );
    }
    
    // Create
    const hashed = await hashPassword(password);
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashed,
      role: 'user', // default user role
      status: 'Active'
    });
    
    // Token
    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role
    });
    
    return NextResponse.json(
      {
        message: 'Đăng ký tài khoản thành công',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        token
      },
      { status: 201, headers: corsHeaders }
    );
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { message: 'Lỗi máy chủ nội bộ', error: error.message },
      { status: 500, headers: corsHeaders }
    );
  }
}
