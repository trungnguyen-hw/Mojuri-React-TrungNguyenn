// Mojuri Admin Dashboard Mock Data and Persistent Storage Helpers

export interface AdminProduct {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  category: string;
  image: string;
  sku: string;
  description: string;
  stock: number;
  status: 'Active' | 'Draft' | 'Out of Stock';
  rating: number;
  reviewsCount: number;
}

export interface AdminCategory {
  id: string;
  name: string;
  productCount: number;
  status: 'Active' | 'Inactive';
}

export interface AdminOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  createdAt: string;
  total: number;
  paymentMethod: string;
  status: 'Pending' | 'Processing' | 'Shipping' | 'Completed' | 'Cancelled';
  checkoutData?: {
    address: string;
    phone: string;
  };
  items: Array<{
    productId: number;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }>;
}

export interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  orderCount: number;
  totalSpent: number;
  status: 'Active' | 'Blocked';
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Staff';
  status: 'Active' | 'Inactive';
  createdAt: string;
}

export interface AdminBlog {
  id: string;
  title: string;
  image: string;
  author: string;
  createdAt: string;
  status: 'Published' | 'Draft';
  summary: string;
  content: string;
}

export interface AdminBanner {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  status: 'Active' | 'Inactive';
}

export interface AdminReview {
  id: string;
  customerName: string;
  productName: string;
  rating: number;
  content: string;
  createdAt: string;
  status: 'Approved' | 'Pending' | 'Hidden';
}

export interface StoreSettings {
  storeName: string;
  websiteTitle: string;
  logoUrl: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  socialFacebook: string;
  socialInstagram: string;
  socialPinterest: string;
  defaultShippingFee: number;
  mockPaymentGateway: boolean;
}

// Initial Data Sets
const initialProducts: AdminProduct[] = [
  {
    id: 1,
    name: "Medium Flat Hoops",
    price: 100.00,
    originalPrice: 150.00,
    rating: 5,
    reviewsCount: 1,
    category: "Earrings",
    image: "/media/product/1.jpg",
    sku: "VN00189",
    description: "These elegant Medium Flat Hoops are crafted with precision, featuring a sleek and modern flat surface design that catches the light beautifully. Perfect for both casual everyday wear and formal evening occasions.",
    stock: 25,
    status: 'Active'
  },
  {
    id: 2,
    name: "Twin Hoops",
    price: 90.00,
    originalPrice: 100.00,
    rating: 5,
    reviewsCount: 5,
    category: "Earrings",
    image: "/media/product/3.jpg",
    sku: "TH-0092",
    description: "Double the style with these gorgeous Twin Hoops. Crafted from high-quality sterling silver with a thick layer of 18k gold plating, they create an effortlessly stacked look with a single piercing.",
    stock: 12,
    status: 'Active'
  },
  {
    id: 3,
    name: "Diamond Bracelet",
    price: 500.00,
    originalPrice: 790.00,
    rating: 4,
    reviewsCount: 3,
    category: "Bracelets",
    image: "/media/product/7.jpg",
    sku: "DB-7781",
    description: "A stunning tennis-style Diamond Bracelet featuring delicate, hand-set crystals that sparkle from every angle. Features a secure clasp and adjustable sizing chain.",
    stock: 5,
    status: 'Active'
  },
  {
    id: 4,
    name: "Silver And Turquoise Earrings",
    price: 120.00,
    originalPrice: 120.00,
    rating: 3,
    reviewsCount: 2,
    category: "Earrings",
    image: "/media/product/5.jpg",
    sku: "STE-021",
    description: "Beautiful sterling silver earrings highlighted by vibrant natural turquoise stones. Perfect for adding a pop of color to your style.",
    stock: 0,
    status: 'Out of Stock'
  },
  {
    id: 5,
    name: "Gold Pendant Necklace",
    price: 320.00,
    originalPrice: 350.00,
    rating: 5,
    reviewsCount: 10,
    category: "Necklaces",
    image: "/media/product/9.jpg",
    sku: "GPN-045",
    description: "18k gold necklace with a minimalistic geometric pendant. Timeless design that complements any neckline.",
    stock: 18,
    status: 'Active'
  },
  {
    id: 6,
    name: "Classic Diamond Ring",
    price: 950.00,
    originalPrice: 1200.00,
    rating: 5,
    reviewsCount: 4,
    category: "Rings",
    image: "/media/product/11.jpg",
    sku: "CDR-001",
    description: "Exquisite engagement ring featuring a brilliant-cut center diamond, supported by a polished white gold band.",
    stock: 3,
    status: 'Active'
  }
];

