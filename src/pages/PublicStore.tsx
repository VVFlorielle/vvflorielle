import React, { useState, Suspense } from 'react';
import { useStore } from '../context/StoreContext';
import { HeroBannerSection } from '../components/storefront/HeroBannerSection';
import { CategoryVisualGrid } from '../components/storefront/CategoryVisualGrid';
import { CategoryPillFilters } from '../components/storefront/CategoryPillFilters';
import { ProductsDisplayGrid } from '../components/storefront/ProductsDisplayGrid';
import { PromotionsTickerSection } from '../components/storefront/PromotionsTickerSection';
import { FloralBlogSection } from '../components/storefront/FloralBlogSection';
import { StoreCommitmentSection } from '../components/storefront/StoreCommitmentSection';
import { lazyRetry } from '../utils/lazyRetry';

const CustomerReviewsSection = lazyRetry(
  () => import('../components/storefront/CustomerReviewsSection').then((m) => ({ default: m.CustomerReviewsSection })),
  'reviews-florielle'
);

export const PublicStore: React.FC = () => {
  const {
    products,
    categories,
    selectedCategory,
    setSelectedCategory,
    navigateToCatalog,
    searchQuery,
    setSearchQuery,
    settings,
    heroConfig,
    promotions,
    articles,
    selectedArticle,
    setSelectedArticle,
    showToast,
    setCurrentView,
    featureFlags
  } = useStore();

  const [sortOption, setSortOption] = useState<'popular' | 'price-asc' | 'price-desc' | 'newest'>('popular');
  const [priceFilter, setPriceFilter] = useState<'all' | 'under-200' | '200-300' | 'over-300'>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const currentCategoryData = categories.find((c) => c.id === selectedCategory) || categories[0];

  // Filter products by category, search query, and price range
  const filteredProducts = products.filter((p) => {
    if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchFlower = p.flowerTypes?.some((f) => f.toLowerCase().includes(q));
      if (!matchName && !matchDesc && !matchFlower) return false;
    }
    if (priceFilter === 'under-200' && (p.price <= 0 || p.price >= 200000)) return false;
    if (priceFilter === '200-300' && (p.price < 200000 || p.price > 300000)) return false;
    if (priceFilter === 'over-300' && p.price <= 300000) return false;
    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'price-asc') return a.price - b.price;
    if (sortOption === 'price-desc') return b.price - a.price;
    if (sortOption === 'newest') return (b.tag?.includes('Mới') ? 1 : 0) - (a.tag?.includes('Mới') ? 1 : 0);
    return (b.rating || 0) - (a.rating || 0);
  });

  const homepageProducts = selectedCategory === 'all' ? sortedProducts.slice(0, 8) : sortedProducts.slice(0, 9);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    showToast(`Đã sao chép mã ${code}!`, 'success');
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const handleScrollToCategories = () => {
    const el = document.getElementById('categories-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-12 sm:space-y-16 pb-12">
      {/* 1. Hero Banner */}
      <HeroBannerSection
        heroConfig={heroConfig}
        settings={settings}
        onExploreClick={handleScrollToCategories}
      />

      {/* 2. Visual Category Grid */}
      <CategoryVisualGrid
        categories={categories}
        products={products}
        onSelectCategory={(catId) => {
          setSelectedCategory(catId);
          handleScrollToCategories();
        }}
      />

      {/* 3. Category Filter & Search Bar */}
      <CategoryPillFilters
        categories={categories.filter((c) => products.some((p) => p.categoryId === c.id))}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        priceFilter={priceFilter}
        setPriceFilter={setPriceFilter}
        sortOption={sortOption}
        setSortOption={setSortOption}
        currentCategoryName={currentCategoryData?.name || 'Mẫu Hoa'}
        displayedCount={homepageProducts.length}
        totalFilteredCount={sortedProducts.length}
      />

      {/* 4. Products Grid */}
      <ProductsDisplayGrid
        products={homepageProducts}
        totalSortedCount={sortedProducts.length}
        onViewAllCatalog={() => {
          navigateToCatalog('all');
        }}
        onResetFilters={() => {
          setSelectedCategory('all');
          setSearchQuery('');
          setPriceFilter('all');
        }}
      />

      {/* 5. Promotions Section */}
      {(featureFlags.canUseFlashSale || featureFlags.canUseVouchers) && (
      <PromotionsTickerSection
        promotions={promotions}
        onCopyCode={handleCopyCode}
        copiedCode={copiedCode}
      />
      )}

      {/* 6. Customer Reviews & Star Ratings Showcase (Chỉ hiển thị ở Chế Độ Bán Hàng Đầy Đủ) */}
      {featureFlags.canUseCart && (
        <Suspense fallback={null}>
          <CustomerReviewsSection />
        </Suspense>
      )}

      {/* 7. Blog & Care Articles */}
      <FloralBlogSection
        articles={articles}
        selectedArticle={selectedArticle}
        setSelectedArticle={setSelectedArticle}
      />

      {/* 8. Store Commitment & Service Promise */}
      <StoreCommitmentSection />
    </div>
  );
};
