"use client";

import { useState, useEffect } from "react";
import { useProduct } from "@/hooks/useProducts";
import { Star, Minus, Plus, ShoppingCart, ChevronRight, MoreHorizontal, Twitter, Facebook, Instagram, Github, Check } from "lucide-react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "../components/CartContext";

// ─── Tipler ────────────────────────────────────────────────────────────────

interface Product {
  id: string | number;
  name: string;
  rating: number;
  reviewCount: number;
  price: number;
  oldPrice?: number;
  discount?: number;
  description: string;
  images: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
}

const DEFAULT_COLORS = [
  { name: "Charcoal", hex: "#333333" },
  { name: "Gray", hex: "#888888" },
  { name: "Navy", hex: "#1B2A4A" },
];

const DEFAULT_SIZES = ["Small", "Medium", "Large", "X-Large"];

// ─── Yardımcı Bileşenler ──────────────────────────────────────────────────

function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} className={i < Math.floor(rating) ? "text-yellow-400 fill-yellow-400" : i < rating ? "text-yellow-300 fill-yellow-300" : "text-gray-200 fill-gray-200"} />
      ))}
    </div>
  );
}

// ─── Ana Bileşen ───────────────────────────────────────────────────────────

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { addItem } = useCart();

  const { data: rawProduct, isLoading: loading, isError, refetch } = useProduct(id);
  const [product, setProduct] = useState<Product | null>(null);
  
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("Medium");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Rating & Reviews");
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (rawProduct) {
      const p = rawProduct as any;
      setProduct({
        id: p._id || p.id,
        name: p.title,
        rating: p.rating || 4.5,
        reviewCount: Math.floor(Math.random() * 500) + 50,
        price: Math.floor(p.price),
        oldPrice: p.oldPrice ? Math.floor(p.oldPrice) : undefined,
        discount: p.oldPrice ? Math.floor(((p.oldPrice - p.price) / p.oldPrice) * 100) : undefined,
        description: p.description || "Detailed description not available for this product.",
        images: [p.image, p.image, p.image],
        colors: DEFAULT_COLORS,
        sizes: DEFAULT_SIZES,
      });
      setSelectedColor(DEFAULT_COLORS[0].name);
    }
  }, [rawProduct]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: quantity,
      color: selectedColor,
      size: selectedSize
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) return (
    <div className="max-w-7xl mx-auto px-6 py-20 animate-pulse">
       <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-[500px] h-[500px] bg-gray-100 rounded-3xl" />
          <div className="flex-1 space-y-6">
             <div className="h-10 bg-gray-100 w-3/4 rounded" />
             <div className="h-6 bg-gray-100 w-1/4 rounded" />
             <div className="h-24 bg-gray-100 rounded" />
             <div className="h-12 bg-gray-100 rounded-full w-1/2" />
          </div>
       </div>
    </div>
  );

  if (isError) return (
    <div className="max-w-7xl mx-auto px-6 py-24 text-center">
       <div className="bg-red-50 text-red-500 p-8 rounded-3xl max-w-md mx-auto border border-red-100 mb-6">
          <h1 className="text-xl font-bold mb-2">Error Loading Product</h1>
          <p className="text-sm opacity-80">We couldn't fetch the product details. This might be due to a network issue.</p>
       </div>
       <div className="flex justify-center gap-4">
          <button 
            onClick={() => refetch()}
            className="px-10 py-4 bg-black text-white rounded-full text-sm font-bold hover:bg-gray-800 transition-all shadow-lg active:scale-95"
          >
            Try Again
          </button>
          <Link 
            href="/" 
            className="px-10 py-4 bg-gray-100 text-gray-900 rounded-full text-sm font-bold hover:bg-gray-200 transition-all active:scale-95"
          >
            Back to Home
          </Link>
       </div>
    </div>
  );

  if (!product) return (
    <div className="max-w-7xl mx-auto px-6 py-32 text-center">
       <div className="w-20 h-20 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
       </div>
       <h1 className="text-3xl font-black uppercase text-gray-900 mb-2">Product not found</h1>
       <p className="text-gray-500 mb-8">The product you're looking for doesn't exist or has been removed.</p>
       <Link 
        href="/" 
        className="inline-block px-10 py-4 bg-black text-white rounded-full text-sm font-bold hover:bg-gray-800 transition-all shadow-lg active:scale-95"
       >
        Back to Shopping
       </Link>
    </div>
  );

  return (
    <main className="w-full bg-white font-sans">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-5 pb-2">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 flex-wrap">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link href="/casual" className="hover:text-black transition-colors">Shop</Link>
          <ChevronRight size={12} />
          <span className="text-gray-900 font-medium">{product.name}</span>
        </nav>
      </div>

      {/* ── Ürün Üst Kısım ── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 py-6">
        <div className="flex flex-col lg:flex-row gap-8 xl:gap-16">
          {/* Görseller */}
          <div className="flex flex-col sm:flex-row gap-4 lg:w-[550px] shrink-0">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-3 order-2 sm:order-1">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-20 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 transition-all shrink-0 ${activeImage === i ? "border-black" : "border-transparent"}`}
                >
                  <img 
                    src={img} 
                    alt="" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.placeholders.dev/?width=150&height=150&text=No+Image&bgColor=%23f3f4f6&textColor=%239ca3af";
                    }}
                    className="w-full h-full object-cover" 
                  />
                </button>
              ))}
            </div>
            {/* Main Image */}
            <div className="flex-1 bg-[#F2F0F1] rounded-[32px] overflow-hidden aspect-square order-1 sm:order-2">
              <img 
                src={product.images[activeImage]} 
                alt={product.name} 
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.placeholders.dev/?width=800&height=800&text=Product+Image&bgColor=%23f2f0f1&textColor=%239ca3af";
                }}
                className="w-full h-full object-cover" 
              />
            </div>
          </div>

          {/* Bilgi */}
          <div className="flex-1 py-4">
            <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-black leading-[1.1] mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-4">
              <StarRating rating={product.rating} size={18} />
              <span className="text-sm text-gray-500 font-medium">{product.rating}/5</span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-black text-black">${product.price}</span>
              {product.oldPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">${product.oldPrice}</span>
                  <span className="bg-red-50 text-red-500 text-sm font-bold px-3 py-1 rounded-full">-{product.discount}%</span>
                </>
              )}
            </div>

            <p className="text-base text-gray-500 leading-relaxed mb-8 border-b border-gray-100 pb-8">
              {product.description}
            </p>

            {/* Colors */}
            <div className="mb-8">
              <p className="text-sm font-semibold text-gray-900 mb-4">Select Colors</p>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${selectedColor === color.name ? "border-black scale-110 shadow-md" : "border-transparent"}`}
                    style={{ backgroundColor: color.hex }}
                  >
                    {selectedColor === color.name && <Check size={16} strokeWidth={3} className="text-white" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8 border-b border-gray-100 pb-8">
              <p className="text-sm font-semibold text-gray-900 mb-4">Choose Size</p>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${selectedSize === size ? "bg-black text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-6 bg-gray-100 rounded-full px-6 py-4">
                <button onClick={() => setQuantity(v => Math.max(1, v - 1))} className="text-gray-700 hover:text-black transition-colors">
                  <Minus size={18} strokeWidth={3} />
                </button>
                <span className="text-base font-bold text-gray-900 w-4 text-center">{quantity}</span>
                <button onClick={() => setQuantity(v => v + 1)} className="text-gray-700 hover:text-black transition-colors">
                  <Plus size={18} strokeWidth={3} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`flex-1 py-4 rounded-full text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg ${addedToCart ? "bg-green-600 text-white" : "bg-black text-white hover:bg-gray-800 transform hover:scale-[1.02]"}`}
              >
                {addedToCart ? (
                    <><Check size={18} strokeWidth={3} /> Added!</>
                ) : (
                    <>Add to Cart</>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Review Tabs (Simplified) ── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 mt-12 mb-20">
         <div className="flex border-b border-gray-100 mb-8">
            {["Rating & Reviews", "Product Details", "FAQs"].map(tab => (
               <button 
                key={tab} 
                className={`px-8 py-4 text-sm font-bold transition-all relative ${activeTab === tab ? "text-black" : "text-gray-400"}`}
                onClick={() => setActiveTab(tab)}
               >
                  {tab}
                  {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />}
               </button>
            ))}
         </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[1,2,3,4].map(i => (
               <div key={i} className="border border-gray-100 rounded-3xl p-8 space-y-4">
                  <StarRating rating={5} />
                  <p className="font-bold text-lg">Alex K. <span className="text-green-500 font-normal">✓</span></p>
                  <p className="text-gray-500 text-sm italic">"The quality of this product is simply amazing. Fits perfectly and looks even better in person!"</p>
               </div>
            ))}
         </div>
      </section>
    </main>
  );
}
