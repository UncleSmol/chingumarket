import React from "react";
import { Link } from "react-router-dom";
import chinguFullLogo from "../../assets/chingu-full-logo.png";

const Footer = () => {
  return (
    <footer className="mt-16 pt-8 pb-8 border-t-2 border-red-100 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
        <img
          src={chinguFullLogo}
          alt="Chingu Asian Market"
          className="h-20 w-20 rounded-xl object-cover"
        />
        <span className="text-[10px] font-black text-red-950/50">(c) 2026 Chingu Asian Market RSA Ltd</span>
        <Link to="/privacy-policy" className="text-[10px] font-black text-red-950/50 hover:text-brand-rose cursor-pointer">
          Privacy Policy
        </Link>
        <Link to="/terms-of-service" className="text-[10px] font-black text-red-950/50 hover:text-brand-rose cursor-pointer">
          Terms of Service
        </Link>
      </div>
      {/* <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl border-2 border-slate-900 shadow-bento">
        <span className="text-[10px] font-black text-slate-400">Powered by</span>
        <img src={signatureLogo} alt="DevDoc" className="h-6" />
      </div> */}
    </footer>
  );
};

export default Footer;
