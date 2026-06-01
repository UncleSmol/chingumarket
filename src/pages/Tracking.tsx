import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Package, Truck, CheckCircle, Clock, Search, Loader2, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useStore } from "../context/StoreContext";
import { formatCurrency, cn } from "../lib/utils";

const Tracking = () => {
  const { orders } = useStore();
  const [searchParams] = useSearchParams();
  const [searchId, setSearchId] = useState("");
  const isSuccess = searchParams.get("success") === "true";

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="w-5 h-5 text-gray-400" />;
      case "processing": return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />;
      case "shipped": return <Truck className="w-5 h-5 text-orange-500" />;
      case "delivered": return <CheckCircle className="w-5 h-5 text-green-500" />;
      default: return <Package className="w-5 h-5 text-gray-400" />;
    }
  };

  const filteredOrders = orders.filter(o => !searchId || o.id.toLowerCase().includes(searchId.toLowerCase()));

  return (
    <div className="max-w-5xl mx-auto px-4 pb-24">
      {isSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bento-card bg-emerald-50 border-brand-emerald/30 p-12 mb-12 text-center shadow-bento-lg"
        >
          <div className="w-20 h-20 bg-brand-emerald rounded-full border-2 border-red-950 flex items-center justify-center mx-auto mb-6 shadow-bento">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-black text-red-950 mb-2 uppercase tracking-normal">Order Received</h2>
          <p className="text-red-950/65 font-bold max-w-md mx-auto italic">Checkout is paused while backend and payments are rebuilt.</p>
        </motion.div>
      )}

      <div className="flex flex-col lg:flex-row justify-between items-start mb-16 gap-8">
        <div>
          <h1 className="text-4xl md:text-6xl font-black tracking-normal uppercase">My Orders</h1>
          <p className="text-xs font-black text-red-950/45 uppercase tracking-[0.2em] mt-2 italic">Delivery history</p>
        </div>

        <div className="relative w-full lg:max-w-md">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-rose" />
          <input
            type="text"
            placeholder="Search by order ID..."
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="w-full pl-16 pr-8 py-5 bg-[#fffaf0] border-2 border-red-950 outline-none focus:ring-4 ring-brand-rose/10 rounded-2xl shadow-bento font-black uppercase text-xs tracking-widest transition-all"
          />
        </div>
      </div>

      {filteredOrders.length > 0 ? (
        <div className="space-y-8">
          {filteredOrders.map((order) => (
            <motion.div key={order.id} layout className="bento-card bg-[#fffaf0] group hover:shadow-bento-lg !p-10">
              <div className="flex flex-col md:flex-row justify-between gap-12">
                <div className="flex-grow">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="badge-bento bg-red-950 text-white text-[10px]">Order #{order.id.substring(0, 8).toUpperCase()}</span>
                    <span className="text-[10px] text-red-950/45 font-black uppercase tracking-widest">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>

                  <div className="flex flex-wrap gap-4 mb-8">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 bg-red-50 p-3 rounded-xl border-2 border-red-100 hover:border-red-950 transition-colors">
                        <div className="w-10 h-10 bg-white rounded-lg border border-red-100 flex items-center justify-center p-1">
                          <img src={item.image} alt="" className="w-full h-full object-contain" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-black uppercase tracking-tight">{item.name}</span>
                          <span className="text-[10px] font-bold text-red-950/45">Qty: {item.quantity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col md:items-end justify-between">
                  <div className={cn(
                    "flex items-center gap-3 px-6 py-3 rounded-xl border-2 border-red-950 shadow-bento mb-8",
                    order.status === "delivered" ? "bg-brand-emerald text-white" : "bg-[#fffaf0] text-red-950"
                  )}>
                    {getStatusIcon(order.status)}
                    <span className="text-xs font-black uppercase tracking-widest">{order.status}</span>
                  </div>
                  <p className="text-4xl font-black tracking-normal italic">{formatCurrency(order.totalAmount)}</p>
                </div>
              </div>

              <div className="mt-10 pt-10 border-t-2 border-red-50 flex items-center gap-12">
                <div className="flex-grow relative h-4 bg-red-100 rounded-full overflow-hidden border-2 border-red-950/5 shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: order.status === "pending" ? "15%" :
                        order.status === "processing" ? "40%" :
                          order.status === "shipped" ? "75%" : "100%"
                    }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className={cn("absolute top-0 left-0 h-full", order.status === "delivered" ? "bg-brand-emerald" : "bg-brand-rose")}
                  />
                </div>
                <button className="text-[10px] font-black uppercase tracking-widest text-red-950/45 hover:text-brand-rose transition-colors flex items-center gap-2">
                  <ArrowUpRight className="w-3 h-3" /> View
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bento-card py-24 text-center bg-red-50 border-dashed">
          <p className="text-xs font-black uppercase tracking-widest text-red-950/45 mb-8 font-bold leading-relaxed">No orders match that search.</p>
          <Link to="/shop" className="btn-bento-primary">Start Shopping</Link>
        </div>
      )}
    </div>
  );
};

export default Tracking;
