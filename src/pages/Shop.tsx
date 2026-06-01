import React, { useState, useEffect } from "react";
import { Search, SlidersHorizontalIcon, ChevronDown } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { ProductCard } from "../components/shop/ProductCard";
import { motion, AnimatePresence } from "motion/react";
import { useLocation } from "react-router-dom";
import { cn } from "../lib/utils";
import { Product } from "../types";

// Shared animation config — identical on all screen sizes
const DROPDOWN_VARIANTS = {
  hidden: { opacity: 0, scaleY: 0, transformOrigin: "top" },
  visible: { opacity: 1, scaleY: 1, transformOrigin: "top" },
  exit: { opacity: 0, scaleY: 0, transformOrigin: "top" },
};

const DROPDOWN_TRANSITION = {
  duration: 0.2,
  ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
};

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
};

const CARD_TRANSITION = {
  duration: 0.2,
  ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
};

const Shop = () => {
  const { products: storeProducts, loading: storeLoading } = useStore();
  const [activeBrand, setActiveBrand] = useState<string>("All");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [searchQuery, setSearchQuery] = useState("");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isBrandOpen, setIsBrandOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const location = useLocation();

  const itemsPerPage = 8;

  useEffect(() => {
    setCurrentPage(1);
  }, [activeBrand, activeCategory, searchQuery, sortBy]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const brandParam = params.get("brand");
    const categoryParam = params.get("category");
    if (brandParam) setActiveBrand(brandParam);
    if (categoryParam) setActiveCategory(categoryParam);
  }, [location.search]);

  const products = (storeProducts || []) as Product[];

  // Extract unique brands and categories from products, with "All" as first option
  const uniqueBrands = Array.from(new Set(products.map(p => p.brand).filter(Boolean)));
  const brands = ["All", ...uniqueBrands];
  
  const uniqueCategories = Array.from(new Set(products.map(p => p.category).filter(Boolean)));
  const categories = ["All", ...uniqueCategories];

  const filteredProducts = products
     .filter(p => activeBrand === "All" || p.brand === activeBrand)
     .filter(p => activeCategory === "All" || (p.category && p.category.toLowerCase() === activeCategory.toLowerCase()))
     .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase()))
     .sort((a, b) => {
       if (sortBy === "price-low") return a.price - b.price;
       if (sortBy === "price-high") return b.price - a.price;
       if (sortBy === "rating") return b.rating - a.rating;
       return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
     });

   const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
   const paginatedProducts = filteredProducts.slice(
     (currentPage - 1) * itemsPerPage,
     currentPage * itemsPerPage
   );

  const FilterButton = ({
    label,
    isActive,
    onClick,
  }: {
    label: string;
    isActive: boolean;
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      className={cn(
        "block w-full text-left text-[12px] font-black tracking-tighter py-2 px-2 rounded-xl border-2 transition-all",
        isActive
          ? "bg-red-950 text-white border-red-950 shadow-bento"
          : "bg-[#fffaf0] text-red-950/45 border-red-100 hover:border-red-950 hover:text-red-950"
      )}
    >
      {label}
    </button>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 pb-24">
      {/* Header Card */}
      <div className="bento-card mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <h1 className="text-3xl md:text-5xl font-black mb-2">Market Pantry</h1>
          <p className="text-red-950/55 font-bold text-[10px] leading-relaxed uppercase tracking-widest">
            Showing {filteredProducts.length} shelf-ready items
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          {/* Search */}
          <div className="relative flex-grow md:w-64 lg:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search noodles, sauces, rice..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-[#fffaf0] border-2 border-red-950 rounded-2xl outline-none focus:ring-2 ring-brand-rose/20 transition-all font-bold text-sm"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-6 py-4 bg-[#fffaf0] border-2 border-red-950 rounded-2xl outline-none focus:ring-4 ring-brand-rose/10 transition-all text-[10px] font-black cursor-pointer shadow-bento active:shadow-none hover:-translate-y-0.5 appearance-none pr-12"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
              <div className="w-4 h-4 border-2 border-red-950 rounded-lg flex items-center justify-center rotate-45 border-t-0 border-l-0 -translate-y-1 translate-x-1" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full md:w-44 lg:w-64 flex-shrink-0">
          <div className="bento-card p-3 md:p-4 lg:sticky lg:top-32 space-y-4">

            {/* Category Filter */}
            <div>
              <button
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className="w-full text-[14px] font-black uppercase tracking-widest mb-2 flex items-center justify-between gap-2 px-2"
              >
                <div className="flex items-center gap-1">
                  <SlidersHorizontalIcon className="w-4 h-4 text-brand-rose" />
                  Aisle
                </div>
                <motion.div
                  animate={{ rotate: isCategoryOpen ? 180 : 0 }}
                  transition={DROPDOWN_TRANSITION}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isCategoryOpen && (
                  <motion.div
                    key="category-list"
                    variants={DROPDOWN_VARIANTS}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={DROPDOWN_TRANSITION}
                    className="space-y-1 py-2 px-2 overflow-hidden"
                  >
                    {categories.map((cat) => (
                      <FilterButton
                        key={cat}
                        label={cat}
                        isActive={activeCategory === cat}
                        onClick={() => setActiveCategory(cat)}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Brand Filter */}
            <div>
              <button
                onClick={() => setIsBrandOpen(!isBrandOpen)}
                className="w-full text-[14px] font-black uppercase tracking-widest mb-2 flex items-center justify-between gap-2 px-2"
              >
                <div className="flex items-center gap-1">
                  <SlidersHorizontalIcon className="w-4 h-4 text-brand-indigo" />
                  Makers
                </div>
                <motion.div
                  animate={{ rotate: isBrandOpen ? 180 : 0 }}
                  transition={DROPDOWN_TRANSITION}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isBrandOpen && (
                  <motion.div
                    key="brand-list"
                    variants={DROPDOWN_VARIANTS}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={DROPDOWN_TRANSITION}
                    className="space-y-1 py-2 px-2 overflow-hidden"
                  >
                    {brands.map((brand) => (
                      <FilterButton
                        key={brand}
                        label={brand}
                        isActive={activeBrand === brand}
                        onClick={() => setActiveBrand(brand)}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

        {/* Main Content */}
        <div className="grow">
          <div className="lg:hidden h-8"></div>

          {storeLoading ? (
            <div className="flex flex-col items-center justify-center py-24">
              <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mb-4"></div>
              <p className="text-red-950/65 font-bold text-sm uppercase tracking-widest">Opening the pantry...</p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <>
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-6 mb-8 sticky top-8 z-20 bg-transparent">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="btn-bento-secondary !py-3 !px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>

                  <div className="hidden md:flex gap-2">
                    {totalPages <= 5 ? (
                      Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={cn(
                            "w-12 h-12 rounded-2xl font-black text-sm transition-all border-2 flex items-center justify-center",
                            currentPage === page
                              ? "bg-red-950 text-white border-red-950 shadow-bento"
                              : "bg-[#fffaf0] text-red-950 border-red-100 hover:border-red-950 hover:shadow-bento"
                          )}
                        >
                          {page}
                        </button>
                      ))
                    ) : (
                      <>
                        <button
                          onClick={() => setCurrentPage(1)}
                          className={cn(
                            "w-12 h-12 rounded-2xl font-black text-sm transition-all border-2 flex items-center justify-center",
                            currentPage === 1
                              ? "bg-red-950 text-white border-red-950 shadow-bento"
                              : "bg-[#fffaf0] text-red-950 border-red-100 hover:border-red-950 hover:shadow-bento"
                          )}
                        >
                          1
                        </button>

                        {currentPage > 3 && <span className="px-2 py-4 font-black text-sm">…</span>}

                        {Array.from(
                          { length: Math.min(3, totalPages - 2) },
                          (_, i) => Math.min(Math.max(2, currentPage - 1), totalPages - 1) + i
                        ).map((pageNum) => (
                          <button
                            key={pageNum}
                            onClick={() => setCurrentPage(pageNum)}
                            className={cn(
                              "w-12 h-12 rounded-2xl font-black text-sm transition-all border-2 flex items-center justify-center",
                              currentPage === pageNum
                                ? "bg-red-950 text-white border-red-950 shadow-bento"
                                : "bg-[#fffaf0] text-red-950 border-red-100 hover:border-red-950 hover:shadow-bento"
                            )}
                          >
                            {pageNum}
                          </button>
                        ))}

                        {currentPage < totalPages - 2 && <span className="px-2 py-4 font-black text-sm">…</span>}

                        <button
                          onClick={() => setCurrentPage(totalPages)}
                          className={cn(
                            "w-12 h-12 rounded-2xl font-black text-sm transition-all border-2 flex items-center justify-center",
                            currentPage === totalPages
                              ? "bg-red-950 text-white border-red-950 shadow-bento"
                              : "bg-[#fffaf0] text-red-950 border-red-100 hover:border-red-950 hover:shadow-bento"
                          )}
                        >
                          {totalPages}
                        </button>
                      </>
                    )}
                  </div>

                  <div className="md:hidden font-black text-sm text-slate-900">
                    {currentPage} / {totalPages}
                  </div>

                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="btn-bento-secondary !py-3 !px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              )}

              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8"
              >
                <AnimatePresence mode="popLayout">
                  {paginatedProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      variants={CARD_VARIANTS}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={CARD_TRANSITION}
                      layout
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          ) : (
            <div className="bento-card py-24 text-center bg-red-50 border-dashed">
              <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-brand-rose" />
              </div>
              <h3 className="text-3xl font-black mb-2">No Market Items Found</h3>
              <p className="text-red-950/60 font-bold mb-8">Try another aisle, maker, or ingredient.</p>
              <button
                onClick={() => { setActiveBrand("All"); setActiveCategory("All"); setSearchQuery(""); }}
                className="btn-bento-secondary"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
