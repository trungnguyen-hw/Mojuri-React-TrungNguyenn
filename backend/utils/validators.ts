import { z } from 'zod';

export const RegisterSchema = z.object({
  name: z.string().min(2, { message: 'Tên phải từ 2 ký tự trở lên' }),
  email: z.string().email({ message: 'Email không đúng định dạng' }),
  password: z.string().min(6, { message: 'Mật khẩu phải từ 6 ký tự trở lên' })
});

export const LoginSchema = z.object({
  email: z.string().email({ message: 'Email không đúng định dạng' }),
  password: z.string().min(1, { message: 'Mật khẩu là bắt buộc' })
});

export const ProductSchema = z.object({
  name: z.string().min(2, { message: 'Tên sản phẩm phải từ 2 ký tự trở lên' }),
  slug: z.string().optional(),
  description: z.string().default(''),
  thumbnail: z.string().min(1, { message: 'Ảnh đại diện sản phẩm là bắt buộc' }),
  gallery: z.array(z.string()).default([]),
  price: z.number().min(0, { message: 'Giá sản phẩm không được nhỏ hơn 0' }),
  salePrice: z.number().min(0).default(0),
  stock: z.number().int().min(0, { message: 'Số lượng tồn kho không được nhỏ hơn 0' }),
  category: z.string().min(1, { message: 'Danh mục sản phẩm là bắt buộc' }),
  status: z.enum(['in_stock', 'out_of_stock']).default('in_stock'),
  isTrending: z.boolean().default(false),
  isNew: z.boolean().default(true)
});

export const CategorySchema = z.object({
  name: z.string().min(2, { message: 'Tên danh mục phải từ 2 ký tự trở lên' }),
  slug: z.string().optional(),
  description: z.string().default(''),
  status: z.enum(['Active', 'Inactive']).default('Active')
});

export const OrderItemSchema = z.object({
  productId: z.string().min(1),
  name: z.string().min(1),
  price: z.number().min(0),
  quantity: z.number().int().min(1),
  thumbnail: z.string().optional()
});

export const OrderSchema = z.object({
  customerName: z.string().min(2, { message: 'Tên khách hàng phải từ 2 ký tự trở lên' }),
  email: z.string().email({ message: 'Email không đúng định dạng' }),
  phone: z.string().min(9, { message: 'Số điện thoại không đúng định dạng' }),
  address: z.string().min(5, { message: 'Địa chỉ nhận hàng phải từ 5 ký tự trở lên' }),
  items: z.array(OrderItemSchema).min(1, { message: 'Đơn hàng phải chứa ít nhất 1 sản phẩm' }),
  subtotal: z.number().min(0),
  shippingFee: z.number().min(0).default(0),
  total: z.number().min(0),
  paymentMethod: z.string().min(1, { message: 'Phương thức thanh toán là bắt buộc' }),
  status: z.enum(['Pending', 'Processing', 'Shipping', 'Shipped', 'Delivered', 'Completed', 'Cancelled']).default('Pending')
});

export const ContactSchema = z.object({
  name: z.string().min(2, { message: 'Tên liên hệ phải từ 2 ký tự trở lên' }),
  email: z.string().email({ message: 'Email không đúng định dạng' }),
  subject: z.string().min(2, { message: 'Tiêu đề liên hệ phải từ 2 ký tự trở lên' }),
  message: z.string().min(5, { message: 'Nội dung liên hệ phải từ 5 ký tự trở lên' })
});

export const BlogSchema = z.object({
  title: z.string().min(5, { message: 'Tiêu đề bài viết phải từ 5 ký tự trở lên' }),
  slug: z.string().optional(),
  excerpt: z.string().default(''),
  content: z.string().min(10, { message: 'Nội dung bài viết phải từ 10 ký tự trở lên' }),
  coverImage: z.string().default(''),
  category: z.string().default(''),
  status: z.enum(['Draft', 'Published']).default('Draft')
});
