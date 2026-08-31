import React, { useState } from 'react';
import { Filter, SlidersHorizontal, ArrowUpDown, Check, RefreshCw, X } from 'lucide-react';
import { CategoryId, FilterState } from '../types';
import { CATEGORIES } from '../data/products';

interface CategoryFilterProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  totalProductsCount: number;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  filters,
  setFilters,
  totalProductsCount,
}) => {
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const handleCategoryChange = (catId: CategoryId) => {
    setFilters(prev => ({ ...prev, category: catId }));
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters(prev => ({ ...prev, sortBy: e.target.value as FilterState['sortBy'] }));
  };

  const resetFilters = () => {
    setFilters({
      category: 'all',
      searchQuery: '',
      priceMax: 5000,
      minRating: 0,
      codOnly: false,
      sortBy: 'popular',
    });
  };

  const hasActiveFilters = 
    filters.category !== 'all' || 
    filters.searchQuery !== '' || 
    filters.priceMax < 5000 || 
    filters.minRating > 0 || 
    filters.codOnly;

  return (
    <div id="products-section" className="pt-10 pb-6">
      
      {/* Category Pill Navigation */}
      <div className="flex items-center justify-between gap-4 mb-6 pb-2 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-2">
          {CATEGORIES.map(cat => {
            const isActive = filters.category === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap shadow-2xs ${
                  isActive
                    ? 'bg-slate-900 text-amber-300 shadow-md shadow-slate-900/10 scale-105'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Toolbar: Count, Filter Drawer Toggle, Sort Dropdown */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs mb-8">
        
        {/* Results Counter & Search Tag Indicator */}
        <div className="flex items-center gap-3">
          <h2 className="font-display font-bold text-slate-900 text-lg sm:text-xl">
            {filters.category === 'all' 
              ? 'All Hot Deals' 
              : CATEGORIES.find(c => c.id === filters.category)?.name}
          </h2>
          <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-full">
            {totalProductsCount} {totalProductsCount === 1 ? 'Item' : 'Items'}
          </span>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 underline cursor-pointer ml-2"
            >
              <RefreshCw className="w-3 h-3" /> Reset
            </button>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3 ml-auto">
          
          {/* Sort Dropdown */}
          <div className="relative inline-flex items-center">
            <ArrowUpDown className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <select
              value={filters.sortBy}
              onChange={handleSortChange}
              className="bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm rounded-xl pl-9 pr-8 py-2 border border-slate-200 focus:outline-hidden focus:border-orange-500 cursor-pointer appearance-none"
            >
              <option value="popular">Sort: Most Popular</option>
              <option value="price-low">Sort: Price (Low to High)</option>
              <option value="price-high">Sort: Price (High to Low)</option>
              <option value="rating">Sort: Customer Rating</option>
              <option value="discount">Sort: Highest Discount</option>
            </select>
          </div>

          {/* Advanced Filter Button */}
          <button
            onClick={() => setFilterDrawerOpen(!filterDrawerOpen)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
              filterDrawerOpen
                ? 'bg-orange-500 text-white border-orange-600'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden xs:inline">Filters</span>
          </button>
        </div>

      </div>

      {/* Advanced Filter Expansion Panel */}
      {filterDrawerOpen && (
        <div className="bg-slate-900 text-white p-5 rounded-2xl mb-8 animate-slide-down border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
            <h3 className="font-bold text-base text-amber-300 flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filter Catalog
            </h3>
            <button 
              onClick={() => setFilterDrawerOpen(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            
            {/* Price Filter Slider */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Max Price: <strong className="text-white">₹{filters.priceMax}</strong>
              </label>
              <input
                type="range"
                min="300"
                max="5000"
                step="100"
                value={filters.priceMax}
                onChange={e => setFilters(prev => ({ ...prev, priceMax: Number(e.target.value) }))}
                className="w-full accent-orange-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>₹300</span>
                <span>₹5,000</span>
              </div>
            </div>

            {/* Min Rating Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Minimum Rating
              </label>
              <div className="flex gap-1">
                {[0, 4.0, 4.5, 4.8].map(rating => (
                  <button
                    key={rating}
                    onClick={() => setFilters(prev => ({ ...prev, minRating: rating }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      filters.minRating === rating
                        ? 'bg-amber-400 text-slate-900 border-amber-400'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    {rating === 0 ? 'All' : `${rating}★+`}
                  </button>
                ))}
              </div>
            </div>

            {/* Cash on Delivery Filter */}
            <div className="flex items-center">
              <label 
                onClick={() => setFilters(prev => ({ ...prev, codOnly: !prev.codOnly }))}
                className="flex items-center gap-3 cursor-pointer select-none bg-slate-800 p-3 rounded-xl border border-slate-700 w-full"
              >
                <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                  filters.codOnly ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-500'
                }`}>
                  {filters.codOnly && <Check className="w-3.5 h-3.5" />}
                </div>
                <div className="text-xs">
                  <span className="font-bold text-white block">Cash on Delivery Only</span>
                  <span className="text-slate-400">Show items with COD option</span>
                </div>
              </label>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
