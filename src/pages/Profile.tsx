import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, MapPin, Package, Plus, Star, User, X } from "lucide-react";
import toast from "react-hot-toast";
import { useStore } from "../context/StoreContext";
import { Address } from "../types";
import { cn, formatCurrency } from "../lib/utils";

const inputClass =
  "w-full px-6 py-4 bg-white border-2 border-slate-900 rounded-2xl outline-none focus:ring-2 ring-brand-indigo/20 transition-all font-bold text-sm";

const Profile = () => {
  const { user, profile, orders, addresses, addAddress, updateAddress, deleteAddress, setDefaultAddress, signOut } = useStore();
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [addressForm, setAddressForm] = useState<Partial<Address>>({
    label: "", full_name: "", phone: "", street: "", city: "",
    state: "", postal_code: "", country: "South Africa", is_default: false,
  });

  const displayName = profile?.full_name || user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Customer";
  const avatarUrl = profile?.avatar_url || user?.user_metadata?.avatar_url || user?.user_metadata?.picture;

  const openAddressForm = (address?: Address) => {
    if (address) {
      setEditingAddress(address);
      setAddressForm(address);
    } else {
      setEditingAddress(null);
      setAddressForm({ label: "", full_name: "", phone: "", street: "", city: "", state: "", postal_code: "", country: "South Africa", is_default: false });
    }
    setShowAddressForm(true);
  };

  const saveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressForm.label || !addressForm.street || !addressForm.city || !addressForm.postal_code) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (editingAddress?.id) await updateAddress(editingAddress.id, addressForm);
    else await addAddress(addressForm as Omit<Address, "id" | "user_id" | "created_at" | "updated_at">);

    setShowAddressForm(false);
    setEditingAddress(null);
  };

  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4 text-center">
        <User className="h-14 w-14 market-muted" />
        <div>
          <h1 className="text-4xl font-black tracking-tighter uppercase italic">Sign In Required</h1>
          <p className="mt-2 text-xs font-black uppercase tracking-widest market-muted">Sign in to manage your profile, addresses, and orders.</p>
        </div>
        <Link to="/auth" className="btn-bento-primary">Sign In</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 pb-24">
      <div className="mb-10 md:mb-16">
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic">My Account</h1>
        <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-[0.2em] mt-2 italic">Manage your market account</p>
      </div>

      <div className="bento-card !p-6 md:!p-8 mb-8 md:mb-12 shadow-bento-lg bg-white group border-slate-900 border-4">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] md:rounded-[2.5rem] border-4 border-slate-900 shadow-bento relative overflow-hidden flex-shrink-0 flex items-center justify-center bg-slate-100">
            {avatarUrl ? <img src={avatarUrl} alt="" className="w-full h-full object-cover" /> : <User className="w-12 h-12 text-slate-300" />}
          </div>

          <div className="flex-grow text-center md:text-left min-w-0 w-full">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tighter uppercase italic break-all">{displayName}</h2>
            <p className="text-slate-400 font-black uppercase text-[10px] md:text-xs tracking-widest mb-6 md:mb-8 opacity-70 break-all">{user?.email}</p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
              <Link to="/tracking" className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl border-2 border-slate-900 shadow-bento hover:shadow-none hover:translate-y-1 transition-all">
                <Package className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">Orders</span>
              </Link>
              <Link to="/wishlist" className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-slate-900 text-slate-900 rounded-2xl shadow-bento hover:shadow-none hover:translate-y-1 transition-all">
                <Heart className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">Saved Basket</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8">
        <section>
          <h3 className="text-3xl font-black tracking-tighter uppercase italic mb-8">Order History</h3>
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="bento-card p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <div className="font-black text-sm uppercase tracking-widest">Order #{order.id.slice(-8)}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border-2",
                    order.status === "delivered" ? "bg-emerald-100 text-emerald-700 border-emerald-300" :
                      order.status === "shipped" ? "bg-blue-100 text-blue-700 border-blue-300" :
                        "bg-amber-100 text-amber-700 border-amber-300"
                  )}>
                    {order.status}
                  </div>
                  <div className="font-black text-xl">{formatCurrency(order.totalAmount)}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-3xl font-black tracking-tighter uppercase italic">Saved Addresses</h3>
            <button onClick={() => openAddressForm()} className="flex items-center gap-2 px-4 py-3 bg-slate-900 text-white rounded-2xl border-2 border-slate-900 shadow-bento text-[10px] font-black uppercase tracking-widest">
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {addresses.map(addr => (
              <div key={addr.id} className="bento-card p-6 relative">
                {addr.is_default && (
                  <div className="absolute top-4 right-4 bg-emerald-100 text-emerald-700 border-2 border-emerald-300 text-[10px] px-3 py-1 rounded-full font-black tracking-widest uppercase">
                    Default
                  </div>
                )}
                <div className="font-black text-sm uppercase tracking-widest mb-1">{addr.label}</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest space-y-0.5 mb-6">
                  {addr.full_name && <div>{addr.full_name}</div>}
                  {addr.phone && <div>{addr.phone}</div>}
                  <div>{addr.street}</div>
                  <div>{addr.city}, {addr.state} {addr.postal_code}</div>
                  <div>{addr.country}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => openAddressForm(addr)} className="text-[10px] font-black uppercase tracking-widest px-4 py-2 border-2 border-slate-900 rounded-xl hover:bg-slate-50 transition-all">Edit</button>
                  <button onClick={() => deleteAddress(addr.id!)} className="text-[10px] font-black uppercase tracking-widest px-4 py-2 border-2 border-rose-500 text-rose-500 rounded-xl hover:bg-rose-50 transition-all">Delete</button>
                  {!addr.is_default && (
                    <button onClick={() => setDefaultAddress(addr.id!)} className="text-[10px] font-black uppercase tracking-widest px-4 py-2 bg-emerald-100 text-emerald-700 border-2 border-emerald-300 rounded-xl hover:bg-emerald-200 transition-all flex items-center gap-1">
                      <Star className="w-3 h-3" /> Default
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <button onClick={signOut} className="mt-12 w-full py-6 bento-card bg-white! border-4 border-slate-900 text-rose-600 hover:bg-rose-50 transition-all flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-widest shadow-bento active:shadow-none active:translate-y-1">
        Sign Out
      </button>

      {showAddressForm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-orange-50 border-2 border-slate-900 rounded-3xl shadow-bento-lg p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-black text-xl uppercase tracking-tighter italic">
                {editingAddress ? "Edit Address" : "Add New Address"}
              </h4>
              <button onClick={() => setShowAddressForm(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={saveAddress} className="space-y-4">
              {[
                { placeholder: "Label (Home, Work)", key: "label", required: true },
                { placeholder: "Full Name", key: "full_name" },
                { placeholder: "Phone", key: "phone", type: "tel" },
                { placeholder: "Street Address", key: "street", required: true },
              ].map(({ placeholder, key, required, type }) => (
                <input
                  key={key}
                  type={type || "text"}
                  placeholder={placeholder}
                  value={(addressForm as any)[key] || ""}
                  onChange={(e) => setAddressForm({ ...addressForm, [key]: e.target.value })}
                  className={inputClass}
                  required={required}
                />
              ))}
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="City" value={addressForm.city || ""} onChange={e => setAddressForm({ ...addressForm, city: e.target.value })} className={inputClass} required />
                <input type="text" placeholder="State/Province" value={addressForm.state || ""} onChange={e => setAddressForm({ ...addressForm, state: e.target.value })} className={inputClass} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Postal Code" value={addressForm.postal_code || ""} onChange={e => setAddressForm({ ...addressForm, postal_code: e.target.value })} className={inputClass} required />
                <input type="text" placeholder="Country" value={addressForm.country || ""} onChange={e => setAddressForm({ ...addressForm, country: e.target.value })} className={inputClass} />
              </div>
              <label className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest cursor-pointer">
                <input type="checkbox" checked={addressForm.is_default || false} onChange={(e) => setAddressForm({ ...addressForm, is_default: e.target.checked })} className="w-4 h-4 accent-slate-900" />
                Set as default address
              </label>
              <button type="submit" className="w-full py-4 bg-slate-900 text-white rounded-2xl border-2 border-slate-900 shadow-bento font-black text-[10px] uppercase tracking-widest">
                Save Address
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
