import React from "react";
import { ProductCard } from "../../components/shop/ProductCard";
import { useStore } from "../../context/StoreContext";

const AdminProducts = () => {
  const { products } = useStore();

  return (
    <div className="max-w-5xl mx-auto px-4 pb-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-8 mb-10 md:mb-16">
        <div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase">Products</h1>
          <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mt-2 italic">
            Chingu Asian Market database catalog
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default AdminProducts;
