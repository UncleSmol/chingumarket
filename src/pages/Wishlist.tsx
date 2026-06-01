import React from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { ProductCard } from "../components/shop/ProductCard";
import { useStore } from "../context/StoreContext";

const Wishlist = () => {
  const { wishlist, products } = useStore();
  const savedProducts = products.filter(product => wishlist.includes(product.id));

  return (
    <div className="max-w-5xl mx-auto px-4 pb-24">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h1 className="text-4xl md:text-6xl font-black tracking-normal uppercase">Saved Basket</h1>
          <p className="text-xs font-black text-red-950/45 uppercase tracking-widest mt-2 italic">
            {savedProducts.length} saved market items
          </p>
        </div>
      </div>

      {savedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {savedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bento-card py-24 text-center bg-red-50 border-dashed">
          <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-red-950 shadow-bento">
            <Heart className="w-10 h-10 text-brand-rose" />
          </div>
          <h3 className="text-3xl font-black mb-2 tracking-normal uppercase">Your Saved Basket is Empty</h3>
          <p className="text-red-950/60 font-bold mb-8 italic">Browse the pantry and save market items you love.</p>
          <Link to="/shop" className="btn-bento-primary">Browse Pantry</Link>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
