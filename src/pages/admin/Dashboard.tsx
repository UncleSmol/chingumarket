import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Package, ShoppingBag, Star, TrendingUp } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { formatCurrency } from "../../lib/utils";

const AdminDashboard = () => {
  const { products, orders, reviews } = useStore();
  const revenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 pb-24">
      <div className="mb-10 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter mb-2">
          Market Dashboard
        </h1>
        <p className="text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-[0.2em] mt-2 italic">
          Live catalog and order data from Supabase
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-12">
        {[
          { label: "Revenue", value: formatCurrency(revenue), icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-50" },
          { label: "Orders", value: orders.length, icon: ShoppingBag, color: "text-blue-500", bg: "bg-blue-50" },
          { label: "Market Items", value: products.length, icon: Package, color: "text-orange-500", bg: "bg-orange-50" },
          { label: "Reviews", value: reviews.length, icon: Star, color: "text-purple-500", bg: "bg-purple-50" },
        ].map((item) => (
          <div key={item.label} className="bento-card group hover:shadow-bento-lg !p-6 sm:!p-8">
            <div className={`mb-4 inline-flex p-3 sm:p-4 rounded-2xl ${item.bg} ${item.color} border-2 border-slate-900 shadow-bento`}>
              <item.icon className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-1">
              {item.label}
            </p>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tighter italic break-words">
              {item.value}
            </h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link to="/admin/products" className="flex items-center justify-between p-6 sm:p-8 bento-card group hover:shadow-bento-lg transition-all">
          <div>
            <p className="text-sm font-black uppercase tracking-tight mb-1">Products</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Browse database catalog</p>
          </div>
          <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-brand-indigo" />
        </Link>
        <Link to="/admin/orders" className="flex items-center justify-between p-6 sm:p-8 bento-card group hover:shadow-bento-lg transition-all">
          <div>
            <p className="text-sm font-black uppercase tracking-tight mb-1">Orders</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">View fulfillment data</p>
          </div>
          <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-brand-rose" />
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
