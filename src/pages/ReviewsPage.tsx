import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { Star, User, MessageCircle, Send, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import { ProductPreview } from "../components/ProductPreview";
import { supabase } from "../lib/supabase";

const ReviewsPage = () => {
  const { reviews: storeReviews, reviewResponses, products, user, profile } = useStore();
  const [adminResponses, setAdminResponses] = useState<Record<string, string>>({});
  const [submittingResponse, setSubmittingResponse] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'rating'>('newest');

  // Create product lookup
  const productMap = products.reduce((acc, product) => {
    acc[product.id] = product;
    return acc;
  }, {} as Record<string, any>);

  // Transform reviews to include full product data
  const reviews = (storeReviews || [])
    .map(r => ({
      ...r,
      product: productMap[r.productId],
      createdAt: r.createdAt
    }))
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

  const handleAdminResponse = async (reviewId: string) => {
    if (!user || !profile?.is_admin) return;

    const responseText = adminResponses[reviewId]?.trim();
    if (!responseText) {
      toast.error("Please enter a response");
      return;
    }

    setSubmittingResponse(reviewId);

    try {
      const { error } = await supabase
        .from("review_responses")
        .insert([{
          review_id: reviewId,
          admin_id: user.id,
          admin_name: profile.full_name || user.email?.split("@")[0] || "Admin",
          response: responseText,
        }]);

      if (error) throw error;
      toast.success("Response submitted");
      setAdminResponses(prev => ({ ...prev, [reviewId]: "" }));
    } catch {
      toast.error("Could not submit response");
    } finally {
      setSubmittingResponse(null);
    }
  };

  const isAdmin = profile?.is_admin;

  return (
    <div className="max-w-4xl mx-auto px-4 pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pt-8">
        <div className="flex items-center gap-4">
          <Link to="/" className="p-3 bg-amber-50 rounded-2xl border-2 border-red-950 hover:bg-red-50 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-normal">Market Reviews</h1>
            <p className="text-red-950/60 font-bold text-sm mt-1">See what customers are saying about our pantry items</p>
          </div>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-red-950/65">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'newest' | 'oldest' | 'rating')}
            className="bg-[#fffaf0] border-2 border-red-100 rounded-xl px-3 py-2 text-sm font-bold outline-none focus:border-brand-rose transition-colors"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bento-card !p-6 text-center"
        >
          <div className="text-3xl font-black text-brand-rose mb-2">
            {reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : '0.0'}
          </div>
          <div className="flex justify-center mb-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-4 h-4 fill-current text-brand-amber" />
            ))}
          </div>
          <p className="text-xs font-black text-red-950/45 uppercase tracking-widest">Average Rating</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bento-card !p-6 text-center"
        >
          <div className="text-3xl font-black text-brand-emerald mb-2">{reviews.length}</div>
          <MessageCircle className="w-8 h-8 text-brand-emerald mx-auto mb-2" />
          <p className="text-xs font-black text-red-950/45 uppercase tracking-widest">Total Reviews</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bento-card !p-6 text-center"
        >
          <div className="text-3xl font-black text-brand-rose mb-2">
            {reviews.filter(r => r.rating >= 4).length}
          </div>
          <div className="text-lg font-black text-brand-rose mb-2">★★★★☆</div>
          <p className="text-xs font-black text-red-950/45 uppercase tracking-widest">Positive Reviews</p>
        </motion.div>
      </div>

      {/* Reviews List */}
      <div className="space-y-8">
        {reviews.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <MessageCircle className="w-16 h-16 text-red-200 mx-auto mb-4" />
            <h3 className="text-xl font-black mb-2">No Reviews Yet</h3>
            <p className="text-red-950/60 font-bold mb-6">Be the first to share your market find.</p>
            <Link to="/shop" className="btn-bento-primary">
              Browse Pantry
            </Link>
          </motion.div>
        ) : (
          reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bento-card !p-6 md:!p-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Product Preview */}
                <div className="md:col-span-1">
                  {review.product && (
                    <ProductPreview product={review.product} compact={true} />
                  )}
                </div>

                {/* Review Content */}
                <div className="md:col-span-2 space-y-4">
                  {/* Review Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-amber-50 border-2 border-red-950 overflow-hidden flex items-center justify-center">
                        {review.avatar_url ? (
                          <img src={review.avatar_url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <User className="w-6 h-6" />
                        )}
                      </div>
                      <div>
                        <p className="font-black text-sm">{review.userName}</p>
                        <div className="flex items-center gap-2">
                          <div className="flex text-brand-amber">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} className={`w-3 h-3 ${s <= review.rating ? 'fill-current' : 'text-red-100'}`} />
                            ))}
                          </div>
                          <span className="text-xs font-bold text-red-950/45">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Review Content */}
                  <div className="mb-4">
                    <p className="text-red-950/75 font-bold italic border-l-4 border-brand-rose pl-4">
                      "{review.comment}"
                    </p>
                  </div>

                  {/* Admin Responses */}
                  {reviewResponses
                    .filter(response => response.review_id === review.id)
                    .map(response => (
                      <div key={response.id} className="bg-emerald-50 border-l-4 border-brand-emerald pl-4 py-3 mb-3 rounded-r-xl">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-black text-brand-emerald uppercase tracking-widest">Market Response</span>
                          <span className="text-xs font-bold text-red-950/45">
                            {new Date(response.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-red-950/75 font-bold italic text-sm">
                          "{response.response}"
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-xs font-black text-brand-emerald">{response.admin_name}</p>
                          <span className="bg-brand-amber text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border border-red-950">
                            Market
                          </span>
                        </div>
                      </div>
                    ))}

                  {/* Admin Response Section */}
                  {isAdmin && (
                    <div className="border-t-2 border-red-100 pt-4 mt-4">
                      <div className="flex gap-3">
                        <textarea
                          placeholder="Write a market response..."
                          value={adminResponses[review.id] || ''}
                          onChange={(e) => setAdminResponses(prev => ({ ...prev, [review.id]: e.target.value }))}
                          className="flex-1 bg-red-50 border-2 border-red-100 rounded-xl p-3 min-h-[70px] outline-none focus:border-brand-rose transition-colors text-sm"
                        />
                        <button
                          onClick={() => handleAdminResponse(review.id)}
                          disabled={submittingResponse === review.id || !adminResponses[review.id]?.trim()}
                          className="btn-bento-primary !py-2 !px-4 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {submittingResponse === review.id ? (
                            <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <Send className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewsPage;
