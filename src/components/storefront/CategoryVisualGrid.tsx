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
      <div className="flex items-center justify-between pb-4">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-emerald-100/85 via-white/80 to-rose-50/75 flex items-center justify-center shrink-0 border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(5,150,105,0.12)]">
              <img src="/icons/2d/icon-catalog-flower-2d.webp" alt="Danh mục hoa" className="w-5 h-5 sm:w-6 sm:h-6 object-contain" />
            </span>
            <span>Danh Mục Hoa Tươi Nghệ Thuật</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Tuyển chọn theo từng sự kiện ý nghĩa, thiết kế sang trọng &amp; hoa tươi mới mỗi ngày
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3.5 max-w-4xl mx-auto">
        {categories.filter((c) => c.id !== 'all' && products.some((p) => p.categoryId === c.id)).map((cat) => {
          const count = products.filter((p) => p.categoryId === cat.id).length;
          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="glass-card rounded-[24px] overflow-hidden border border-white/80 p-2 cursor-pointer group hover:scale-[1.03] hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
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
                <h3 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-emerald-700 transition-colors">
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
    </section>
  );
};
