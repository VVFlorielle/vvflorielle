import React, { useState, useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { BlogArticle } from '../../types';
import { PeachBlossomTag } from '../PeachBlossomTag';

interface FloralBlogSectionProps {
  articles: BlogArticle[];
  selectedArticle: BlogArticle | null;
  setSelectedArticle: (art: BlogArticle | null) => void;
}

export const FloralBlogSection: React.FC<FloralBlogSectionProps> = ({
  articles,
  selectedArticle,
  setSelectedArticle
}) => {
  // Mobile rotating hero article index (xoay tua mỗi 20 giây như khung tin tức)
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  useEffect(() => {
    if (articles.length <= 1) return;
    const interval = setInterval(() => {
      setActiveHeroIndex((prev) => (prev + 1) % articles.length);
    }, 20000);
    return () => clearInterval(interval);
  }, [articles.length]);

  const heroArticle = articles[activeHeroIndex] || articles[0];
  const compactArticles = articles.filter((_, idx) => idx !== activeHeroIndex).slice(0, 4);

  return (
    <>
      <section className="container">
        <div className="glass-panel p-4 sm:p-6 md:p-8 bg-gradient-to-br from-emerald-50/70 via-white/85 to-teal-50/60 dark:from-[#161b22]/65 dark:via-[#1a2029]/60 dark:to-[#13181f]/70 rounded-[28px] sm:rounded-[34px] border border-emerald-100/85 dark:border-white/15 dark:shadow-[0_22px_55px_-15px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.20)] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
              <img src="/icons/clay/icon-book-open-3d.webp" alt="Cẩm nang" className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0" />
              <span>Cẩm Nang &amp; Ý Nghĩa Hoa Tươi</span>
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Kinh nghiệm chăm hoa, ý nghĩa các loài hoa và nghệ thuật tặng hoa tinh tế
            </p>
          </div>
        </div>

        {/* ========================================================
            1. MOBILE LAYOUT (< md): WIDGET TIN TỨC CHUẨN
            1 bài to nổi bật tự xoay tua mỗi 20s + 4 bài nhỏ xếp 2 cột
           ======================================================== */}
        <div className="md:hidden space-y-3">
          {/* A. 1 Bài to nổi bật tự xoay tua 20s */}
          {heroArticle && (
            <div
              onClick={() => setSelectedArticle(heroArticle)}
              className="glass-card rounded-[24px] overflow-hidden border border-emerald-200/90 dark:border-white/15 shadow-sm active:scale-98 transition-all cursor-pointer bg-white/95 dark:bg-[#262e38]/80"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                <img
                  src={heroArticle.imageUrl}
                  alt={heroArticle.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                <div className="absolute top-2.5 left-2.5 z-10">
                  <PeachBlossomTag tag={heroArticle.category} size="sm" />
                </div>

                {/* Dots indicator for auto-rotating */}
                <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-black/40 backdrop-blur-xs px-2 py-1 rounded-full">
                  <span className="text-[9px] text-white font-bold">Tin {activeHeroIndex + 1}/{articles.length}</span>
                </div>

                <div className="absolute bottom-2.5 inset-x-3 text-white space-y-1">
                  <div className="flex items-center gap-2 text-[10px] text-emerald-200 font-medium">
                    <img src="/icons/2d-clean/icon-clock-2d.webp" alt="" className="w-3 h-3 object-contain" />
                    <span>{heroArticle.readTime}</span>
                    <span>• {heroArticle.publishedAt}</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-white line-clamp-2 leading-snug drop-shadow-sm">
                    {heroArticle.title}
                  </h4>
                </div>
              </div>
            </div>
          )}

          {/* B. 4 bài nhỏ xếp 2 cột mini gọn gàng */}
          <div className="grid grid-cols-2 gap-2 mob-odd-center mob-cols-2">
            {compactArticles.map((art) => (
              <div
                key={art.id}
                onClick={() => setSelectedArticle(art)}
                className="glass-card p-2 rounded-2xl border border-slate-200/80 dark:border-white/15 bg-white/90 dark:bg-[#262e38]/80 active:scale-95 transition-all cursor-pointer flex flex-col justify-between space-y-1.5"
              >
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-[#161b22]">
                  <img
                    src={art.imageUrl}
                    alt={art.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-1.5 left-1.5 z-10 scale-90 origin-top-left">
                    <PeachBlossomTag tag={art.category} size="sm" />
                  </div>
                </div>
                <div className="space-y-1">
                  <h5 className="font-bold text-[11.5px] text-slate-800 dark:text-white line-clamp-2 leading-tight">
                    {art.title}
                  </h5>
                  <div className="flex items-center text-[9.5px] text-slate-400 gap-1">
                    <img src="/icons/2d-clean/icon-clock-2d.webp" alt="" className="w-3 h-3 object-contain" />
                    <span>{art.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================
            2. DESKTOP LAYOUT (>= md): LƯỚI 3 CỘT RỘNG RÃI
           ======================================================== */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {articles.map((art) => (
            <div
              key={art.id}
              onClick={() => setSelectedArticle(art)}
              className="glass-card rounded-[24px] overflow-hidden bg-white/95 dark:bg-[#262e38]/80 border border-emerald-100/80 dark:border-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_28px_rgba(0,0,0,0.42)] cursor-pointer group hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-[#161b22]">
                <img
                  src={art.imageUrl}
                  alt={art.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 z-10">
                  <PeachBlossomTag tag={art.category} size="md" />
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <img src="/icons/2d-clean/icon-clock-2d.webp" alt="" className="w-3 h-3 object-contain" />
                    <span>{art.readTime}</span>
                    <span>• {art.publishedAt}</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors leading-snug">
                    {art.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-300 line-clamp-2 leading-relaxed">
                    {art.summary}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex items-center text-xs font-semibold text-emerald-700 dark:text-emerald-300 gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Đọc tiếp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* Selected Article Reading Modal */}
      {selectedArticle && (
        <div
          className="glass-overlay z-[100000] flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="glass-modal-content max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <PeachBlossomTag tag={selectedArticle.category} size="md" />
              <button
                onClick={() => setSelectedArticle(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900">{selectedArticle.title}</h2>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span>{selectedArticle.publishedAt}</span>
                <span>• {selectedArticle.readTime}</span>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden aspect-[16/9] w-full">
              <img
                src={selectedArticle.imageUrl}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-xs text-slate-600 leading-relaxed whitespace-pre-line space-y-3">
              {selectedArticle.content}
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="btn-primary text-xs py-2 px-5 rounded-xl cursor-pointer"
              >
                Đóng bài viết
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