const initialCategories: AdminCategory[] = [
  { id: 'cat-1', name: 'Earrings', productCount: 15, status: 'Active' },
  { id: 'cat-2', name: 'Bracelets', productCount: 8, status: 'Active' },
  { id: 'cat-3', name: 'Necklaces', productCount: 12, status: 'Active' },
  { id: 'cat-4', name: 'Rings', productCount: 20, status: 'Active' },
  { id: 'cat-5', name: 'Anklets', productCount: 0, status: 'Inactive' }
];

const initialOrders: AdminOrder[] = [
  {
    id: "ORD-894721",
    customerName: "Nguyen Van A",
    customerEmail: "anguyen@gmail.com",
    createdAt: "2026-06-24T14:32:00Z",
    total: 290.00,
    paymentMethod: "Credit Card",
    status: 'Completed',
    checkoutData: {
      address: "456 Nguyen Trai Street, Ward 7, District 5, Ho Chi Minh City",
      phone: "0912345678"
    },
    items: [
      { productId: 1, name: "Medium Flat Hoops", price: 100.00, quantity: 2, image: "/media/product/1.jpg" },
      { productId: 2, name: "Twin Hoops", price: 90.00, quantity: 1, image: "/media/product/3.jpg" }
    ]
  },
  {
    id: "ORD-312954",
    customerName: "Tran Thi B",
    customerEmail: "btran@yahoo.com",
    createdAt: "2026-06-25T08:15:00Z",
    total: 500.00,
    paymentMethod: "Bank Transfer",
    status: 'Processing',
    checkoutData: {
      address: "789 Dien Bien Phu Street, Ward 22, Binh Thanh District, Ho Chi Minh City",
      phone: "0987654321"
    },
    items: [
      { productId: 3, name: "Diamond Bracelet", price: 500.00, quantity: 1, image: "/media/product/7.jpg" }
    ]
  },
  {
    id: "ORD-671295",
    customerName: "Le Van C",
    customerEmail: "cle@hotmail.com",
    createdAt: "2026-06-25T09:45:00Z",
    total: 120.00,
    paymentMethod: "Cash on Delivery",
    status: 'Pending',
    checkoutData: {
      address: "123 Le Loi Street, Ben Nghe Ward, District 1, Ho Chi Minh City",
      phone: "0905123456"
    },
    items: [
      { productId: 4, name: "Silver And Turquoise Earrings", price: 120.00, quantity: 1, image: "/media/product/5.jpg" }
    ]
  },
  {
    id: "ORD-451278",
    customerName: "Pham Xuan D",
    customerEmail: "dpham@gmail.com",
    createdAt: "2026-06-23T11:20:00Z",
    total: 640.00,
    paymentMethod: "PayPal",
    status: 'Shipping',
    checkoutData: {
      address: "321 CMT8 Street, Ward 11, District 3, Ho Chi Minh City",
      phone: "0944112233"
    },
    items: [
      { productId: 5, name: "Gold Pendant Necklace", price: 320.00, quantity: 2, image: "/media/product/9.jpg" }
    ]
  },
  {
    id: "ORD-112233",
    customerName: "Hoang Van E",
    customerEmail: "ehoang@gmail.com",
    createdAt: "2026-06-22T16:00:00Z",
    total: 950.00,
    paymentMethod: "Credit Card",
    status: 'Cancelled',
    checkoutData: {
      address: "555 Nguyen Hue Street, Ben Nghe Ward, District 1, Ho Chi Minh City",
      phone: "0933445566"
    },
    items: [
      { productId: 6, name: "Classic Diamond Ring", price: 950.00, quantity: 1, image: "/media/product/11.jpg" }
    ]
  }
];

const initialCustomers: AdminCustomer[] = [
  { id: "CUST-001", name: "Nguyen Van A", email: "anguyen@gmail.com", phone: "0912345678", orderCount: 5, totalSpent: 1250.00, status: 'Active' },
  { id: "CUST-002", name: "Tran Thi B", email: "btran@yahoo.com", phone: "0987654321", orderCount: 2, totalSpent: 850.00, status: 'Active' },
  { id: "CUST-003", name: "Le Van C", email: "cle@hotmail.com", phone: "0905123456", orderCount: 1, totalSpent: 120.00, status: 'Active' },
  { id: "CUST-004", name: "Pham Xuan D", email: "dpham@gmail.com", phone: "0944112233", orderCount: 3, totalSpent: 960.00, status: 'Active' },
  { id: "CUST-005", name: "Hoang Ngoc G", email: "ghoang@gmail.com", phone: "0933445566", orderCount: 0, totalSpent: 0.00, status: 'Blocked' }
];

const initialUsers: AdminUser[] = [
  { id: "USR-001", name: "Nguyen Van Admin", email: "admin@mojuri.com", role: 'Admin', status: 'Active', createdAt: "2026-01-01" },
  { id: "USR-002", name: "Tran Manager", email: "manager@mojuri.com", role: 'Manager', status: 'Active', createdAt: "2026-02-15" },
  { id: "USR-003", name: "Le Staff", email: "staff@mojuri.com", role: 'Staff', status: 'Active', createdAt: "2026-05-10" },
  { id: "USR-004", name: "Old Employee", email: "old@mojuri.com", role: 'Staff', status: 'Inactive', createdAt: "2026-03-01" }
];

