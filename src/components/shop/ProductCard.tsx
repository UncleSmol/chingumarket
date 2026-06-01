import React from "react";
import { Link } from "react-router-dom";
import { Heart, Star } from "lucide-react";
import { Product } from "../../types";
import { useStore } from "../../context/StoreContext";
import { formatCurrency, cn } from "../../lib/utils";
import { motion } from "motion/react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, wishlist, addToCart } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <motion.div
      initial={{ y: 16, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="market-card group flex h-full flex-col border transition-colors market-hover"
    >
      <div className="relative border-b market-border market-strong">
        <Link to={`/product/${product.id}`} className="flex aspect-square items-center justify-center p-6">
          <img
            src={product.images[0] || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop"}
            alt={product.name}
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.stock < 5 && product.stock > 0 && (
            <span className="bg-brand-rose px-2 py-1 text-[8px] font-black uppercase tracking-widest text-white">
              Limited
            </span>
          )}
          {product.stock === 0 && (
            <span className="bg-red-950 px-2 py-1 text-[8px] font-black uppercase tracking-widest text-white">
              Sold Out
            </span>
          )}
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className={cn(
            "absolute right-3 top-3 p-2 transition-colors",
            isWishlisted ? "bg-brand-rose text-white" : "market-card market-hover"
          )}
          aria-label="Toggle saved item"
        >
          <Heart className={cn("h-4 w-4", isWishlisted && "fill-current")} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-3 flex justify-between gap-3">
          <p className="text-[10px] font-black uppercase tracking-widest market-accent">{product.brand}</p>
          <div className="flex items-center gap-1 text-xs font-black text-brand-amber">
            <Star className="h-3 w-3 fill-current" />
            <span>{product.rating.toFixed(1)}</span>
          </div>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="mb-3 min-h-12 text-base font-black leading-6 transition-colors group-hover:text-[color:var(--market-accent)]">
            {product.name}
          </h3>
        </Link>

        <p className="mb-4 min-h-16 text-xs font-bold leading-5 market-muted">
          {product.description}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3">
          <div>
            <p className="text-xl font-black tracking-normal">
              {formatCurrency(product.price)}
            </p>
            <span className="mt-1 inline-block text-[9px] font-black uppercase tracking-widest market-muted">
              Local Courier
            </span>
          </div>

          <button
            disabled={product.stock === 0}
            onClick={() => addToCart({
              productId: product.id,
              name: product.name,
              price: product.price,
              image: product.images[0],
              quantity: 1
            })}
            className="border market-border px-3 py-2 text-[10px] font-black uppercase tracking-widest transition-colors market-hover disabled:cursor-not-allowed disabled:opacity-40"
          >
            {product.stock > 0 ? "Basket" : "Sold Out"}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
