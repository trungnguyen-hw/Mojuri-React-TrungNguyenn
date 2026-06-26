import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { User } from '@/models/User';
import { comparePassword, generateToken } from '@/utils/auth';
import { LoginSchema } from '@/utils/validators';
import { corsHeaders, handleOptions } from '@/utils/cors';

export async function OPTIONS() {
  return handleOptions();
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    
    // Validation
    const parsed = LoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Dữ liệu không hợp lệ', errors: parsed.error.format() },
        { status: 400, headers: corsHeaders }
      );
    }
    
    const { email, password } = parsed.data;
    
    // Find User
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return NextResponse.json(
        { message: 'Email hoặc mật khẩu không chính xác' },
        { status: 401, headers: corsHeaders }
      );
    }
    
    if (user.status === 'Blocked') {
      return NextResponse.json(
        { message: 'Tài khoản của bạn đã bị khóa' },
        { status: 403, headers: corsHeaders }
      );
    }
    
    // Compare password
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return NextResponse.json(
        { message: 'Email hoặc mật khẩu không chính xác' },
        { status: 401, headers: corsHeaders }
      );
    }
    
    // Token
    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role
    });
    
    return NextResponse.json(
      {
        message: 'Đăng nhập thành công',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        token
      },
      { status: 200, headers: corsHeaders }
    );
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { message: 'Lỗi máy chủ nội bộ', error: error.message },
      { status: 500, headers: corsHeaders }
    );
  }
}
