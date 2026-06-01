import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Heart, User, Search, Menu, X, Sun, Moon, Palette } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { useTheme } from "../../context/ThemeContext";
import { motion, AnimatePresence } from "motion/react";
import chinguIcon from "../../assets/chingu-icon.png";
import chinguTextLogo from "../../assets/chingu-text.png";

export const Navbar = () => {
  const { cart, wishlist, user, profile } = useStore();
  const { theme, cycleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const avatarUrl = profile?.avatar_url || user?.user_metadata?.avatar_url || user?.user_metadata?.picture;

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav className="market-nav fixed top-0 left-0 right-0 z-50 border-b backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-2 md:px-6 md:py-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group" aria-label="Chingu Asian Market home">
          <img
            src={chinguIcon}
            alt="Chingu Asian Market"
            className="h-11 w-11 rounded-lg object-cover ring-1 ring-[color:var(--market-line)]"
          />
          <img
            src={chinguTextLogo}
            alt="Chingu Asian Market"
            className="hidden md:block h-10 w-auto max-w-44 rounded-md object-contain transition-transform group-hover:scale-105"
          />
        </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            <Link to="/" className="text-[11px] font-black market-muted market-hover transition-colors uppercase tracking-widest">Market</Link>
            <Link to="/shop" className="text-[11px] font-black market-muted market-hover transition-colors uppercase tracking-widest">Pantry</Link>
            <Link to="/tracking" className="text-[11px] font-black market-muted market-hover transition-colors uppercase tracking-widest">Orders</Link>
            {profile?.is_admin && (
              <Link to="/admin" className="text-[11px] font-black text-brand-amber hover:text-brand-rose uppercase tracking-widest transition-all">Admin</Link>
            )}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-1 md:space-x-2">
            <button
              onClick={cycleTheme}
              className="hidden p-2 market-hover transition-colors md:block md:p-3"
              aria-label={`Theme: ${theme}`}
              title={`Theme: ${theme}`}
            >
              {theme === "light" ? <Sun className="w-5 h-5" /> : theme === "dark" ? <Moon className="w-5 h-5" /> : <Palette className="w-5 h-5" />}
            </button>
            <button onClick={() => navigate("/search")} className="p-2 md:p-3 market-hover transition-colors" aria-label="Search">
              <Search className="w-4 h-4 md:w-5 md:h-5" />
            </button>
            <Link to="/wishlist" className="p-2 md:p-3 market-hover transition-colors relative" aria-label="Saved items">
              <Heart className="w-4 h-4 md:w-5 md:h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 md:top-2 right-1 md:right-2 bg-brand-rose text-white text-[8px] md:text-[10px] w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full font-black">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="p-2 md:p-3 market-hover transition-colors relative" aria-label="Basket">
              <ShoppingCart className="w-4 h-4 md:w-5 md:h-5" />
              {cart.length > 0 && (
                <span className="absolute top-1 md:top-2 right-1 md:right-2 bg-brand-indigo text-white text-[8px] md:text-[10px] w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full font-black">
                  {cart.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </Link>
            <Link to={user ? "/profile" : "/auth"} className="hidden md:flex items-center gap-3 pl-4 border-l market-border">
              <div className="market-panel w-9 h-9 rounded-full border overflow-hidden flex items-center justify-center">
                {avatarUrl ? (
                  <img src={avatarUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-5 h-5" />
                )}
              </div>
            </Link>
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Menu">
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 market-bg md:hidden flex flex-col pt-24 px-6 pb-8 overflow-y-auto"
          >
            <div className="flex flex-col space-y-2 mt-4">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-3xl font-black market-hover py-4 border-b market-border uppercase tracking-normal">Market</Link>
              <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="text-3xl font-black market-hover py-4 border-b market-border uppercase tracking-normal">Pantry</Link>
              <Link to="/tracking" onClick={() => setIsMenuOpen(false)} className="text-3xl font-black market-hover py-4 border-b market-border uppercase tracking-normal">Orders</Link>
              {profile?.is_admin && (
                <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="text-3xl font-black text-brand-amber py-4 border-b-2 border-slate-200/50 uppercase tracking-tighter">Admin</Link>
              )}
            </div>
            
            <div className="mt-auto pt-8 space-y-4">
              <button
                type="button"
                onClick={cycleTheme}
                className="market-panel flex w-full items-center justify-between border rounded-md p-4 text-left"
              >
                <span className="text-sm font-black uppercase tracking-widest">Theme</span>
                <span className="flex items-center gap-2 text-sm font-black uppercase tracking-widest">
                  {theme === "light" ? <Sun className="w-4 h-4" /> : theme === "dark" ? <Moon className="w-4 h-4" /> : <Palette className="w-4 h-4" />}
                  {theme}
                </span>
              </button>
              <Link to={user ? "/profile" : "/auth"} onClick={() => setIsMenuOpen(false)} className="market-panel flex items-center gap-4 py-4 market-hover w-full border rounded-md p-4">
                <div className="w-12 h-12 market-panel rounded-full border overflow-hidden flex items-center justify-center shrink-0">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-6 h-6" />
                  )}
                </div>
                <span className="text-xl font-black uppercase tracking-tighter">{user ? "Profile" : "Sign In"}</span>
              </Link>

              {/* <div className="flex justify-center">
                <img src={signatureLogo} alt="DevDoc" className="h-8" />
              </div> */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
