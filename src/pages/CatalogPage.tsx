import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { CategoryId } from '../types';

export const CatalogPage: React.FC = () => {
  const {
    products,
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    settings,
    setCurrentView,
    featureFlags
  } = useStore();

  const [priceSort, setPriceSort] = useState<'default' | 'asc' | 'desc'>('default');
  const [priceRange, setPriceRange] = useState<'all' | 'under-200' | '200-300' | 'over-300'>('all');

  // Filter products
  const filteredProducts = products.filter((p) => {
    if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchFlower = p.flowerTypes.some((f) => f.toLowerCase().includes(q));
      const matchDesc = p.description.toLowerCase().includes(q);
      if (!matchName && !matchFlower && !matchDesc) return false;
    }
    if (priceRange === 'under-200' && (p.price <= 0 || p.price >= 200000)) return false;
    if (priceRange === '200-300' && (p.price < 200000 || p.price > 300000)) return false;
    if (priceRange === 'over-300' && p.price <= 300000) return false;
    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (priceSort === 'asc') return a.price - b.price;
    if (priceSort === 'desc') return b.price - a.price;
    return 0;
  });

  const currentCat = categories.find((c) => c.id === selectedCategory);

  return (
    <div className="container px-2.5 sm:px-4 md:px-6 pt-2 sm:pt-3 pb-3 space-y-4 sm:space-y-6 animate-in fade-in duration-300">
      {/* Dynamic Breadcrumb & Title Hero: Thay đổi linh hoạt theo từng danh mục hoa đang chọn */}
      <div className="rounded-2xl sm:rounded-[32px] p-4 sm:p-8 md:p-10 bg-gradient-to-br from-emerald-50/95 via-white/95 to-rose-50/70 dark:from-[#0b1f1a]/95 dark:via-[#0f2621]/90 dark:to-[#081714]/95 border border-emerald-200/80 dark:border-emerald-400/20 shadow-lg relative overflow-hidden transition-all duration-300">
        {/* Background Floral Accents khi chọn danh mục cụ thể */}
        {currentCat && selectedCategory !== 'all' && (
          <>
            <img
              src={currentCat.bannerUrl || currentCat.imageUrl}
              alt={currentCat.name}
              className="absolute right-0 top-0 w-full sm:w-1/2 h-full object-cover opacity-25 filter blur-[0.4px] pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent sm:to-white/20 dark:from-[#0b1f1a] dark:via-[#0b1f1a]/90 dark:to-[#0b1f1a]/25 pointer-events-none" />
          </>
        )}

        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

        {/* 1. Breadcrumb: Sát gọn gần mép viền khung phía trên bên trái */}
        <div className="relative z-10 flex items-center justify-start gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-3 sm:mb-5">
          <button
            onClick={() => setCurrentView('store')}
            className="hover:underline flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors cursor-pointer"
          >
            <img src="/icons/icon-home-3d.png" alt="Trang chủ" className="w-4 h-4 object-contain" />
            <span>Trang chủ</span>
          </button>
          <span className="text-slate-300 dark:text-slate-600">/</span>
          {currentCat && selectedCategory !== 'all' ? (
            <>
              <button
                onClick={() => setSelectedCategory('all')}
                className="hover:underline text-slate-500 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors cursor-pointer"
              >
                Mẫu Hoa
              </button>
              <span className="text-slate-300 dark:text-slate-600">/</span>
              <span className="text-emerald-900 dark:text-emerald-200 font-bold">{currentCat.name}</span>
            </>
          ) : (
            <span className="text-emerald-900 dark:text-emerald-200 font-bold">Tất Cả Mẫu Hoa Nghệ Thuật</span>
          )}
        </div>

        {/* 2. Tiêu đề và mô tả danh mục linh hoạt */}
        <div className="relative z-10 space-y-3 max-w-4xl mx-auto text-center flex flex-col items-center">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-emerald-950 dark:text-white tracking-tight text-center leading-snug sm:leading-tight max-w-2xl mx-auto">
            {currentCat && selectedCategory !== 'all' ? currentCat.name : 'Bộ Sưu Tập Hoa Nghệ Thuật & Thiết Kế Hoa'}
          </h1>
          <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl text-center mx-auto">
            {currentCat && selectedCategory !== 'all'
              ? `${currentCat.description}. ${currentCat.tagline || ''}`
              : 'Tuyển chọn các thiết kế hoa tươi loại 1, hoa sáp thơm nghệ thuật & hoa lụa cao cấp bền đẹp. Thiết kế thủ công tinh tế, trao gửi trọn vẹn yêu thương và lời chúc tốt đẹp nhất.'}
          </p>

          {selectedCategory !== 'all' && (
            <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setSelectedCategory('all')}
                className="text-xs text-emerald-700 dark:text-emerald-300 hover:text-emerald-900 dark:hover:text-emerald-200 font-bold underline cursor-pointer"
              >
                Xem tất cả danh mục
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-panel p-4 rounded-3xl border border-emerald-200/60 dark:border-emerald-400/20 shadow-sm space-y-3 dark:bg-[#091815]/85">
        {/* Category Pills (Tự co giãn 2 hàng trên mobile/tablet, 0 scroll ngang) */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1 pb-2.5 px-0.5">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedCategory === 'all'
                ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20'
                : 'bg-white/80 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-900/40 hover:text-emerald-900 dark:hover:text-emerald-200 border border-slate-200/60 dark:border-white/15'
            }`}
          >
            <img src="/icons/clay/icon-catalog-flower-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
            <span>Tất Cả ({products.length})</span>
          </button>
          {categories
            .filter((cat) => cat.id !== 'all' && products.some((p) => p.categoryId === cat.id))
            .map((cat) => {
              const count = products.filter((p) => p.categoryId === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20'
                      : 'bg-white/80 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-900/40 hover:text-emerald-900 dark:hover:text-emerald-200 border border-slate-200/60 dark:border-white/15'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-200/60 dark:border-white/10">
          {/* Search box */}
          <div className="relative flex-1 max-w-md">
            <img src="/icons/2d-clean/icon-search-2d.webp" alt="" className="w-4 h-4 object-contain absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo tên hoa, loài hoa (hồng, baby, hướng dương...)"
              className="w-full pl-10 pr-4 py-2 rounded-xl text-xs bg-white/90 dark:bg-[#0d201c]/90 border border-slate-200 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 text-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400"
            />
          </div>

          {/* Filters & Sorting */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Price Range Filter */}
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as any)}
              className="py-2 px-3 rounded-xl text-xs bg-white/90 dark:bg-[#0d201c]/90 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="all">Khoảng giá: Tất cả</option>
              <option value="under-200">Dưới 200.000đ</option>
              <option value="200-300">200.000đ - 300.000đ</option>
              <option value="over-300">Trên 300.000đ</option>
            </select>

            {/* Price Sort */}
            <select
              value={priceSort}
              onChange={(e) => setPriceSort(e.target.value as any)}
              className="py-2 px-3 rounded-xl text-xs bg-white/90 dark:bg-[#0d201c]/90 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="default">Sắp xếp: Mặc định</option>
              <option value="asc">Giá: Thấp đến cao</option>
              <option value="desc">Giá: Cao đến thấp</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div>
        <div className="flex items-center justify-between pb-3">
          <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
            Hiển thị <span className="text-emerald-800 dark:text-emerald-300 font-extrabold">{sortedProducts.length}</span> mẫu hoa phù hợp
          </p>
          {(selectedCategory !== 'all' || searchQuery || priceRange !== 'all') && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setPriceRange('all');
                setPriceSort('default');
              }}
              className="text-xs text-rose-600 dark:text-rose-400 hover:underline font-semibold"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>

        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6 mob-odd-center mob-cols-2-md-3">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 glass-panel rounded-3xl border border-dashed border-slate-300 dark:border-white/20 dark:bg-[#091815]/85">
            <img src="/icons/clay/icon-catalog-flower-3d.webp" alt="Mẫu hoa" className="w-14 h-14 mx-auto mb-3 object-contain drop-shadow-xs" />
            <h3 className="font-bold text-base text-slate-700 dark:text-slate-100">Không tìm thấy mẫu hoa phù hợp</h3>
            <p className="text-xs text-slate-400 dark:text-slate-400 mt-1 max-w-sm mx-auto">
              Thử tìm kiếm với từ khóa khác hoặc {featureFlags.canUseCart ? 'liên hệ tiệm hoa' : 'liên hệ V&V Florielle'} để được tư vấn cắm hoa theo yêu cầu riêng!
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setPriceRange('all');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-md"
            >
              Xem tất cả mẫu hoa
            </button>
          </div>
        )}
      </div>

      {/* Custom Floral Banner CTA */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-emerald-50/75 via-white/90 to-teal-50/65 dark:from-[#0c221d]/90 dark:via-[#0e1f1b]/95 dark:to-[#0a1b17]/90 border border-emerald-100/90 dark:border-emerald-400/20 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">Bạn Cần Thiết Kế Mẫu Hoa Riêng Biệt?</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
            Florist tại V&amp;V Florielle nhận thiết kế hoa theo tông màu phong thủy, hoa khai trương doanh nghiệp, hoa cưới và sự kiện theo ngân sách của bạn.
          </p>
        </div>
        <a
          href={`https://zalo.me/${settings.hotline.replace(/[^0-9]/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2"
        >
          <img src="/icons/2d-clean/icon-phone-2d.webp" alt="" className="w-4 h-4 object-contain brightness-0 invert" />
          <span>Tư Vấn Zalo 24/7 ({settings.hotline})</span>
        </a>
      </div>
    </div>
  );
};