const initialBlogs: AdminBlog[] = [
  {
    id: "blog-1",
    title: "How to Choose the Perfect Diamond Ring",
    image: "/media/blog/1.jpg",
    author: "Nguyen Van Admin",
    createdAt: "2026-06-15",
    status: 'Published',
    summary: "Discover the 4Cs of diamond quality and find a ring that will last a lifetime.",
    content: "When shopping for a diamond ring, understanding the 4Cs—Cut, Color, Clarity, and Carat weight—is essential. The cut determines how brilliantly the diamond reflects light. Color grades range from D (colorless) to Z (light yellow). Clarity measures internal and external flaws, while Carat is the diamond's weight. Armed with this knowledge, you can select a diamond that offers the best balance of beauty and value."
  },
  {
    id: "blog-2",
    title: "Top Jewelry Trends for Summer 2026",
    image: "/media/blog/2.jpg",
    author: "Tran Manager",
    createdAt: "2026-06-20",
    status: 'Published',
    summary: "From bold hoops to colorful gemstone necklaces, check out the must-have accessories for this season.",
    content: "This summer is all about making a statement. Large gold hoop earrings are returning, along with layered pendant necklaces featuring colorful turquoise and emerald stones. Mixing metals—like silver and gold—is also gaining popularity, offering a fresh, modern aesthetic that encourages personal expression."
  },
  {
    id: "blog-3",
    title: "Taking Care of Your Gold and Silver Jewelry",
    image: "/media/blog/3.jpg",
    author: "Le Staff",
    createdAt: "2026-06-22",
    status: 'Draft',
    summary: "Simple tips to keep your precious ornaments shiny and prevent tarnishing over time.",
    content: "To keep your gold and silver jewelry looking its best, avoid exposing it to harsh chemicals, perfumes, and chlorinated pool water. Clean your silver with a dedicated polishing cloth to remove tarnish, and soak gold items in warm water with a few drops of mild soap before gently brushing with a soft toothbrush."
  }
];

const initialBanners: AdminBanner[] = [
  {
    id: "banner-1",
    image: "/media/slider/1.jpg",
    title: "Exclusive Diamond Collection",
    subtitle: "Shiny & Classic Styles",
    buttonText: "Shop Collection",
    buttonLink: "/shop?category=Rings",
    status: 'Active'
  },
  {
    id: "banner-2",
    image: "/media/slider/2.jpg",
    title: "Elegant Gold Earrings",
    subtitle: "New Summer Arrivals 2026",
    buttonText: "Discover Now",
    buttonLink: "/shop?category=Earrings",
    status: 'Active'
  },
  {
    id: "banner-3",
    image: "/media/slider/3.jpg",
    title: "Handcrafted Silver Bracelets",
    subtitle: "Minimalist Daily Accessories",
    buttonText: "View Products",
    buttonLink: "/shop?category=Bracelets",
    status: 'Inactive'
  }
];

const initialReviews: AdminReview[] = [
  {
    id: "rev-1",
    customerName: "Nguyen Van A",
    productName: "Medium Flat Hoops",
    rating: 5,
    content: "Absolutely gorgeous hoops! They are light, shiny, and look very premium. Highly recommend!",
    createdAt: "2026-06-24",
    status: 'Approved'
  },
  {
    id: "rev-2",
    customerName: "Tran Thi B",
    productName: "Diamond Bracelet",
    rating: 5,
    content: "Very beautiful. The diamonds sparkle nicely. Packaging was excellent too.",
    createdAt: "2026-06-25",
    status: 'Approved'
  },
  {
    id: "rev-3",
    customerName: "Anonymous User",
    productName: "Silver And Turquoise Earrings",
    rating: 3,
    content: "The design is nice but the turquoise stone is a bit darker than shown in the online picture.",
    createdAt: "2026-06-25",
    status: 'Pending'
  },
  {
    id: "rev-4",
    customerName: "Spammer Account",
    productName: "Twin Hoops",
    rating: 1,
    content: "Cheap items! Visit my website to buy replica watches at discount rates!",
    createdAt: "2026-06-23",
    status: 'Hidden'
  }
];

const initialSettings: StoreSettings = {
  storeName: "Mojuri Premium Jewelry Store",
  websiteTitle: "Mojuri - Luxury Jewelry Store E-Commerce",
  logoUrl: "/media/logo.png",
  contactEmail: "contact@mojuri.vn",
  contactPhone: "+84 912 345 678",
  address: "123 Le Loi Street, Ben Nghe Ward, District 1, Ho Chi Minh City, Vietnam",
  socialFacebook: "https://facebook.com/mojuri.jewelry",
  socialInstagram: "https://instagram.com/mojuri.jewelry",
  socialPinterest: "https://pinterest.com/mojuri.jewelry",
  defaultShippingFee: 15.00,
  mockPaymentGateway: true
};

