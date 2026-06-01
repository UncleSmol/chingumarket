import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { User } from "@supabase/supabase-js";
import toast from "react-hot-toast";
import { supabase } from "../lib/supabase";
import { Address, CartItem, Order, Product, Review, ReviewResponse, UserProfile } from "../types";

interface StoreContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  signOut: () => Promise<void>;
  products: Product[];
  reviews: Review[];
  reviewResponses: ReviewResponse[];
  orders: Order[];
  addresses: Address[];
  lastSync: string | null;
  fetchAddresses: () => Promise<void>;
  addAddress: (addressData: Omit<Address, "id" | "user_id" | "created_at" | "updated_at">) => Promise<Address | null>;
  updateAddress: (id: string, updates: Partial<Address>) => Promise<void>;
  deleteAddress: (id: string) => Promise<void>;
  setDefaultAddress: (id: string) => Promise<void>;
}

type ProductRow = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number | string;
  description: string;
  images: string[] | null;
  specs: Record<string, string> | null;
  stock_quantity: number;
  rating: number | string;
  review_count: number;
  created_at: string;
};

type ReviewRow = {
  id: string;
  product_id: string;
  user_id: string;
  user_name: string;
  rating: number;
  comment: string;
  avatar_url?: string;
  created_at: string;
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const readJson = <T,>(key: string, fallback: T): T => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const mapProduct = (row: ProductRow): Product => ({
  id: row.id,
  name: row.name,
  brand: row.brand,
  category: row.category,
  price: Number(row.price),
  description: row.description,
  images: row.images || [],
  specs: row.specs || {},
  stock: row.stock_quantity,
  rating: Number(row.rating),
  reviewCount: row.review_count,
  createdAt: row.created_at,
});

const mapReview = (row: ReviewRow): Review => ({
  id: row.id,
  productId: row.product_id,
  userId: row.user_id,
  userName: row.user_name,
  rating: row.rating,
  comment: row.comment,
  avatar_url: row.avatar_url,
  createdAt: row.created_at,
});

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewResponses, setReviewResponses] = useState<ReviewResponse[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [lastSync, setLastSync] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>(() => readJson("cart", []));
  const [wishlist, setWishlist] = useState<string[]>(() => readJson("wishlist", []));

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const fetchCatalog = useCallback(async () => {
    const [productsRes, reviewsRes, responsesRes] = await Promise.all([
      supabase
        .from("products")
        .select("id,name,brand,category,price,description,images,specs,stock_quantity,rating,review_count,created_at")
        .eq("is_active", true)
        .order("created_at", { ascending: false }),
      supabase
        .from("reviews")
        .select("id,product_id,user_id,user_name,rating,comment,avatar_url,created_at")
        .order("created_at", { ascending: false }),
      supabase
        .from("review_responses")
        .select("id,review_id,admin_id,admin_name,response,created_at")
        .order("created_at", { ascending: true }),
    ]);

    if (productsRes.error) throw productsRes.error;
    if (reviewsRes.error) throw reviewsRes.error;
    if (responsesRes.error) throw responsesRes.error;

    setProducts(((productsRes.data || []) as ProductRow[]).map(mapProduct));
    setReviews(((reviewsRes.data || []) as ReviewRow[]).map(mapReview));
    setReviewResponses((responsesRes.data || []) as ReviewResponse[]);
    setLastSync(new Date().toISOString());
  }, []);

  const fetchProfile = useCallback(async (currentUser: User) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("id,email,is_admin,full_name,avatar_url,wishlist")
      .eq("id", currentUser.id)
      .maybeSingle();

    if (error) throw error;

    if (data) {
      const nextProfile = data as UserProfile;
      setProfile(nextProfile);
      setWishlist(nextProfile.wishlist || []);
    } else {
      setProfile(null);
    }
  }, []);

  const fetchAddresses = useCallback(async () => {
    if (!user) {
      setAddresses([]);
      return;
    }

    const { data, error } = await supabase
      .from("addresses")
      .select("*")
      .eq("user_id", user.id)
      .order("is_default", { ascending: false })
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Could not load addresses");
      setAddresses([]);
      return;
    }

    setAddresses((data || []) as Address[]);
  }, [user]);

  const fetchOrders = useCallback(async (currentUser: User | null) => {
    if (!currentUser) {
      setOrders([]);
      return;
    }

    const { data, error } = await supabase
      .from("orders")
      .select("id,user_id,total_amount,status,tracking_number,delivery_address,created_at,updated_at,order_items(product_id,product_name,unit_price,quantity,image)")
      .eq("user_id", currentUser.id)
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Could not load orders");
      setOrders([]);
      return;
    }

    setOrders((data || []).map((order: any) => ({
      id: order.id,
      userId: order.user_id,
      totalAmount: Number(order.total_amount),
      status: order.status,
      trackingNumber: order.tracking_number,
      shippingAddress: order.delivery_address || {},
      createdAt: order.created_at,
      updatedAt: order.updated_at,
      items: (order.order_items || []).map((item: any) => ({
        productId: item.product_id,
        name: item.product_name,
        price: Number(item.unit_price),
        image: item.image || "",
        quantity: item.quantity,
      })),
    })));
  }, []);

  useEffect(() => {
    let isMounted = true;

    const bootstrap = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!isMounted) return;

        const currentUser = session?.user ?? null;
        setUser(currentUser);
        await fetchCatalog();

        if (currentUser) {
          await Promise.all([fetchProfile(currentUser), fetchOrders(currentUser)]);
        }
      } catch (error) {
        console.error("Supabase bootstrap failed:", error);
        toast.error("Could not connect to the database");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    bootstrap();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        await Promise.all([fetchProfile(currentUser), fetchOrders(currentUser)]);
      } else {
        setProfile(null);
        setWishlist(readJson("wishlist", []));
        setAddresses([]);
        setOrders([]);
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [fetchCatalog, fetchOrders, fetchProfile]);

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.productId === item.productId);
      if (existing) {
        return prev.map(i =>
          i.productId === item.productId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, item];
    });
    toast.success("Added to basket");
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(i => i.productId !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = async (productId: string) => {
    const nextWishlist = wishlist.includes(productId)
      ? wishlist.filter(id => id !== productId)
      : [...wishlist, productId];

    setWishlist(nextWishlist);
    toast.success(wishlist.includes(productId) ? "Removed from saved basket" : "Saved to basket");

    if (user) {
      const { error } = await supabase
        .from("profiles")
        .update({ wishlist: nextWishlist })
        .eq("id", user.id);

      if (error) toast.error("Saved locally, but database sync failed");
    }
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Sign out failed");
      return;
    }
    toast.success("Signed out");
  };

  const addAddress = async (addressData: Omit<Address, "id" | "user_id" | "created_at" | "updated_at">) => {
    if (!user) {
      toast.error("Sign in to save addresses");
      return null;
    }

    if (addressData.is_default) {
      await supabase.from("addresses").update({ is_default: false }).eq("user_id", user.id);
    }

    const { data, error } = await supabase
      .from("addresses")
      .insert([{ ...addressData, user_id: user.id }])
      .select()
      .single();

    if (error) {
      toast.error("Could not save address");
      return null;
    }

    await fetchAddresses();
    toast.success("Address saved");
    return data as Address;
  };

  const updateAddress = async (id: string, updates: Partial<Address>) => {
    if (!user) return;

    if (updates.is_default) {
      await supabase.from("addresses").update({ is_default: false }).eq("user_id", user.id);
    }

    const { error } = await supabase.from("addresses").update(updates).eq("id", id);
    if (error) {
      toast.error("Could not update address");
      return;
    }

    await fetchAddresses();
    toast.success("Address updated");
  };

  const deleteAddress = async (id: string) => {
    const { error } = await supabase.from("addresses").delete().eq("id", id);
    if (error) {
      toast.error("Could not delete address");
      return;
    }

    await fetchAddresses();
    toast.success("Address removed");
  };

  const setDefaultAddress = async (id: string) => {
    if (!user) return;
    await supabase.from("addresses").update({ is_default: false }).eq("user_id", user.id);
    await updateAddress(id, { is_default: true });
  };

  const value = useMemo<StoreContextType>(() => ({
    user,
    profile,
    loading,
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    wishlist,
    toggleWishlist,
    signOut,
    products,
    reviews,
    reviewResponses,
    orders,
    addresses,
    lastSync,
    fetchAddresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
  }), [addresses, cart, lastSync, loading, orders, products, profile, reviews, reviewResponses, user, wishlist, fetchAddresses]);

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};
