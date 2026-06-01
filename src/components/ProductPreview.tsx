import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { formatCurrency } from "../lib/utils";
import { Star } from "lucide-react";

interface ProductPreviewProps {
  product: any;
  compact?: boolean;
}

export const ProductPreview: React.FC<ProductPreviewProps> = ({ product, compact = false }) => {
  if (!product) return null;

  return (
    <Link to={`/product/${product.id}`} className="group">
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-white rounded-2xl border-2 border-slate-100 hover:border-slate-900 transition-all overflow-hidden shadow-bento group-hover:shadow-bento-lg"
      >
        <div className={`relative ${compact ? 'aspect-square' : 'aspect-video'} overflow-hidden`}>
          <img
            src={product.images[0] || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3 right-3">
            <h4 className={`font-black text-white mb-1 line-clamp-2 ${compact ? 'text-sm' : 'text-base'}`}>
              {product.name}
            </h4>
            <div className="flex items-center justify-between">
              <span className={`font-black text-brand-indigo ${compact ? 'text-sm' : 'text-base'}`}>
                {formatCurrency(product.price)}
              </span>
              <div className="flex items-center text-brand-amber">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-3 h-3 ${s <= Math.round(product.rating) ? 'fill-current' : 'text-white/50'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};