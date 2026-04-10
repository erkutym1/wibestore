"use client";

import { useEffect, useRef } from "react";
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from "lucide-react";
import { useCart } from "./CartContext";
import Link from "next/link";

export default function CartPanel() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalItems, totalPrice } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);

  // ESC tuşuyla kapat
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    if (isOpen) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, closeCart]);

  // Scroll kilitle
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const shipping = totalPrice >= 200 ? 0 : 15;
  const freeShippingLeft = 200 - totalPrice;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} strokeWidth={1.8} className="text-black" />
            <h2 className="text-lg font-bold text-black tracking-tight">
              Sepetim
              {totalItems > 0 && (
                <span className="ml-2 text-sm font-semibold bg-black text-white rounded-full px-2 py-0.5">
                  {totalItems}
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="text-gray-400 hover:text-black transition-colors p-1 rounded-full hover:bg-gray-100"
            aria-label="Sepeti kapat"
          >
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {totalPrice > 0 && (
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-100">
            {freeShippingLeft > 0 ? (
              <>
                <p className="text-xs text-gray-500 mb-1.5">
                  Ücretsiz kargo için{" "}
                  <span className="font-semibold text-black">${freeShippingLeft.toFixed(0)}</span>{" "}
                  daha alışveriş yap
                </p>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div
                    className="bg-black h-1.5 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((totalPrice / 200) * 100, 100)}%` }}
                  />
                </div>
              </>
            ) : (
              <p className="text-xs font-semibold text-green-600 flex items-center gap-1">
                🎉 Ücretsiz kargo kazandın!
              </p>
            )}
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center pb-10">
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center">
                <ShoppingBag size={32} strokeWidth={1.3} className="text-gray-400" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-lg">Sepetiniz boş</p>
                <p className="text-sm text-gray-400 mt-1">Ürün ekleyerek başlayın</p>
              </div>
              <Link
                href="/"
                onClick={closeCart}
                className="mt-2 px-6 py-2.5 bg-black text-white text-sm font-semibold rounded-full hover:bg-gray-800 transition-colors inline-block text-center"
              >
                Alışverişe Başla
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 py-4 border-b border-gray-100 last:border-0">
                {/* Ürün Görseli */}
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.placeholders.dev/?width=100&height=100&text=No+Img&bgColor=%23f3f4f6&textColor=%239ca3af";
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Ürün Bilgisi */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2">
                      {item.name}
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-300 hover:text-red-500 transition-colors shrink-0 mt-0.5"
                      aria-label="Ürünü kaldır"
                    >
                      <Trash2 size={15} strokeWidth={2} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-400">Renk: {item.color}</span>
                    <span className="text-gray-200">|</span>
                    <span className="text-xs text-gray-400">Beden: {item.size}</span>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <p className="text-base font-bold text-black">${item.price}</p>

                    {/* Miktar */}
                    <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-5 h-5 flex items-center justify-center text-gray-600 hover:text-black transition-colors"
                        aria-label="Azalt"
                      >
                        <Minus size={12} strokeWidth={2.5} />
                      </button>
                      <span className="text-sm font-semibold text-gray-800 w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-5 h-5 flex items-center justify-center text-gray-600 hover:text-black transition-colors"
                        aria-label="Artır"
                      >
                        <Plus size={12} strokeWidth={2.5} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer - Özet & Checkout */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-gray-100 space-y-4 bg-white">
            {/* Fiyat özeti */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Ara Toplam</span>
                <span className="font-medium text-gray-800">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Kargo</span>
                <span className={`font-medium ${shipping === 0 ? "text-green-600" : "text-gray-800"}`}>
                  {shipping === 0 ? "Ücretsiz" : `$${shipping}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-black pt-2 border-t border-gray-100">
                <span>Toplam</span>
                <span>${(totalPrice + shipping).toFixed(2)}</span>
              </div>
            </div>

            {/* Butonlar */}
            <div className="flex flex-col gap-2">
              <button
                onClick={closeCart}
                className="w-full py-3.5 bg-black text-white text-sm font-semibold rounded-full hover:bg-gray-800 transition-colors"
              >
                Ödemeye Geç
              </button>

              <Link
                href="/cart"
                onClick={closeCart}
                className="w-full py-3 border border-gray-200 text-sm font-semibold text-gray-700 rounded-full hover:border-black hover:text-black transition-colors flex items-center justify-center gap-1.5"
              >
                Sepeti Görüntüle
                <ArrowRight size={15} strokeWidth={2} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
