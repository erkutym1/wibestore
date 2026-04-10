"use client";

import { useState, useMemo } from "react";
import { Star, ChevronRight, ChevronDown, ChevronUp, SlidersHorizontal, ArrowLeft, ArrowRight, Twitter, Facebook, Instagram, Github } from "lucide-react";

// ─── Tipler ────────────────────────────────────────────────────────────────

interface Product {
  id: number;
  name: string;
  rating: number;
  reviews: number;
  price: number;
  oldPrice?: number;
  discount?: number;
  image: string;
  colors: string[];
  sizes: string[];
  category: string;
  dressStyle: string;
}

// ─── Veri ──────────────────────────────────────────────────────────────────

const ALL_PRODUCTS: Product[] = [
  { id: 1, name: "Gradient Graphic T-shirt", rating: 3.5, reviews: 5, price: 145, image: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=400&q=80", colors: ["white", "yellow", "cyan"], sizes: ["Small", "Medium", "Large", "X-Large"], category: "T-shirts", dressStyle: "Casual" },
  { id: 2, name: "Polo with Tipping Details", rating: 4.5, reviews: 5, price: 180, image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400&q=80", colors: ["red", "blue", "black"], sizes: ["X-Small", "Small", "Medium", "Large"], category: "Shirts", dressStyle: "Formal" },
  { id: 3, name: "Black Striped T-shirt", rating: 5.0, reviews: 5, price: 120, oldPrice: 150, discount: 30, image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&q=80", colors: ["black", "white"], sizes: ["Medium", "Large", "X-Large", "XX-Large"], category: "T-shirts", dressStyle: "Casual" },
  { id: 4, name: "Skinny Fit Jeans", rating: 3.5, reviews: 5, price: 240, oldPrice: 260, discount: 20, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80", colors: ["blue", "black"], sizes: ["Small", "Medium", "Large", "X-Large"], category: "Jeans", dressStyle: "Casual" },
  { id: 5, name: "Checkered Shirt", rating: 4.5, reviews: 5, price: 180, image: "https://images.unsplash.com/photo-1594938298603-c8148c4b3b3a?w=400&q=80", colors: ["red", "blue", "purple"], sizes: ["X-Small", "Small", "Medium", "Large", "X-Large"], category: "Shirts", dressStyle: "Casual" },
  { id: 6, name: "Sleeve Striped T-shirt", rating: 4.5, reviews: 5, price: 130, oldPrice: 160, discount: 30, image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=400&q=80", colors: ["orange", "black", "white"], sizes: ["Small", "Medium", "Large"], category: "T-shirts", dressStyle: "Gym" },
  { id: 7, name: "Vertical Striped Shirt", rating: 5.0, reviews: 5, price: 212, oldPrice: 232, discount: 20, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&q=80", colors: ["green", "white", "blue"], sizes: ["Small", "Medium", "Large", "X-Large", "XX-Large"], category: "Shirts", dressStyle: "Formal" },
  { id: 8, name: "Courage Graphic T-shirt", rating: 4.0, reviews: 5, price: 145, image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&q=80", colors: ["orange", "yellow"], sizes: ["X-Small", "Small", "Medium", "Large"], category: "T-shirts", dressStyle: "Casual" },
  { id: 9, name: "Loose Fit Bermuda Shorts", rating: 3.0, reviews: 5, price: 80, image: "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=400&q=80", colors: ["blue", "black", "white"], sizes: ["Small", "Medium", "Large", "X-Large"], category: "Shorts", dressStyle: "Gym" },
  { id: 10, name: "Faded Skinny Jeans", rating: 4.5, reviews: 5, price: 210, image: "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=400&q=80", colors: ["blue", "black"], sizes: ["Small", "Medium", "Large", "X-Large", "XX-Large"], category: "Jeans", dressStyle: "Casual" },
  { id: 11, name: "Classic Hoodie", rating: 4.0, reviews: 5, price: 165, image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&q=80", colors: ["black", "gray", "white", "purple"], sizes: ["Small", "Medium", "Large", "X-Large", "XX-Large"], category: "Hoodie", dressStyle: "Casual" },
  { id: 12, name: "Party Blazer", rating: 4.5, reviews: 5, price: 320, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80", colors: ["black", "blue"], sizes: ["Small", "Medium", "Large", "X-Large"], category: "Shirts", dressStyle: "Party" },
];

const COLORS = [
  { name: "green", hex: "#00C12B" },
  { name: "red", hex: "#F00" },
  { name: "yellow", hex: "#F5DD06" },
  { name: "orange", hex: "#FF6B00" },
  { name: "cyan", hex: "#01ABD3" },
  { name: "blue", hex: "#3B6EC7" },
  { name: "purple", hex: "#805AD5" },
  { name: "pink", hex: "#E91E8C" },
  { name: "white", hex: "#FFFFFF" },
  { name: "black", hex: "#000000" },
];

const SIZES = ["XX-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large", "4X-Large"];
const CATEGORIES = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];
const DRESS_STYLES = ["Casual", "Formal", "Party", "Gym"];
const SORT_OPTIONS = ["Most Popular", "Price: Low to High", "Price: High to Low", "Highest Rated", "Newest"];

const ITEMS_PER_PAGE = 9;

// ─── Alt bileşenler ────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} className={i < Math.floor(rating) ? "text-yellow-400 fill-yellow-400" : i < rating ? "text-yellow-400 fill-yellow-200" : "text-gray-300 fill-gray-200"} />
      ))}
    </div>
  );
}

function FilterSection({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-200 py-5">
      <button className="flex items-center justify-between w-full text-left" onClick={() => setOpen(!open)}>
        <span className="font-bold text-gray-900 text-sm">{title}</span>
        {open ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group cursor-pointer">
      <div className="bg-[#F2F0F1] rounded-2xl overflow-hidden aspect-[3/4] mb-3 relative">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        {product.discount && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-{product.discount}%</span>
        )}
      </div>
      <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-1">{product.name}</h3>
      <div className="flex items-center gap-1 mb-1.5">
        <StarRating rating={product.rating} />
        <span className="text-xs text-gray-400">{product.rating}/{product.reviews}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-bold text-gray-900">${product.price}</span>
        {product.oldPrice && <span className="text-sm text-gray-400 line-through">${product.oldPrice}</span>}
      </div>
    </div>
  );
}

// ─── Ana Bileşen ───────────────────────────────────────────────────────────

export default function CategoryPage() {
  // Filtre state
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([50, 200]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedDressStyle, setSelectedDressStyle] = useState<string | null>(null);

  // Aktif filtre (Apply'a kadar bekleme)
  const [appliedFilters, setAppliedFilters] = useState({
    category: null as string | null,
    priceRange: [50, 200] as [number, number],
    colors: [] as string[],
    sizes: [] as string[],
    dressStyle: null as string | null,
  });

  const [sortBy, setSortBy] = useState("Most Popular");
  const [sortOpen, setSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const toggleColor = (c: string) => setSelectedColors((prev) => prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]);
  const toggleSize = (s: string) => setSelectedSizes((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const applyFilters = () => {
    setAppliedFilters({ category: selectedCategory, priceRange, colors: selectedColors, sizes: selectedSizes, dressStyle: selectedDressStyle });
    setCurrentPage(1);
    setMobileFilterOpen(false);
  };

  const filtered = useMemo(() => {
    let list = ALL_PRODUCTS.filter((p) => {
      if (appliedFilters.category && p.category !== appliedFilters.category) return false;
      if (p.price < appliedFilters.priceRange[0] || p.price > appliedFilters.priceRange[1]) return false;
      if (appliedFilters.colors.length && !appliedFilters.colors.some((c) => p.colors.includes(c))) return false;
      if (appliedFilters.sizes.length && !appliedFilters.sizes.some((s) => p.sizes.includes(s))) return false;
      if (appliedFilters.dressStyle && p.dressStyle !== appliedFilters.dressStyle) return false;
      return true;
    });

    if (sortBy === "Price: Low to High") list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === "Price: High to Low") list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === "Highest Rated") list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [appliedFilters, sortBy]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const pageNumbers = () => {
    const pages: (number | "...")[] = [];
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    pages.push(1, 2, 3, "...");
    for (let i = Math.max(totalPages - 2, 4); i <= totalPages; i++) pages.push(i);
    return pages;
  };

  const FilterPanel = () => (
    <aside className="w-full">
      <div className="border border-gray-200 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-gray-900">Filters</span>
          <SlidersHorizontal size={18} className="text-gray-500" />
        </div>

        {/* Category */}
        <FilterSection title="Category">
          <ul className="space-y-2">
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                  className={`flex items-center justify-between w-full text-sm py-0.5 ${selectedCategory === cat ? "font-bold text-black" : "text-gray-600 hover:text-black"}`}
                >
                  {cat}
                  <ChevronRight size={14} className="text-gray-400" />
                </button>
              </li>
            ))}
          </ul>
        </FilterSection>

        {/* Price */}
        <FilterSection title="Price">
          <div className="px-1">
            <div className="relative h-5 flex items-center mb-3">
              <div className="w-full h-1 bg-gray-200 rounded-full absolute" />
              <div
                className="h-1 bg-black rounded-full absolute"
                style={{
                  left: `${((priceRange[0] - 0) / 500) * 100}%`,
                  right: `${100 - ((priceRange[1] - 0) / 500) * 100}%`,
                }}
              />
              <input type="range" min={0} max={500} value={priceRange[0]}
                onChange={(e) => { const v = +e.target.value; if (v < priceRange[1] - 10) setPriceRange([v, priceRange[1]]); }}
                className="absolute w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:cursor-pointer"
              />
              <input type="range" min={0} max={500} value={priceRange[1]}
                onChange={(e) => { const v = +e.target.value; if (v > priceRange[0] + 10) setPriceRange([priceRange[0], v]); }}
                className="absolute w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:cursor-pointer"
              />
            </div>
            <div className="flex justify-between text-xs text-gray-600 font-medium">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        </FilterSection>

        {/* Colors */}
        <FilterSection title="Colors">
          <div className="grid grid-cols-5 gap-2">
            {COLORS.map((color) => {
              const selected = selectedColors.includes(color.name);
              return (
                <button
                  key={color.name}
                  onClick={() => toggleColor(color.name)}
                  title={color.name}
                  className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${selected ? "border-gray-900 scale-110" : "border-transparent"} ${color.name === "white" ? "ring-1 ring-gray-200" : ""}`}
                  style={{ backgroundColor: color.hex }}
                >
                  {selected && (
                    <svg viewBox="0 0 10 10" className="w-3 h-3" fill="none">
                      <path d="M2 5l2 2 4-4" stroke={color.name === "white" ? "#000" : "#fff"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </FilterSection>

        {/* Size */}
        <FilterSection title="Size">
          <div className="flex flex-wrap gap-2">
            {SIZES.map((size) => {
              const sel = selectedSizes.includes(size);
              return (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${sel ? "bg-black text-white border-black" : "bg-gray-100 text-gray-700 border-gray-100 hover:border-gray-400"}`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </FilterSection>

        {/* Dress Style */}
        <FilterSection title="Dress Style">
          <ul className="space-y-2">
            {DRESS_STYLES.map((style) => (
              <li key={style}>
                <button
                  onClick={() => setSelectedDressStyle(selectedDressStyle === style ? null : style)}
                  className={`flex items-center justify-between w-full text-sm py-0.5 ${selectedDressStyle === style ? "font-bold text-black" : "text-gray-600 hover:text-black"}`}
                >
                  {style}
                  <ChevronRight size={14} className="text-gray-400" />
                </button>
              </li>
            ))}
          </ul>
        </FilterSection>

        <button
          onClick={applyFilters}
          className="w-full mt-5 py-3 bg-black text-white text-sm font-semibold rounded-full hover:bg-gray-800 transition-colors"
        >
          Apply Filter
        </button>
      </div>
    </aside>
  );

  return (
    <main className="w-full bg-white font-sans">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-5 pb-2">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500">
          <a href="/" className="hover:text-black transition-colors">Home</a>
          <ChevronRight size={12} />
          <span className="text-gray-900 font-medium">Casual</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-6">
        <div className="flex gap-8">

          {/* ── Sidebar (Desktop) ── */}
          <div className="hidden lg:block w-64 shrink-0">
            <FilterPanel />
          </div>

          {/* ── Ürün Alanı ── */}
          <div className="flex-1 min-w-0">
            {/* Başlık + Sort */}
            <div className="flex items-center justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-black tracking-tight text-gray-900">Casual</h1>
                <p className="text-xs text-gray-500 mt-0.5">
                  Showing {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filtered.length)}–{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of {filtered.length} Products
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Mobile filter toggle */}
                <button
                  className="lg:hidden flex items-center gap-1.5 text-xs font-semibold border border-gray-300 rounded-full px-3 py-2 hover:border-black transition-colors"
                  onClick={() => setMobileFilterOpen(true)}
                >
                  <SlidersHorizontal size={13} /> Filters
                </button>

                {/* Sort */}
                <div className="relative">
                  <button
                    className="flex items-center gap-1.5 text-xs text-gray-600"
                    onClick={() => setSortOpen(!sortOpen)}
                  >
                    Sort by:{" "}
                    <span className="font-semibold text-gray-900">{sortBy}</span>
                    <ChevronDown size={14} />
                  </button>
                  {sortOpen && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={() => setSortOpen(false)} />
                      <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg py-1 z-40">
                        {SORT_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => { setSortBy(opt); setSortOpen(false); setCurrentPage(1); }}
                            className={`block w-full text-left px-4 py-2 text-xs hover:bg-gray-50 transition-colors ${sortBy === opt ? "font-bold text-black" : "text-gray-700"}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Ürün grid */}
            {paginated.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-4xl mb-4">🔍</p>
                <p className="font-bold text-gray-700 text-lg">No products found</p>
                <p className="text-sm text-gray-400 mt-1">Try adjusting your filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
                {paginated.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setCurrentPage((v) => Math.max(1, v - 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 border border-gray-300 rounded-full px-4 py-2 hover:border-black hover:text-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ArrowLeft size={14} /> Previous
                </button>

                <div className="flex items-center gap-1">
                  {pageNumbers().map((p, i) =>
                    p === "..." ? (
                      <span key={i} className="px-2 text-gray-400 text-sm">...</span>
                    ) : (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(p as number)}
                        className={`w-9 h-9 rounded-full text-sm font-medium transition-colors ${currentPage === p ? "bg-black text-white" : "text-gray-600 hover:bg-gray-100"}`}
                      >
                        {p}
                      </button>
                    )
                  )}
                </div>

                <button
                  onClick={() => setCurrentPage((v) => Math.min(totalPages, v + 1))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 border border-gray-300 rounded-full px-4 py-2 hover:border-black hover:text-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 z-50" onClick={() => setMobileFilterOpen(false)} />
          <div className="fixed bottom-0 left-0 right-0 bg-white z-50 rounded-t-3xl max-h-[85vh] overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="font-bold text-lg">Filters</span>
              <button onClick={() => setMobileFilterOpen(false)} className="text-gray-400 hover:text-black text-2xl leading-none">×</button>
            </div>
            <FilterPanel />
          </div>
        </>
      )}

      {/* Newsletter */}
      <section className="bg-black rounded-3xl mx-4 sm:mx-10 mb-10 px-8 sm:px-14 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <h3 className="text-2xl sm:text-3xl font-black uppercase text-white leading-tight max-w-xs">
          Stay Upto Date About Our Latest Offers
        </h3>
        <div className="flex flex-col gap-3 w-full sm:w-auto">
          <div className="flex items-center bg-white rounded-full px-4 py-3 gap-2 w-full sm:w-72">
            <svg className="text-gray-400 shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <input type="email" placeholder="Enter your email address" className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full" />
          </div>
          <button className="bg-white text-black text-sm font-semibold rounded-full py-3 px-6 hover:bg-gray-100 transition-colors w-full sm:w-72">
            Subscribe to Newsletter
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 max-w-7xl mx-auto px-6 sm:px-10 pt-12 pb-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-10">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <p className="text-xl font-black tracking-tight text-black mb-3">WIBESTORE</p>
            <p className="text-xs text-gray-500 leading-relaxed max-w-[200px]">We have clothes that suits your style and which you're proud to wear. From women to men.</p>
            <div className="flex gap-3 mt-5">
              {[Twitter, Facebook, Instagram, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:border-black hover:text-black transition-colors">
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>
          {Object.entries({ COMPANY: ["About", "Features", "Works", "Career"], HELP: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"], FAQ: ["Account", "Manage Deliveries", "Orders", "Payments"], RESOURCES: ["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"] }).map(([title, links]) => (
            <div key={title}>
              <p className="text-xs font-bold tracking-widest text-black mb-4">{title}</p>
              <ul className="space-y-2.5">
                {links.map((link) => <li key={link}><a href="#" className="text-xs text-gray-500 hover:text-black transition-colors">{link}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">Wibestore © 2000-2025, All Rights Reserved</p>
          <div className="flex items-center gap-2">
            {["VISA", "MC", "PayPal", "⬡Pay", "GPay"].map((p) => (
              <span key={p} className="border border-gray-200 rounded px-2 py-1 text-[10px] font-semibold text-gray-500">{p}</span>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
