"use client";

import { useState } from "react";
import { Minus, Plus, Trash2, ArrowRight, Tag, ChevronRight, Twitter, Facebook, Instagram, Github, ShoppingBag } from "lucide-react";
import { useCart } from "../components/CartContext";
import Link from "next/link";
import { useTranslations } from "next-intl";

const DISCOUNT_RATE = 0.2;
const DELIVERY_FEE = 15;
const FREE_DELIVERY_THRESHOLD = 200;

export default function CartPage() {
  const t = useTranslations("Cart");
  const { items, removeItem, updateQuantity, totalItems, totalPrice } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  const discountAmount = promoApplied ? Math.round(totalPrice * DISCOUNT_RATE) : 0;
  const delivery = totalPrice >= FREE_DELIVERY_THRESHOLD || totalItems === 0 ? 0 : DELIVERY_FEE;
  const total = totalPrice - discountAmount + delivery;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "WIBE20") {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoApplied(false);
      setPromoError(t("promoInvalid"));
    }
  };

  return (
    <main className="w-full bg-white font-sans min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-5 pb-2">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <ChevronRight size={12} />
          <span className="text-gray-900 font-medium">{t("title")}</span>
        </nav>
      </div>

      {/* Başlık */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-4">
        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-black">{t("title")}</h1>
      </div>

      {/* İçerik */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 pb-16">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <div className="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center mb-2">
              <ShoppingBag size={48} className="text-gray-200" />
            </div>
            <p className="text-xl font-bold text-gray-800">{t("empty")}</p>
            <p className="text-sm text-gray-400">{t("emptySub")}</p>
            <Link
              href="/"
              className="mt-3 px-10 py-4 bg-black text-white text-sm font-semibold rounded-full hover:bg-gray-800 transition-all transform hover:scale-105"
            >
              {t("continueShopping")}
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* ── Sol: Ürün listesi ── */}
            <div className="flex-1 border border-gray-100 rounded-[24px] divide-y divide-gray-100 overflow-hidden shadow-sm">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 p-6 sm:p-8 hover:bg-gray-50/50 transition-colors">
                  {/* Görsel */}
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-gray-100 shrink-0 border border-gray-100 shadow-sm">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Bilgi */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link href="/" className="font-bold text-gray-900 text-base sm:text-lg leading-tight hover:underline">
                          {item.name}
                        </Link>
                        {item.size && <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1.5 font-medium">{t("size")}: <span className="text-gray-900">{item.size}</span></p>}
                        {item.color && <p className="text-xs text-gray-500 mt-1 flex items-center gap-1.5 font-medium">{t("color")}: <span className="text-gray-900">{item.color}</span></p>}
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-300 hover:text-red-500 transition-colors shrink-0 p-1"
                        aria-label={t("remove")}
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <p className="text-xl font-black text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>

                      {/* Qty kontrolü */}
                      <div className="flex items-center gap-4 bg-gray-100 rounded-full px-4 py-2.5">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="text-gray-500 hover:text-black transition-colors"
                        >
                          <Minus size={16} strokeWidth={3} />
                        </button>
                        <span className="text-sm font-bold text-gray-900 w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="text-gray-500 hover:text-black transition-colors"
                        >
                          <Plus size={16} strokeWidth={3} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Sağ: Sipariş özeti ── */}
            <div className="w-full lg:w-[420px] shrink-0">
              <div className="border border-gray-100 rounded-[24px] p-8 space-y-6 shadow-sm sticky top-6">
                <h2 className="text-2xl font-bold text-gray-900">{t("orderSummary")}</h2>

                <div className="space-y-4">
                  <div className="flex justify-between text-base text-gray-500">
                    <span>{t("subtotal")}</span>
                    <span className="font-bold text-gray-900">${totalPrice.toFixed(2)}</span>
                  </div>

                  {promoApplied && (
                    <div className="flex justify-between text-base">
                      <span className="text-gray-500">{t("discount")} (-20%)</span>
                      <span className="font-bold text-red-500">-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-base text-gray-500">
                    <span>{t("deliveryFee")}</span>
                    <span className={`font-bold ${delivery === 0 ? "text-green-600" : "text-gray-900"}`}>
                      {delivery === 0 ? t("free") : `$${delivery.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="border-t border-gray-100 pt-4 flex justify-between">
                    <span className="text-lg font-bold text-gray-900">{t("total")}</span>
                    <span className="text-2xl font-black text-gray-900">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Promo kodu */}
                <div className="pt-2">
                  <div className="flex gap-2">
                    <div className="flex-1 flex items-center gap-3 bg-gray-50 rounded-full px-5 py-3 border border-gray-100 focus-within:border-black transition-all">
                      <Tag size={18} className="text-gray-400 shrink-0" />
                      <input
                        type="text"
                        placeholder={t("promoPlaceholder")}
                        value={promoCode}
                        onChange={(e) => { setPromoCode(e.target.value); setPromoError(""); }}
                        className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full font-medium"
                      />
                    </div>
                    <button
                      onClick={handleApplyPromo}
                      className="px-8 py-3 bg-black text-white text-sm font-bold uppercase rounded-full hover:bg-gray-800 transition-all shrink-0"
                    >
                      {t("apply")}
                    </button>
                  </div>
                  {promoError && <p className="text-xs text-red-500 mt-2 ml-4 font-medium">{promoError}</p>}
                  {promoApplied && <p className="text-xs text-green-600 mt-2 ml-4 font-bold flex items-center gap-1">🎉 {t("promoApplied")}</p>}
                </div>

                <button className="w-full py-4 bg-black text-white text-base font-bold uppercase rounded-full hover:bg-gray-800 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 mt-4 shadow-xl">
                  {t("checkout")}
                  <ArrowRight size={18} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
