import React, { useState } from "react";
import { Product } from "../types";
import { useStore } from "../context/StoreContext";
import { ProductCard } from "../components/shop/ProductCard";
import { Search, X } from "lucide-react";

const SearchPage = () => {
  const [queryStr, setQueryStr] = useState("");
  const { products: storeProducts } = useStore();

  const products = (storeProducts || []) as Product[];

  const results = products.filter(p => 
    p.name.toLowerCase().includes(queryStr.toLowerCase()) || 
    p.brand.toLowerCase().includes(queryStr.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto px-4 pb-24">
      <div className="max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-display mb-8 text-center">Find an Ingredient</h1>
        <div className="relative">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-brand-rose" />
          <input
            type="text"
            autoFocus
            placeholder="Search noodles, sauces, rice, tea..."
            value={queryStr}
            onChange={(e) => setQueryStr(e.target.value)}
            className="w-full pl-16 pr-12 py-6 bg-[#fffaf0] border-2 border-red-950 rounded-3xl shadow-bento text-2xl font-display outline-none focus:border-brand-rose transition-colors"
          />
          {queryStr && (
            <button 
              onClick={() => setQueryStr("")}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-2 hover:bg-red-50 rounded-full"
            >
              <X className="w-5 h-5 text-red-950/45" />
            </button>
          )}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-end mb-12 border-b border-red-100 pb-6">
          <h2 className="text-xl font-display">Results ({results.length})</h2>
          <p className="text-[10px] font-bold uppercase tracking-widest text-red-950/45">Searching the market shelves</p>
        </div>

        {queryStr ? (
          results.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {results.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="text-red-950/45 italic font-serif text-xl">No market items found matching "{queryStr}"</p>
            </div>
          )
        ) : (
          <div className="text-center py-24 opacity-30">
            <Search className="w-24 h-24 mx-auto mb-4" />
            <p className="font-display text-4xl">Search the pantry</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
