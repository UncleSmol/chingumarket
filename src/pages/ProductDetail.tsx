import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Product, Review } from "../types";
import { Star, Heart, Shield, Truck, RotateCcw, Send } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { formatCurrency, cn } from "../lib/utils";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import { supabase } from "../lib/supabase";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { products: storeProducts, reviews: storeReviews, loading: storeLoading, addToCart, toggleWishlist, wishlist, user, profile } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });
  const [localReviews, setLocalReviews] = useState<Review[]>([]);

  const product = (storeProducts || []).find(p => p.id === id) || null;

  const reviews = [
    ...(storeReviews || []).filter(r => r.productId === id),
    ...localReviews.filter(r => r.productId === id),
  ];

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !id) {
      toast.error("Please login to leave a review");
      return;
    }

    const reviewPayload = {
      product_id: id,
      user_id: user.id,
      user_name: profile?.full_name || user.user_metadata?.full_name || user.email?.split("@")[0] || "Customer",
      rating: newReview.rating,
      comment: newReview.comment,
      avatar_url: profile?.avatar_url || user.user_metadata?.avatar_url || user.user_metadata?.picture,
    };

    const { data, error } = await supabase
      .from("reviews")
      .insert([reviewPayload])
      .select("id,product_id,user_id,user_name,rating,comment,avatar_url,created_at")
      .single();

    if (error) {
      toast.error("Could not submit review");
      return;
    }

    setLocalReviews(prev => [
      {
        id: data.id,
        productId: data.product_id,
        userId: data.user_id,
        userName: data.user_name,
        rating: data.rating,
        comment: data.comment,
        createdAt: data.created_at,
        avatar_url: data.avatar_url,
      },
      ...prev,
    ]);
    toast.success("Review submitted");
    setNewReview({ rating: 5, comment: "" });
  };

  if (storeLoading) return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="w-16 h-16 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mb-4"></div>
      <p className="text-red-950/65 font-bold text-sm uppercase tracking-widest">Loading market item...</p>
    </div>
  );
  
  if (!product) return (
    <div className="min-h-screen pt-40 px-4 text-center">
      <div className="bento-card max-w-lg mx-auto py-24">
        <h2 className="text-3xl font-black mb-4">Market Item Not Found</h2>
        <p className="text-red-950/60 font-bold mb-8 italic">The item you are looking for does not exist or may have been removed.</p>
        <Link to="/shop" className="btn-bento-primary">Back to Shop</Link>
      </div>
    </div>
  );

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="max-w-5xl mx-auto px-4 pb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-24">
        {/* Gallery */}
        <div className="space-y-4 md:space-y-6 w-full">
          <div className="aspect-square bg-white bento-card !p-6 md:!p-12 flex items-center justify-center overflow-hidden">
            <motion.img
              key={activeImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              src={product.images[activeImage]}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>
          {/* Thumbnail strip — horizontal scroll on small screens if needed */}
          <div className="flex gap-2 md:gap-4 overflow-x-auto pb-2 no-scrollbar rounded-2xl p-2">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={cn(
                  "w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-white rounded-2xl border-2 transition-all p-2 flex-shrink-0",
                  activeImage === idx ? "border-slate-900 shadow-bento scale-105" : "border-slate-100 opacity-60 grayscale hover:grayscale-0"
                )}
              >
                <img src={img} alt="" className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="bento-card !p-6 sm:!p-8 md:!p-10 mb-6 md:mb-8 bg-red-950 text-white border-red-950 shadow-bento-lg">
            <p className="text-[10px] font-black uppercase tracking-widest text-amber-200 mb-2">{product.brand}</p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-4 md:mb-6 tracking-tighter leading-tight">{product.name}</h1>
            <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-8">
              <div className="flex items-center text-brand-amber text-xs md:text-base">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={cn("w-3 h-3 md:w-4 md:h-4", s <= Math.round(product.rating) ? "fill-current" : "text-white/20")} />
                ))}
              </div>
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest opacity-60">{reviews.length} verified reviews</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-amber-200">{formatCurrency(product.price)}</p>
              <div className="badge-bento !py-2 !px-4 !rounded-xl !font-black !text-[10px] uppercase border-2 flex items-center gap-2 bg-white/10 text-white border-white/20">
                <Truck className="w-4 h-4" />
                Local courier applies
              </div>
            </div>
          </div>

          <div className="bento-card !p-6 sm:!p-8 md:!p-10 mb-6 md:mb-8 flex-grow">
            <p className="text-xs sm:text-sm md:text-base text-red-950/70 font-bold leading-relaxed italic mb-8 md:mb-10 border-l-4 border-brand-rose pl-4 md:pl-6">
              "{product.description}"
            </p>

            <div className="flex flex-row gap-3 sm:gap-4">
              <button
                onClick={() => addToCart({
                  productId: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.images[0],
                  quantity: 1
                })}
                className="flex-1 btn-bento-primary !py-4 sm:!py-5 md:!py-6 text-sm sm:text-base shadow-bento-lg"
              >
                Add to Basket
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={cn(
                  "w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-2xl border-2 transition-all shadow-bento active:shadow-none active:translate-y-1",
                  isWishlisted ? "bg-brand-rose text-white border-red-950" : "bg-[#fffaf0] text-red-950 border-red-950"
                )}
              >
                <Heart className={cn("w-5 h-5 sm:w-6 sm:h-6", isWishlisted && "fill-current")} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4">
            <div className="bento-card !p-3 md:!p-4 flex flex-row items-center justify-center gap-2 sm:gap-3">
              <Shield className="w-4 h-4 text-brand-indigo shrink-0" />
              <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.1em] sm:tracking-tight">Secure</span>
            </div>
            <div className="bento-card !p-3 md:!p-4 flex flex-row items-center justify-center gap-2 sm:gap-3">
              <Truck className="w-4 h-4 text-brand-emerald shrink-0" />
              <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.1em] sm:tracking-tight">Fast</span>
            </div>
            <div className="bento-card !p-3 md:!p-4 flex flex-row items-center justify-center gap-2 sm:gap-3">
              <RotateCcw className="w-4 h-4 text-brand-rose shrink-0" />
              <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.1em] sm:tracking-tight">Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications & Reviews */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Specifications */}
        <div className="bento-card !p-6 sm:!p-8 md:!p-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-normal mb-6 md:mb-8 italic">Item Details</h2>
          <div className="space-y-1 md:space-y-2">
            {Object.entries(product.specs || {}).map(([key, value]) => (
              <div key={key} className="flex items-start justify-between py-3 sm:py-4 md:py-5 border-b-2 border-red-50 last:border-0 hover:bg-red-50 transition-colors px-2 sm:px-3 md:px-4 rounded-xl gap-4">
                <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-brand-rose min-w-[60px] sm:min-w-[80px] shrink-0">{key}</span>
                <span className="text-xs sm:text-sm font-black text-right">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="flex flex-col gap-8 md:gap-12">
          {/* Review Form */}
          {user ? (
            <form onSubmit={handleAddReview} className="bento-card !p-6 sm:!p-8 md:!p-10 bg-brand-emerald text-white border-red-950 shadow-bento-lg">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black uppercase tracking-tighter mb-4 md:mb-6">Leave a Review</h2>
              <div className="flex gap-2 md:gap-3 mb-4 md:mb-6">
                {[1, 2, 3, 4, 5].map((r) => (
                  <button
                    key={r} type="button" onClick={() => setNewReview({...newReview, rating: r})}
                    className={cn("w-6 h-6 md:w-8 md:h-8 transition-transform hover:scale-110", r <= newReview.rating ? "text-brand-amber" : "text-white/20")}
                  >
                    <Star className="w-full h-full fill-current" />
                  </button>
                ))}
              </div>
              <textarea
                required
                placeholder="Share your thoughts about this market item..."
                value={newReview.comment}
                onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                className="w-full bg-white/10 border-2 border-white/20 rounded-2xl p-4 md:p-6 min-h-[100px] md:min-h-[120px] outline-none focus:border-white transition-all text-sm mb-6 font-bold placeholder:text-white/40"
              />
              <button type="submit" className="w-full py-4 md:py-5 bg-[#fffaf0] text-brand-emerald rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-brand-rose hover:text-white transition-all shadow-bento active:shadow-none">
                <Send className="w-4 h-4" />
                <span>Submit Review</span>
              </button>
            </form>
          ) : (
            <div className="bento-card !p-6 sm:!p-8 md:!p-10 text-center bg-red-50 border-dashed">
              <h3 className="text-lg md:text-xl font-black mb-4 uppercase tracking-tighter">Want to leave a review?</h3>
              <p className="text-red-950/60 font-bold mb-6 md:mb-8 italic text-[10px] uppercase tracking-widest">Sign in to share your experience with this market item.</p>
              <Link to="/auth" className="btn-bento-secondary">Sign In</Link>
            </div>
          )}

          <div className="bento-card !p-6 sm:!p-8 md:!p-10 space-y-6 md:space-y-8">
            <h2 className="text-lg sm:text-xl md:text-2xl font-black uppercase tracking-normal mb-4 italic">Market Reviews</h2>
            <div className="space-y-6 md:space-y-8 divide-y-2 divide-red-50">
              {reviews.map((review) => (
                <div key={review.id} className="pt-4 md:pt-6 first:pt-0">
                  <div className="flex justify-between items-start mb-3 md:mb-4">
                    <div>
                      <p className="text-xs sm:text-sm font-black uppercase tracking-tight">{review.userName}</p>
                      <p className="text-[8px] md:text-[10px] font-bold text-red-950/45 uppercase tracking-widest mt-1">{new Date(review.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="flex text-brand-amber gap-0.5 md:gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={cn("w-2.5 h-2.5 md:w-3 md:h-3", s <= review.rating ? "fill-current" : "text-slate-100")} />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-red-950/70 font-bold italic leading-relaxed pl-3 md:pl-4 border-l-4 border-brand-rose/30">"{review.comment}"</p>
                </div>
              ))}
              {reviews.length === 0 && (
                <div className="text-center py-10 md:py-12">
                  <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest italic">No reviews yet. Be the first to leave one!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
