"use client";

import { useState } from "react";
import { Search, ShoppingCart, User, X, ChevronDown, Menu } from "lucide-react";
import { useCart } from "./CartContext";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function Header() {
  const t = useTranslations("Header");
  const [bannerVisible, setBannerVisible] = useState(true);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const { toggleCart, totalItems } = useCart();

  const navLinks = [
    { label: t("onSale"), href: "#" },
    { label: t("newArrivals"), href: "#" },
    { label: t("brands"), href: "#" },
  ];

  const shopCategories = [
    { label: t("categories.men"), href: "#" },
    { label: t("categories.women"), href: "#" },
    { label: t("categories.kids"), href: "#" },
    { label: t("categories.accessories"), href: "#" },
    { label: t("categories.sale"), href: "#" },
  ];

  return (
    <header className="w-full font-sans">
      {/* Announcement Banner */}
      {bannerVisible && (
        <div className="bg-black text-white text-[10px] sm:text-xs text-center py-2 px-10 flex items-center justify-center relative">
          <p className="tracking-wide">
            {t("announcement")}{" "}
            <a href="#" className="underline font-semibold hover:opacity-80 transition-opacity">
              {t("signUpNow")}
            </a>
          </p>
          <button
            onClick={() => setBannerVisible(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
            aria-label="Close banner"
          >
            <X size={15} strokeWidth={2} />
          </button>
        </div>
      )}

      {/* Main Navbar */}
      <nav className="bg-white border-b border-gray-100 px-4 sm:px-6 py-2">
        <div className="flex items-center gap-3 sm:gap-6">

          {/* Mobile: Hamburger */}
          <button
            className="lg:hidden text-gray-800 hover:text-black transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <Menu size={22} strokeWidth={1.8} />
          </button>

          {/* Logo */}
          <Link href="/" className="text-xl sm:text-2xl font-black tracking-tight text-black shrink-0">
            WIBESTORE
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-800">
            <div className="relative">
              <button
                className="flex items-center gap-1 hover:text-black transition-colors"
                onClick={() => setShopOpen(!shopOpen)}
              >
                {t("shop")}
                <ChevronDown
                  size={14}
                  strokeWidth={2}
                  className={`transition-transform duration-200 ${shopOpen ? "rotate-180" : ""}`}
                />
              </button>

              {shopOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShopOpen(false)} />
                  <div className="absolute top-full left-0 mt-2 w-44 bg-white border border-gray-100 rounded-xl shadow-lg py-1 z-50">
                    {shopCategories.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </>
              )}
            </div>

            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-black transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              if (searchValue.trim().length < 3) {
                alert("Please enter at least 3 characters to search.");
                return;
              }
              // Future: navigate to search page
              console.log("Searching for:", searchValue);
            }}
            className="hidden lg:flex flex-1 max-w-xl mx-2"
          >
            <div className="flex items-center w-full bg-gray-100 rounded-full px-4 py-2.5 gap-2">
              <Search size={16} strokeWidth={2} className="text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder={t("searchPlaceholder")}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
              />
            </div>
          </form>

          {/* Action Icons */}
          <div className="flex items-center gap-3 sm:gap-4 ml-auto shrink-0">
            {/* Mobile Search Toggle */}
            <button
              className="lg:hidden text-gray-800 hover:text-black transition-colors"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              aria-label="Search"
            >
              <Search size={21} strokeWidth={1.8} />
            </button>

            {/* Cart Button */}
            <button
              onClick={toggleCart}
              className="relative text-gray-800 hover:text-black transition-colors"
              aria-label="Sepeti aç"
            >
              <ShoppingCart size={22} strokeWidth={1.8} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 leading-none">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            <button className="text-gray-800 hover:text-black transition-colors" aria-label="Account">
              <User size={22} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {mobileSearchOpen && (
          <div className="lg:hidden mt-3">
            <div className="flex items-center bg-gray-100 rounded-full px-4 py-2.5 gap-2">
              <Search size={16} strokeWidth={2} className="text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder={t("searchPlaceholder")}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                autoFocus
                className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
              />
              {searchValue && (
                <button onClick={() => setSearchValue("")}>
                  <X size={14} className="text-gray-400" />
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-xl flex flex-col lg:hidden">
            <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100">
              <span className="text-xl font-black tracking-tight text-black">WIBESTORE</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-600 hover:text-black transition-colors"
                aria-label="Close menu"
              >
                <X size={20} strokeWidth={2} />
              </button>
            </div>

            <div className="flex flex-col px-5 py-4 gap-1 overflow-y-auto flex-1">
              <div>
                <button
                  className="flex items-center justify-between w-full py-3 text-base font-semibold text-gray-900 hover:text-black transition-colors"
                  onClick={() => setShopOpen(!shopOpen)}
                >
                  {t("shop")}
                  <ChevronDown
                    size={16}
                    strokeWidth={2}
                    className={`transition-transform duration-200 ${shopOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {shopOpen && (
                  <div className="pl-4 flex flex-col gap-1 mb-2">
                    {shopCategories.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="py-2 text-sm text-gray-600 hover:text-black transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="py-3 text-base font-semibold text-gray-900 hover:text-black transition-colors border-b border-gray-50"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="px-5 py-5 border-t border-gray-100 flex gap-4">
              <a href="#" className="flex items-center gap-2 text-sm text-gray-700 hover:text-black">
                <User size={18} strokeWidth={1.8} /> {t("myAccount")}
              </a>
              <button
                onClick={() => { setMobileMenuOpen(false); toggleCart(); }}
                className="flex items-center gap-2 text-sm text-gray-700 hover:text-black"
              >
                <ShoppingCart size={18} strokeWidth={1.8} />
                {t("cart")} {totalItems > 0 && `(${totalItems})`}
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
