"use client";

import { useState, useMemo } from "react";
import { useGetProducts } from "@/api/generated";
import { Star } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useCart } from "../components/CartContext";
import { useTranslations } from "next-intl";

// Assets imports
import heroImg from "../assets/hero.jpg";
import calvinKleinLogo from "../assets/band/Calvin_klein.svg";
import gucciLogo from "../assets/band/Gucci.svg";
import pradaLogo from "../assets/band/Prada.svg";
import versaceLogo from "../assets/band/Versace.svg";
import zaraLogo from "../assets/band/Zara.svg";

import casualImg from "../assets/categories/casual.jpg";
import formalImg from "../assets/categories/formal.jpg";
import gymImg from "../assets/categories/gym.jpg";
import partyImg from "../assets/categories/party.jpg";

// ─── Tipler ────────────────────────────────────────────────────────────────

interface Product {
  id: number | string;
  name: string;
  rating: number;
  reviews: number;
  price: number;
  oldPrice: number | null;
  discount: number | null;
  image: string;
}

// ─── Yardımcı Bileşenler ──────────────────────────────────────────────────

function StarRating({ rating, total = 5 }: { rating: number; total?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: total }).map((_, i) => {
        const filled = i + 1 <= Math.floor(rating);
        const half = !filled && i < rating;
        return (
          <Star
            key={i}
            size={13}
            className={filled || half ? "text-yellow-400 fill-yellow-400" : "text-gray-300 fill-gray-200"}
          />
        );
      })}
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      color: "Standard",
      size: "M"
    });
  };

  return (
    <div className="group cursor-pointer">
      <Link href={`/product/${product.id}`} className="block">
        <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-[3/4] mb-3 relative">
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.placeholders.dev/?width=500&height=700&text=Product+Image&bgColor=%23f3f4f6&textColor=%239ca3af";
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.discount && (
            <span className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              -{product.discount}%
            </span>
          )}

          {/* Add to Cart Overlay */}
          <div className="absolute inset-x-3 bottom-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={handleAddToCart}
              className="w-full bg-white text-black py-2.5 rounded-xl text-xs font-bold shadow-xl hover:bg-black hover:text-white transition-colors"
            >
              Add to Cart
            </button>
          </div>
        </div>
        <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-1 line-clamp-1 group-hover:underline">{product.name}</h3>
      </Link>
      <div className="flex items-center gap-1 mb-2">
        <StarRating rating={product.rating} />
        <span className="text-xs text-gray-400">{product.rating.toFixed(1)}/5</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-bold text-gray-900">${product.price}</span>
          {product.oldPrice && (
            <span className="text-sm text-gray-400 line-through">${product.oldPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Veri Mapping ──────────────────────────────────────────────────────────

const mapFakeStoreToProduct = (p: any): Product => ({
  id: p._id || p.id,
  name: p.title,
  rating: p.rating || 4.5, // Fallback rating if not provided
  reviews: Math.floor(Math.random() * 100) + 20,
  price: Math.floor(p.price),
  oldPrice: p.oldPrice ? Math.floor(p.oldPrice) : null,
  discount: p.oldPrice ? Math.floor(((p.oldPrice - p.price) / p.oldPrice) * 100) : null,
  image: p.image,
});

// ─── Ana Sayfa Bileşeni ────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations("HomePage");
  const ft = useTranslations("Footer");
  const [email, setEmail] = useState("");

  const { 
    data: allProductsData, 
    isLoading: loading, 
    isError, 
    refetch 
  } = useGetProducts();

  const brandLogos = [
    { name: "Versace", src: versaceLogo },
    { name: "Zara", src: zaraLogo },
    { name: "Gucci", src: gucciLogo },
    { name: "Prada", src: pradaLogo },
    { name: "Calvin Klein", src: calvinKleinLogo },
  ];

  const dressStyles = [
    { label: "Casual", image: casualImg },
    { label: "Formal", image: formalImg },
    { label: "Party", image: partyImg },
    { label: "Gym", image: gymImg },
  ];

  const { newArrivals, topSelling } = useMemo(() => {
    if (!allProductsData?.data) return { newArrivals: [], topSelling: [] };
    
    const allProducts = allProductsData.data.map(mapFakeStoreToProduct);
    const shuffled = [...allProducts].sort(() => 0.5 - Math.random());
    
    return {
      newArrivals: shuffled.slice(0, 10),
      topSelling: shuffled.slice(10, 20),
    };
  }, [allProductsData]);

  return (
    <main className="w-full bg-white font-sans">

      {/* ── HERO ── */}
      <section className="bg-[#F2F0F1] relative overflow-hidden mb-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-2 sm:pt-1 pb-12 sm:pb-20 flex flex-col lg:flex-row items-center gap-8 min-h-[600px] lg:min-h-[800px]">
          {/* Sol metin */}
          <div className="flex-1 pb-12 lg:pb-0 z-10 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black uppercase leading-[1.05] tracking-tight text-black mb-3">
              {t.rich("heroTitle", {
                br: () => <br />
              })}
            </h1>
            <p className="text-gray-500 text-sm sm:text-base max-w-sm mx-auto lg:mx-0 mb-6 leading-relaxed">
              {t("heroDescription")}
            </p>
            <button
              onClick={() => document.getElementById("new-arrivals")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-black text-white px-12 py-4 rounded-full font-semibold text-sm hover:bg-gray-800 transition-all hover:scale-105 active:scale-95"
            >
              {t("shopNow")}
            </button>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 mt-12 pt-8 border-t border-gray-300">
              {[
                { value: "200+", label: t("stats.brands") },
                { value: "2,000+", label: t("stats.products") },
                { value: "30,000+", label: t("stats.customers") },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl sm:text-4xl font-black text-black">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sağ görsel */}
          <div className="flex-1 flex justify-center lg:justify-end relative min-h-[400px] lg:min-h-[550px] w-full">
            {/* Dekoratif yıldızlar */}
            <span className="absolute top-10 right-10 text-black text-5xl select-none animate-pulse">✦</span>
            <span className="absolute bottom-40 left-10 text-black text-3xl select-none animate-pulse delay-75">✦</span>

            <Image
              src={heroImg}
              alt="Hero model"
              placeholder="blur"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-full w-auto max-h-[550px] object-contain lg:object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── BRANDS BAND ── */}
      <section className="bg-black py-6 overflow-hidden">
        <div className="flex items-center justify-around px-10 gap-x-12 gap-y-6 flex-wrap grayscale invert opacity-90">
          {brandLogos.map((brand) => (
            <Image
              key={brand.name}
              src={brand.src}
              alt={brand.name}
              height={32}
              className="h-6 sm:h-8 w-auto hover:opacity-100 transition-opacity cursor-pointer flex-shrink-0"
            />
          ))}
        </div>
      </section>

      {/* ── NEW ARRIVALS ── */}
      <section id="new-arrivals" className="max-w-7xl mx-auto px-6 sm:px-10 py-20">
        <h2 className="text-3xl sm:text-5xl font-black uppercase text-center tracking-tight mb-14 underline decoration-4 underline-offset-8 decoration-gray-100">
          {t("newArrivals")}
        </h2>
        {isError && (
          <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
             <div className="bg-red-50 text-red-500 p-6 rounded-2xl max-w-md border border-red-100">
                <p className="font-bold mb-1">Failed to load products</p>
                <p className="text-sm opacity-80">There was an error communicating with the server. Please try again.</p>
             </div>
             <button 
                onClick={() => refetch()}
                className="px-8 py-3 bg-black text-white rounded-full text-sm font-bold hover:bg-gray-800 transition-all shadow-lg active:scale-95"
             >
                Try Again
             </button>
          </div>
        )}
        {!isError && loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
            {[1, 2, 3, 4].map(i => <div key={i} className="bg-gray-100 rounded-2xl aspect-[3/4]" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
        <div className="flex justify-center mt-12">
          <button className="px-12 py-3 border-2 border-gray-100 rounded-full text-sm font-semibold text-black hover:bg-black hover:text-white transition-all transform hover:-translate-y-1">
            {t("browseAll")}
          </button>
        </div>
      </section>

      <div className="border-t border-gray-100 max-w-7xl mx-auto" />

      {/* ── TOP SELLING ── */}
      <section id="top-selling" className="max-w-7xl mx-auto px-6 sm:px-10 py-20">
        <h2 className="text-3xl sm:text-5xl font-black uppercase text-center tracking-tight mb-14 underline decoration-4 underline-offset-8 decoration-gray-100">
          {t("topSelling")}
        </h2>
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
            {[1, 2, 3, 4].map(i => <div key={i} className="bg-gray-100 rounded-2xl aspect-[3/4]" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {topSelling.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
        <div className="flex justify-center mt-12">
          <button className="px-12 py-3 border-2 border-gray-100 rounded-full text-sm font-semibold text-black hover:bg-black hover:text-white transition-all transform hover:-translate-y-1">
            {t("browseAll")}
          </button>
        </div>
      </section>

      {/* ── BROWSE BY DRESS STYLE ── */}
      <section className="bg-[#F2F0F1] rounded-[40px] mx-4 sm:mx-10 my-10 px-6 sm:px-16 py-16">
        <h2 className="text-3xl sm:text-5xl font-black uppercase text-center tracking-tight mb-12">
          {t("browseByDressStyle")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {dressStyles.map((style, i) => (
            <Link
              key={style.label}
              href={`/${style.label.toLowerCase()}`}
              className={`relative rounded-3xl overflow-hidden cursor-pointer group h-[280px] shadow-lg hover:shadow-2xl transition-all duration-500 ${i === 0 || i === 3 ? "md:col-span-1" : "md:col-span-2"
                }`}
            >
              <Image
                src={style.image}
                alt={style.label}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors" />
              <span className="absolute top-6 left-8 text-black font-black text-2xl sm:text-4xl drop-shadow-sm">
                {style.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 py-20 overflow-hidden">
        <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-12">{t("happyCustomers")}</h2>
        <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide">
          {[
            { name: "Sarah M.", text: "I'm blown away by the quality and style of the clothes I received from Wibestore. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations." },
            { name: "Alex K.", text: "Finding clothes that align with my personal style used to be a challenge until I discovered Wibestore. The range of colours they offer is truly remarkable." },
            { name: "James L.", text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Wibestore. The selection is not only diverse but also on-point." },
            { name: "Monica G.", text: "The fit is perfect and the quality of the fabric is exceptional. I've recommended Wibestore to all my friends!" }
          ].map((review, i) => (
            <div key={i} className="min-w-[300px] sm:min-w-[400px] bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm hover:shadow-md transition-shadow">
              <StarRating rating={5} />
              <div className="flex items-center gap-2 mt-4 mb-4">
                <span className="font-bold text-gray-900 text-lg">{review.name}</span>
                <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 10 10" className="w-3 h-3" fill="none">
                    <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed italic">"{review.text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="bg-black rounded-[40px] mx-4 sm:mx-10 mt-10 px-8 sm:px-16 py-12 flex flex-col lg:flex-row items-center justify-between gap-10 relative z-20 shadow-2xl">
        <h3 className="text-3xl sm:text-[40px] font-black uppercase text-white leading-[1.1] max-w-lg text-center lg:text-left">
          {ft("newsletterTitle")}
        </h3>
        <div className="flex flex-col gap-4 w-full sm:w-[350px]">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              if (email.includes("@")) {
                alert("Thank you for subscribing!");
                setEmail("");
              } else {
                alert("Please enter a valid email address.");
              }
            }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center bg-white rounded-full px-6 py-4 gap-3">
              <svg className="text-gray-400 shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10Z" />
                <path d="m22 7-10 7L2 7" />
              </svg>
              <input
                type="email"
                placeholder={ft("emailPlaceholder")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none w-full font-medium"
                required
              />
            </div>
            <button 
              type="submit"
              className="bg-white text-black text-sm font-black uppercase rounded-full py-4 px-6 hover:bg-gray-200 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              {ft("subscribe")}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
