import React from 'react';
import { FlowerCategory, FlowerProduct, CategoryId } from '../../types';

interface CategoryVisualGridProps {
  categories: FlowerCategory[];
  products: FlowerProduct[];
  onSelectCategory: (catId: CategoryId) => void;
}

export const CategoryVisualGrid: React.FC<CategoryVisualGridProps> = ({
  categories,
  products,
  onSelectCategory
}) => {
  return (
    <section className="container">
      <div className="glass-panel p-4 sm:p-6 md:p-8 bg-gradient-to-br from-emerald-50/70 via-white/85 to-teal-50/60 dark:from-[#161b22]/65 dark:via-[#1a2029]/60 dark:to-[#13181f]/70 rounded-[28px] sm:rounded-[34px] border border-emerald-100/85 dark:border-white/15 dark:shadow-[0_22px_55px_-15px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.20)] space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <img src="/icons/clay/icon-catalog-flower-3d.webp" alt="Danh mục hoa" className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0" />
            <span>Kệ Trưng Bày</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Tuyển chọn theo từng sự kiện ý nghĩa, thiết kế sang trọng &amp; hoa tươi mới mỗi ngày
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3.5 max-w-4xl mx-auto mob-odd-center mob-cols-2-md-3">
        {categories.filter((c) => c.id !== 'all' && products.some((p) => p.categoryId === c.id)).map((cat) => {
          const count = products.filter((p) => p.categoryId === cat.id).length;
          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="glass-card rounded-[24px] overflow-hidden bg-white/95 dark:bg-[#262e38]/80 border border-emerald-100/80 dark:border-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_28px_rgba(0,0,0,0.42)] p-2 cursor-pointer group hover:scale-[1.03] hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-[#161b22] shadow-inner">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-2 right-2 bg-slate-900/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {count} mẫu
                </div>
              </div>

              <div className="p-2 pt-2.5 text-center">
                <h3 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                  {cat.tagline || cat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
};
