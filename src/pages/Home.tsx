import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, PackageCheck, Star, Truck, User } from "lucide-react";
import { motion } from "motion/react";
import { useStore } from "../context/StoreContext";
import { formatCurrency } from "../lib/utils";
import { ProductCard } from "../components/shop/ProductCard";
import chinguIcon from "../assets/chingu-icon.png";

const Home = () => {
  const { products: storeProducts, reviews: storeReviews, wishlist, orders, user } = useStore();

  const products = storeProducts || [];

  const reviews = (storeReviews || []).map(r => {
    const product = products.find(p => p.id === r.productId);
    return {
      ...r,
      productName: product?.name || "Unknown Product",
      createdAt: r.createdAt
    };
  });

  const randomReview = reviews.length > 0 ? reviews[Math.floor(Math.random() * reviews.length)] : null;
  const averageRating = reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : "0.0";

  const brandCounts = products.reduce((acc, product) => {
    acc[product.brand] = (acc[product.brand] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topBrands = Object.entries(brandCounts)
    .sort(([, a]: [string, number], [, b]: [string, number]) => b - a)
    .slice(0, 6)
    .map(([name]) => name);

  const featuredProducts = products.sort(() => 0.5 - Math.random()).slice(0, 4);
  const wishlistProducts = products.filter(product => wishlist.includes(product.id)).slice(0, 4);
  const recentOrders = (orders || [])
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  return (
    <div className="pb-24">
      <section className="market-panel border-b">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-10 md:grid-cols-[1.15fr_0.85fr] md:px-6 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-12 bg-[color:var(--market-accent)]" />
              <span className="text-[11px] font-black uppercase tracking-[0.28em] market-accent">Chinese pantry and Asian groceries</span>
            </div>
            <h1 className="max-w-3xl text-5xl font-black leading-none tracking-normal sm:text-6xl md:text-7xl">
              Everyday market goods for home cooking.
            </h1>
            <p className="mt-6 max-w-xl text-base font-bold leading-8 market-muted">
              Fill your basket with noodles, rice, sauces, tea, snacks, and cooking staples selected for a familiar Asian market shelf.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-bento-primary">
                Shop the Pantry
              </Link>
              <Link to="/search" className="btn-bento-secondary">
                Find Ingredients
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="market-card border p-5"
          >
            <div className="flex items-start justify-between border-b market-border pb-5">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.25em] market-accent">Today at Chingu</p>
                <h2 className="mt-2 text-2xl font-black">Market Shelf</h2>
              </div>
              <img src={chinguIcon} alt="" className="h-16 w-16 rounded-xl object-cover ring-1 ring-red-950/10" />
            </div>
            <div className="divide-y market-border">
              {featuredProducts.slice(0, 3).map(product => (
                <Link key={product.id} to={`/product/${product.id}`} className="flex items-center gap-4 py-4">
                  <div className="h-16 w-16 shrink-0 rounded-lg market-strong p-2 ring-1 ring-[color:var(--market-line)]">
                    <img src={product.images[0]} alt={product.name} className="h-full w-full rounded-md object-contain" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-black">{product.name}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest market-muted">{product.brand}</p>
                  </div>
                  <p className="text-sm font-black market-accent">{formatCurrency(product.price)}</p>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="mb-6 flex items-end justify-between gap-4 border-b market-border pb-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] market-accent">Freshly stocked</p>
            <h2 className="mt-2 text-3xl font-black">Featured Picks</h2>
          </div>
          <Link to="/shop" className="hidden items-center gap-2 text-[11px] font-black uppercase tracking-widest market-accent md:flex">
            Open Pantry <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="market-panel border-y">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y px-4 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-6" style={{ borderColor: "var(--market-line)" }}>
          <div className="py-8">
            <PackageCheck className="mb-4 h-7 w-7 text-brand-rose" />
            <h3 className="text-lg font-black">Pantry Staples</h3>
            <p className="mt-2 max-w-xs text-sm font-bold leading-6 market-muted">Rice, noodles, sauces, and seasonings for weekday meals.</p>
          </div>
          <div className="py-8 md:px-8">
            <Truck className="mb-4 h-7 w-7 text-brand-emerald" />
            <h3 className="text-lg font-black">Packed Carefully</h3>
            <p className="mt-2 max-w-xs text-sm font-bold leading-6 market-muted">Orders are packed for jars, snacks, pantry bags, and bottles.</p>
          </div>
          <div className="py-8 md:pl-8">
            <Star className="mb-4 h-7 w-7 text-brand-amber" />
            <h3 className="text-lg font-black">Customer Finds</h3>
            <p className="mt-2 max-w-xs text-sm font-bold leading-6 market-muted">Browse trusted makers and discover new favorites.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 md:grid-cols-[0.8fr_1.2fr] md:px-6">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.25em] market-accent">Shop by maker</p>
          <h2 className="mt-2 text-3xl font-black">Popular Shelves</h2>
          <div className="mt-6 divide-y border-y market-border">
            {topBrands.map(brand => (
              <Link key={brand} to={`/shop?brand=${brand}`} className="flex items-center justify-between py-4">
                <span className="font-black uppercase tracking-wide">{brand}</span>
                <span className="text-[10px] font-black uppercase tracking-widest market-muted">{brandCounts[brand]} items</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="market-card border p-5">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-black">Saved Basket</h3>
              <span className="text-sm font-black market-accent">{wishlist.length}</span>
            </div>
            {user && wishlistProducts.length > 0 ? (
              <div className="space-y-3">
                {wishlistProducts.map(product => (
                  <div key={product.id} className="flex items-center gap-3">
                    <img src={product.images[0]} alt={product.name} className="h-12 w-12 market-strong object-contain p-1" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-black">{product.name}</p>
                      <p className="text-xs font-bold market-muted">{formatCurrency(product.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm font-bold leading-6 market-muted">{user ? "No saved market items yet." : "Login to view your saved basket."}</p>
            )}
            <Link to="/wishlist" className="mt-6 block text-[11px] font-black uppercase tracking-widest market-accent">View Saved Items</Link>
          </div>

          <div className="market-card border p-5">
            <h3 className="mb-5 text-xl font-black">Delivery Tracking</h3>
            {user && recentOrders.length > 0 ? (
              <div className="space-y-3">
                {recentOrders.map(order => (
                  <div key={order.id} className="flex items-center justify-between border-b market-border pb-3">
                    <div>
                      <p className="text-xs font-black">Order #{order.id.slice(-6)}</p>
                      <p className="text-[10px] font-black uppercase tracking-widest market-muted">{order.status}</p>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-brand-emerald">
                      {order.status === "delivered" ? "Complete" : "In progress"}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm font-bold leading-6 market-muted">{user ? "Place your first order to track delivery." : "Sign in to track orders."}</p>
            )}
            <Link to="/tracking" className="mt-6 block text-[11px] font-black uppercase tracking-widest market-accent">View Orders</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid grid-cols-1 items-center gap-8 border-t market-border py-10 md:grid-cols-[240px_1fr_auto]">
          <div>
            <span className="block text-5xl font-black">{averageRating}</span>
            <div className="mt-2 flex text-brand-amber">
              {[1, 2, 3, 4, 5].map(star => <Star key={star} className="h-4 w-4 fill-current" />)}
            </div>
            <p className="mt-2 text-[10px] font-black uppercase tracking-widest market-muted">{reviews.length} market reviews</p>
          </div>
          {randomReview ? (
            <div>
              <div className="mb-3 flex items-center gap-3">
                <div className="market-panel flex h-10 w-10 items-center justify-center overflow-hidden rounded-full">
                  {randomReview.avatar_url && randomReview.avatar_url.trim() ? (
                    <img src={randomReview.avatar_url} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-black">{randomReview.userName}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest market-muted">Bought: {randomReview.productName}</p>
                </div>
              </div>
              <p className="max-w-2xl border-l border-brand-rose pl-4 text-sm font-bold italic leading-7 market-muted">"{randomReview.comment}"</p>
            </div>
          ) : (
            <p className="text-sm font-bold market-muted">No reviews yet. Be the first to share your experience.</p>
          )}
          <Link to="/reviews" className="btn-bento-secondary">Read Reviews</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
