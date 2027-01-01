import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FlowerProduct } from '../../types';
import { ProductCard } from '../ProductCard';

interface ProductsDisplayGridProps {
  products: FlowerProduct[];
  totalSortedCount: number;
  onViewAllCatalog: () => void;
  onResetFilters: () => void;
}

export const ProductsDisplayGrid: React.FC<ProductsDisplayGridProps> = ({
  products,
  totalSortedCount,
  onViewAllCatalog,
  onResetFilters
}) => {
  return (
    <section className="container px-2.5 sm:px-4 md:px-6">
      <div className="glass-panel p-3 sm:p-5 md:p-6 bg-gradient-to-br from-emerald-50/65 via-white/85 to-teal-50/55 dark:from-[#161b22]/65 dark:via-[#1a2029]/60 dark:to-[#13181f]/70 rounded-[28px] sm:rounded-[34px] border border-emerald-100/85 dark:border-white/15 dark:shadow-[0_22px_55px_-15px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.20)]">
      {totalSortedCount === 0 ? (
        <div className="p-8 sm:p-12 text-center text-slate-500 dark:text-slate-300 space-y-3 rounded-2xl bg-white/90 dark:bg-[#262e38]/80 border border-emerald-100/80 dark:border-white/15">
          <p className="text-xs sm:text-sm">Không tìm thấy mẫu hoa phù hợp với tiêu chí lọc của bạn.</p>
          <button
            onClick={onResetFilters}
            className="btn-secondary text-xs py-2 px-4 rounded-xl cursor-pointer"
          >
            Đặt Lại Bộ Lọc
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6 mob-odd-center mob-cols-2-md-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Button to view all catalog when more than 8 products (Đồng bộ theo màu Branding) */}
          {totalSortedCount > 8 && (
            <div className="text-center pt-8 pb-2">
              <button
                type="button"
                onClick={onViewAllCatalog}
                className="btn-view-all-flowers inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-95"
                style={{
                  background: 'linear-gradient(135deg, var(--primary-color, #059669) 0%, var(--primary-hover, #047857) 100%)',
                  boxShadow: '0 6px 20px var(--primary-glow, rgba(16, 185, 129, 0.25))'
                }}
              >
                <span>Xem Tất Cả Mẫu Hoa</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      )}
      </div>
    </section>
  );
};
