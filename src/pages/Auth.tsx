import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import chinguIcon from "../assets/chingu-icon.png";
import { supabase } from "../lib/supabase";

const Auth = () => {
  const handleGoogleLogin = async () => {
    const redirectTo = window.location.origin;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    });

    if (error) toast.error("Login failed. Please try again.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="bento-card p-8 md:p-12 text-center bg-[#fffaf0] shadow-bento-lg relative overflow-hidden">
          <img
            src={chinguIcon}
            alt="Chingu Asian Market"
            className="w-20 h-20 rounded-2xl object-cover mx-auto mb-8 border-2 border-red-950 shadow-bento"
          />

          <h1 className="text-3xl font-black mb-2 tracking-tighter uppercase italic">
            Market Account
          </h1>
          <p className="text-[10px] font-black text-slate-400 mb-8 uppercase tracking-widest italic">
            Sign in to save favorites, addresses, and order history.
          </p>

          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-4 py-4 bg-[#fffaf0] border-2 border-red-950 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-bento active:shadow-none active:translate-y-1 transition-all hover:bg-amber-50"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
            <span>Continue with Google</span>
          </button>

          <Link to="/shop" className="mt-4 block text-[10px] font-black uppercase tracking-widest market-accent">
            Browse without signing in
          </Link>
        </div>

        <p className="mt-8 text-center text-[10px] text-red-950/45 font-bold uppercase tracking-widest leading-relaxed">
          Connected to Supabase<br />
          Chingu Asian Market | 2026
        </p>
      </motion.div>
    </div>
  );
};

export default Auth;