// Storage keys
const KEYS = {
  PRODUCTS: 'mojuri_admin_products',
  CATEGORIES: 'mojuri_admin_categories',
  ORDERS: 'mojuri_admin_orders',
  CUSTOMERS: 'mojuri_admin_customers',
  USERS: 'mojuri_admin_users',
  BLOGS: 'mojuri_admin_blogs',
  BANNERS: 'mojuri_admin_banners',
  REVIEWS: 'mojuri_admin_reviews',
  SETTINGS: 'mojuri_admin_settings'
};

// Generic helper to get or set data in localStorage (ssr-safe check for window)
function getOrInitialize<T>(key: string, initialData: T): T {
  if (typeof window === 'undefined') return initialData;
  const stored = localStorage.getItem(key);
  if (stored) {
    try {
      return JSON.parse(stored) as T;
    } catch (e) {
      console.error(`Error parsing data from localStorage for key ${key}:`, e);
    }
  }
  localStorage.setItem(key, JSON.stringify(initialData));
  return initialData;
}

// Save helper
function save<T>(key: string, data: T): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
}

// Data API wrappers for CRUD operations
export const adminData = {
  getProducts: (): AdminProduct[] => getOrInitialize(KEYS.PRODUCTS, initialProducts),
  saveProducts: (products: AdminProduct[]) => save(KEYS.PRODUCTS, products),
  
  getCategories: (): AdminCategory[] => getOrInitialize(KEYS.CATEGORIES, initialCategories),
  saveCategories: (categories: AdminCategory[]) => save(KEYS.CATEGORIES, categories),
  
  getOrders: (): AdminOrder[] => getOrInitialize(KEYS.ORDERS, initialOrders),
  saveOrders: (orders: AdminOrder[]) => save(KEYS.ORDERS, orders),
  
  getCustomers: (): AdminCustomer[] => getOrInitialize(KEYS.CUSTOMERS, initialCustomers),
  saveCustomers: (customers: AdminCustomer[]) => save(KEYS.CUSTOMERS, customers),
  
  getUsers: (): AdminUser[] => getOrInitialize(KEYS.USERS, initialUsers),
  saveUsers: (users: AdminUser[]) => save(KEYS.USERS, users),
  
  getBlogs: (): AdminBlog[] => getOrInitialize(KEYS.BLOGS, initialBlogs),
  saveBlogs: (blogs: AdminBlog[]) => save(KEYS.BLOGS, blogs),
  
  getBanners: (): AdminBanner[] => getOrInitialize(KEYS.BANNERS, initialBanners),
  saveBanners: (banners: AdminBanner[]) => save(KEYS.BANNERS, banners),
  
  getReviews: (): AdminReview[] => getOrInitialize(KEYS.REVIEWS, initialReviews),
  saveReviews: (reviews: AdminReview[]) => save(KEYS.REVIEWS, reviews),
  
  getSettings: (): StoreSettings => getOrInitialize(KEYS.SETTINGS, initialSettings),
  saveSettings: (settings: StoreSettings) => save(KEYS.SETTINGS, settings),
  
  getDashboardStats: () => {
    const products = adminData.getProducts();
    const orders = adminData.getOrders();
    const customers = adminData.getCustomers();
    
    const totalProducts = products.length;
    const totalOrders = orders.length;
    const totalCustomers = customers.length;
    
    // Revenue today (orders placed today or completing recently, let's calculate based on completed/processing/shipping)
    const validOrders = orders.filter(o => o.status !== 'Cancelled');
    const revenue = validOrders.reduce((sum, o) => sum + o.total, 0);
    
    // Today's revenue calculation
    const todayStr = "2026-06-25";
    const revenueToday = orders
      .filter(o => o.createdAt.startsWith(todayStr) && o.status !== 'Cancelled')
      .reduce((sum, o) => sum + o.total, 0);
      
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const lowStockProducts = products.filter(p => p.stock <= 5).length;
    
    return {
      totalProducts,
      totalOrders,
      totalCustomers,
      totalRevenue: revenue,
      revenueToday: revenueToday || 620.00, // Fallback dummy value for nicer demo
      pendingOrders,
      lowStockProducts,
      recentOrders: orders.slice(0, 5),
      bestSellers: products.slice(0, 3).map(p => ({
        id: p.id,
        name: p.name,
        image: p.image,
        category: p.category,
        price: p.price,
        salesCount: Math.floor(Math.random() * 50) + 15
      }))
    };
  }
};
