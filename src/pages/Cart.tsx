import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, CreditCard, X } from "lucide-react";
import { formatCurrency } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";
import toast from "react-hot-toast";
import {
  BUYING_CAPACITY_CAP_ZAR,
  BUYING_CAPACITY_RATE_ZAR,
  BUYING_CAPACITY_STEP_ZAR,
  CHINGU_DISPATCH_ADDRESS,
  CourierFeeResult,
  DISTANCE_WEIGHT_RATE_ZAR,
  LOCAL_COURIER_RADIUS_KM,
  calculateBuyingCapacityFee,
  calculateCourierFeeFromUserLocation,
} from "../lib/courierUtils";

const Cart = () => {
  const { cart, removeFromCart, addToCart, user } = useStore();
  const navigate = useNavigate();

  const [shippingFee, setShippingFee] = useState(0);
  const [shippingCalculating, setShippingCalculating] = useState(false);
  const [shippingError, setShippingError] = useState<string | null>(null);
  const [courierBreakdown, setCourierBreakdown] = useState<CourierFeeResult | null>(null);
  const [showPaygateModal, setShowPaygateModal] = useState(false);
  const itemSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Temporary frontend estimate. Backend address geocoding will replace browser geolocation later.
  useEffect(() => {
    const calculateShipping = async () => {
      if (cart.length === 0) {
        setShippingFee(0);
        setCourierBreakdown(null);
        return;
      }

      setShippingCalculating(true);
      setShippingError(null);

      try {
        const totalWeightKg = cart.reduce((acc, item) => {
          const itemWeight = 0.5; // default 0.5kg per item
          return acc + (itemWeight * item.quantity);
        }, 0);

        const result = await calculateCourierFeeFromUserLocation(itemSubtotal, totalWeightKg);
        setCourierBreakdown(result);
        setShippingFee(result.available ? result.totalFee : 0);
        if (!result.available) {
          setShippingError(`Courier is only available within ${LOCAL_COURIER_RADIUS_KM}km of Witbank/eMalahleni.`);
        }
      } catch (error) {
        console.warn('Failed to calculate courier fee:', error);
        const buyingCapacityFee = calculateBuyingCapacityFee(itemSubtotal);
        setCourierBreakdown(null);
        setShippingError('Enable location or enter an address at checkout to confirm local courier distance.');
        setShippingFee(buyingCapacityFee);
      } finally {
        setShippingCalculating(false);
      }
    };

    if (cart.length > 0) {
      calculateShipping();
    } else {
      setShippingFee(0);
    }
  }, [cart, itemSubtotal]);

  const total = itemSubtotal + shippingFee;

  // HALT: No checkout logic – only show modal
  const handleCheckoutAttempt = () => {
    if (!user) {
      toast.error("Please login to checkout");
      navigate("/auth");
      return;
    }
    // Show paygate temporary hold message
    setShowPaygateModal(true);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-8 pt-40 px-4">
        <div className="w-24 h-24 bg-amber-50 rounded-[2rem] border-2 border-red-950 flex items-center justify-center shadow-bento">
          <ShoppingBag className="w-10 h-10 text-brand-rose" />
        </div>
        <div className="text-center">
          <h2 className="text-4xl font-black uppercase tracking-normal italic">Your Basket is Empty</h2>
          <p className="text-red-950/45 font-bold uppercase tracking-widest text-xs mt-2 italic">Add pantry goods, sauces, snacks, or tea to begin.</p>
        </div>
        <Link to="/shop" className="btn-bento-primary shadow-bento">Browse Pantry</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-4">
        <div>
          <h1 className="text-4xl md:text-6xl font-black tracking-normal">My Basket</h1>
          <p className="text-red-950/55 font-bold uppercase text-[10px] tracking-widest mt-1 md:mt-2 italic">{cart.length} market items in your basket</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row lg:flex-row gap-8 md:gap-10">
        {/* Items List */}
        <div className="flex-grow space-y-4 md:space-y-6">
          <AnimatePresence>
            {cart.map((item) => (
              <motion.div
                key={item.productId}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bento-card !p-6 md:!p-8 flex flex-col sm:flex-row items-center gap-6 md:gap-8 group"
              >
                <div className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 bg-white rounded-xl md:rounded-2xl border-2 border-red-100 flex items-center justify-center p-3 md:p-4">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="text-lg md:text-xl font-black uppercase tracking-tight mb-1 md:mb-2 italic">{item.name}</h3>
                  <p className="text-2xl md:text-3xl font-black tracking-normal text-brand-rose">
                    {formatCurrency(item.price)}
                  </p>
                  
                  <div className="flex items-center justify-center sm:justify-start gap-4 md:gap-6 mt-4 md:mt-6">
                    <div className="flex items-center bg-[#fffaf0] border-2 border-red-950 rounded-xl overflow-hidden shadow-bento">
                      <button 
                        onClick={() => removeFromCart(item.productId)}
                        className="p-2 md:p-3 hover:bg-slate-50 transition-colors"
                      >
                        <Minus className="w-3 md:w-4 md:h-4 h-3" />
                      </button>
                      <span className="px-4 md:px-6 text-xs md:text-sm font-black border-x-2 border-red-950">{item.quantity}</span>
                      <button 
                        onClick={() => addToCart({ ...item, quantity: 1 })}
                        className="p-2 md:p-3 hover:bg-slate-50 transition-colors"
                      >
                        <Plus className="w-3 md:w-4 md:h-4 h-3" />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.productId)}
                      className="text-[10px] font-black uppercase tracking-widest text-brand-rose hover:underline decoration-2 underline-offset-4"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="w-full sm:w-auto text-center sm:text-right">
                  <div className="bg-red-50 border-2 border-red-950 rounded-xl px-4 py-2 font-black text-[10px] md:text-xs shadow-bento-sm">
                    Subtotal: {formatCurrency(item.price * item.quantity)}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary Side */}
        <div className="w-full md:w-80 lg:w-96">
          <div className="bento-card !p-8 md:!p-10 md:sticky md:top-40 lg:sticky lg:top-40 bg-red-950 text-white border-red-950 shadow-bento-lg">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-normal mb-8 md:mb-10 italic">Order Summary</h2>
            <div className="space-y-4 md:space-y-6 mb-8 md:mb-10">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest opacity-60">
                <span>Subtotal</span>
                <span>{formatCurrency(itemSubtotal)}</span>
              </div>
              {shippingCalculating ? (
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest opacity-60">
                  <span>Calculating Delivery...</span>
                  <span className="animate-spin w-4 h-4 inline-block border-2 border-white/30 rounded-full"></span>
                </div>
              ) : (
                <>
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest opacity-60">
                    <span>Buying Capacity</span>
                    <span>{formatCurrency(courierBreakdown?.buyingCapacityFee ?? shippingFee)}</span>
                  </div>
                  {courierBreakdown?.available && (
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest opacity-60">
                      <span>Distance / Kg</span>
                      <span>{formatCurrency(courierBreakdown.distanceWeightFee)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest opacity-60">
                    <span>Courier Fee</span>
                    <span className={shippingError ? "text-brand-rose" : ""}>{formatCurrency(shippingFee)}</span>
                  </div>
                  {courierBreakdown?.available && (
                    <p className="text-[10px] font-bold leading-5 text-white/45">
                      {courierBreakdown.distanceKm}km from {CHINGU_DISPATCH_ADDRESS}
                    </p>
                  )}
                  {shippingError && (
                    <p className="text-[10px] font-bold leading-5 text-brand-rose">
                      {shippingError}
                    </p>
                  )}
                  <p className="text-[10px] font-bold leading-5 text-white/45">
                    Witbank/eMalahleni courier only. R{BUYING_CAPACITY_RATE_ZAR.toFixed(2)} per R{BUYING_CAPACITY_STEP_ZAR.toFixed(2)} spent, capped at R{BUYING_CAPACITY_CAP_ZAR.toFixed(2)}, plus R{DISTANCE_WEIGHT_RATE_ZAR.toFixed(2)} per kg per km.
                  </p>
                </>
              )}
              <div className="pt-6 border-t border-white/20 flex flex-col gap-1 text-center md:text-left">
                <span className="text-[10px] font-black uppercase opacity-40">Total</span>
                <div className="flex justify-between font-black text-3xl md:text-4xl tracking-normal text-amber-200">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleCheckoutAttempt}
              className="w-full py-5 md:py-6 bg-[#fffaf0] text-red-950 rounded-[1.2rem] md:rounded-[1.5rem] font-black text-xs md:text-sm uppercase tracking-widest hover:bg-brand-rose hover:text-white transition-all flex items-center justify-center gap-3 active:translate-y-1 active:shadow-none shadow-bento"
            >
              <span>Checkout</span>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>

            {/* Temporary paygate notice */}
            <div className="mt-4 text-center text-[10px] font-bold text-white/50 italic">
              Secure payment gateway coming soon
            </div>
          </div>
        </div>
      </div>

      {/* Paygate Temporary Halt Modal */}
      <AnimatePresence>
        {showPaygateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowPaygateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 text-center shadow-2xl"
            >
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-black mb-2">Payment Gateway Under Construction</h3>
              <p className="text-slate-600 text-sm mb-6">
                We are currently setting up a secure payment system. Checkout will be available once the payment gateway is integrated.
              </p>
              <p className="text-xs text-slate-500 mb-6">
                No charges will be processed until then. Please check back soon!
              </p>
              <button
                onClick={() => setShowPaygateModal(false)}
                className="w-full py-3 bg-slate-900 text-white rounded-xl font-black text-sm uppercase tracking-wider hover:bg-slate-800 transition-all"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Cart;
