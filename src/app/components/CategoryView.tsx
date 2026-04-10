"use client";

import { useState, useMemo, useEffect } from "react";
import { Star, ChevronRight, ChevronDown, ChevronUp, SlidersHorizontal, ArrowLeft, ArrowRight, Twitter, Facebook, Instagram, Github } from "lucide-react";
import { useCart } from "./CartContext";
import { Link } from "@/i18n/navigation";

// ─── Tipler ────────────────────────────────────────────────────────────────

export interface Product {
  id: number | string;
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
      color: product.colors[0],
      size: product.sizes[0]
    });
  };

  return (
    <div className="group cursor-pointer">
      <Link href={`/product/${product.id}`} className="block">
        <div className="bg-[#F2F0F1] rounded-2xl overflow-hidden aspect-[3/4] mb-3 relative">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          {product.discount && (
            <span className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-{product.discount}%</span>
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

// ─── Ana Görünüm Bileşeni ───────────────────────────────────────────────────

export default function CategoryView({ style }: { style: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Filtre state
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedDressStyle, setSelectedDressStyle] = useState<string | null>(style);

  // Aktif filtre
  const [appliedFilters, setAppliedFilters] = useState({
    category: null as string | null,
    priceRange: [0, 500] as [number, number],
    colors: [] as string[],
    sizes: [] as string[],
    dressStyle: style as string | null,
  });

  const [sortBy, setSortBy] = useState("Most Popular");
  const [sortOpen, setSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("https://fakestoreapiserver.reactbd.org/api/products");
        const json = await response.json();
        const data = json.data || json;

        const all = data.map((p: any, i: number) => ({
          id: p._id || p.id,
          name: p.title,
          rating: p.rating || 4.5,
          reviews: Math.floor(Math.random() * 100) + 10,
          price: Math.floor(p.price),
          oldPrice: p.oldPrice ? Math.floor(p.oldPrice) : undefined,
          discount: p.oldPrice ? Math.floor(((p.oldPrice - p.price) / p.oldPrice) * 100) : undefined,
          image: p.image,
          colors: ["black", "white", "blue"],
          sizes: ["Small", "Medium", "Large"],
          category: p.category || "Apparel",
          dressStyle: i % 4 === 0 ? "Casual" : i % 4 === 1 ? "Formal" : i % 4 === 2 ? "Party" : "Gym",
        }));

        setProducts(all);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const toggleColor = (c: string) => setSelectedColors((prev) => prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]);
  const toggleSize = (s: string) => setSelectedSizes((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const applyFilters = () => {
    setAppliedFilters({ category: selectedCategory, priceRange, colors: selectedColors, sizes: selectedSizes, dressStyle: selectedDressStyle });
    setCurrentPage(1);
    setMobileFilterOpen(false);
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (appliedFilters.category && !p.category.toLowerCase().includes(appliedFilters.category.toLowerCase())) return false;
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
  }, [products, appliedFilters, sortBy]);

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
            {DRESS_STYLES.map((styleItem) => (
              <li key={styleItem}>
                <button
                  onClick={() => setSelectedDressStyle(selectedDressStyle === styleItem ? null : styleItem)}
                  className={`flex items-center justify-between w-full text-sm py-0.5 ${selectedDressStyle === styleItem ? "font-bold text-black" : "text-gray-600 hover:text-black"}`}
                >
                  {styleItem}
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
          <span className="text-gray-900 font-medium">{style}</span>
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
                <h1 className="text-2xl font-black tracking-tight text-gray-900 uppercase">{style}</h1>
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
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 animate-pulse">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-gray-100 rounded-2xl aspect-[3/4]" />
                ))}
              </div>
            ) : paginated.length === 0 ? (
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
    </main>
  );
}
