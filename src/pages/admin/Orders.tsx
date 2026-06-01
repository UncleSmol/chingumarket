import React from "react";
import { useStore } from "../../context/StoreContext";
import { formatCurrency, cn } from "../../lib/utils";

const AdminOrders = () => {
  const { orders } = useStore();

  return (
    <div className="max-w-5xl mx-auto px-4 pb-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
        <div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">Orders</h1>
          <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mt-2 italic">
            Sample fulfillment data only
          </p>
        </div>
      </div>

      <div className="bento-card !p-0 overflow-hidden shadow-bento mt-12">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-900 text-white">
              <th className="p-6 text-[10px] uppercase font-black tracking-widest">Order</th>
              <th className="p-6 text-[10px] uppercase font-black tracking-widest">Customer</th>
              <th className="p-6 text-[10px] uppercase font-black tracking-widest text-center">Status</th>
              <th className="p-6 text-[10px] uppercase font-black tracking-widest text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y-4 divide-slate-50">
            {orders.map(order => (
              <tr key={order.id} className="hover:bg-slate-50 transition-colors group">
                <td className="p-6">
                  <p className="font-black uppercase tracking-tight text-sm mb-1">#{order.id.substring(0, 8)}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{new Date(order.createdAt).toLocaleDateString()}</p>
                </td>
                <td className="p-6">
                  <p className="text-xs font-black uppercase tracking-tight mb-1">{order.shippingAddress.full_name || "Demo Customer"}</p>
                  <p className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter">ID: {order.userId.substring(0, 8)}</p>
                </td>
                <td className="p-6 text-center">
                  <span className={cn(
                    "text-[10px] font-black uppercase py-3 px-6 rounded-xl border-2 border-slate-900 shadow-bento",
                    order.status === "delivered" ? "bg-emerald-400 text-white" :
                      order.status === "shipped" ? "bg-orange-400 text-white" :
                        order.status === "cancelled" ? "bg-rose-400 text-white" :
                          "bg-white text-slate-900"
                  )}>
                    {order.status}
                  </span>
                </td>
                <td className="p-6 text-right font-black italic text-sm">
                  {formatCurrency(order.totalAmount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
