import React, { createContext, useContext, useState, useEffect } from 'react';
import { API_BASE_URL } from '../config/api';

export interface Product {
  id: number | string;
  name: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  category: string;
  image: string;
  hoverImage: string;
  sku: string;
  description: string;
  sizes: string[];
  colors: string[];
  hot: boolean;
  onSale: boolean;
  isNew?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

interface ShopContextType {
  products: Product[];
  loadingProducts: boolean;
  productsError: string;
  cart: CartItem[];
  wishlist: Product[];
  user: { email: string; id: string; role?: string } | null;
  quickViewProduct: Product | null;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  setQuickViewProduct: (product: Product | null) => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, size?: string, color?: string) => void;
  removeFromCart: (productId: number | string) => void;
  updateCartQty: (productId: number | string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: number | string) => boolean;
  loginUser: (email: string, id: string, role?: string) => void;
  logoutUser: () => void;
  cartSubtotal: number;
  cartCount: number;
  fetchProducts: (filters?: { category?: string; search?: string; sort?: string }) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('mojuri_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const savedWish = localStorage.getItem('mojuri_wishlist');
    return savedWish ? JSON.parse(savedWish) : [];
  });
  const [user, setUser] = useState<{ email: string; id: string; role?: string } | null>(() => {
    const savedUser = localStorage.getItem('mojuri_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('mojuri_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('mojuri_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const [productsError, setProductsError] = useState<string>('');

  // Fetch products from backend
  const fetchProducts = async (filters?: { category?: string; search?: string; sort?: string }) => {
    setLoadingProducts(true);
    setProductsError('');
    try {
      let url = `${API_BASE_URL}/products`;
      const params = new URLSearchParams();
      if (filters?.category) params.append('category', filters.category);
      if (filters?.search) params.append('search', filters.search);
      if (filters?.sort) params.append('sort', filters.sort);
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
      const response = await fetch(url);
      
      const contentType = response.headers.get("content-type");
      if (!response.ok || (contentType && contentType.includes("text/html"))) {
        throw new Error("Không tải được sản phẩm từ backend production.");
      }
      
      const data = await response.json();
      
      let productsList: any[] = [];
      if (Array.isArray(data)) {
        productsList = data;
      } else if (data && Array.isArray(data.products)) {
        productsList = data.products;
      } else if (data && Array.isArray(data.data)) {
        productsList = data.data;
      } else {
        throw new Error("Không tải được sản phẩm từ backend production.");
      }
      
      // Map MongoDB structure to old Frontend structure to prevent breaks
      const mapped = productsList.map((p: any) => ({
        id: p._id || p.id,
        name: p.name,
        price: p.salePrice && p.salePrice > 0 ? p.salePrice : p.price,
        originalPrice: p.price,
        rating: p.rating || 5,
        reviewsCount: p.reviewsCount || 0,
        category: p.category,
        image: p.thumbnail,
        hoverImage: p.gallery && p.gallery.length > 1 ? p.gallery[1] : p.thumbnail,
        sku: p.slug || p._id,
        description: p.description || '',
        sizes: p.sizes || ['S', 'M', 'L'],
        colors: p.colors || ['#d4b55c', '#c0c0c0'],
        hot: p.isTrending || false,
        onSale: !!(p.salePrice && p.salePrice < p.price),
        isNew: p.isNew !== undefined ? p.isNew : true
      }));
      
      setProducts(mapped);
    } catch (error: any) {
      console.error('Failed to fetch products from backend:', error);
      setProductsError(error.message || 'Không tải được sản phẩm từ backend production.');
      setProducts([]);
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addToCart = (product: Product, quantity = 1, size?: string, color?: string) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      }
      return [...prevCart, { product, quantity, selectedSize: size || product.sizes[0], selectedColor: color || product.colors[0] }];
    });
    // Open the cart drawer automatically for visual feedback!
    setCartOpen(true);
  };

  const removeFromCart = (productId: number | string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const updateCartQty = (productId: number | string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some((item) => item.id === product.id);
      if (exists) {
        return prevWishlist.filter((item) => item.id !== product.id);
      }
      return [...prevWishlist, product];
    });
  };

  const isInWishlist = (productId: number | string) => {
    return wishlist.some((item) => item.id === productId);
  };

  const loginUser = (email: string, id: string, role?: string) => {
    const userData = { email, id, role };
    setUser(userData);
    localStorage.setItem('mojuri_user', JSON.stringify(userData));
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('mojuri_user');
    localStorage.removeItem('mojuri_token');
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <ShopContext.Provider
      value={{
        products,
        loadingProducts,
        productsError,
        cart,
        wishlist,
        user,
        quickViewProduct,
        isCartOpen,
        isSearchOpen,
        setQuickViewProduct,
        setCartOpen,
        setSearchOpen,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        toggleWishlist,
        isInWishlist,
        loginUser,
        logoutUser,
        cartSubtotal,
        cartCount,
        fetchProducts,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
