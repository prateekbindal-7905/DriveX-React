// src/components/CarFilters/CarFilters.tsx
// Reusable Filter Sidebar Component
// Demonstrates "Lifting State Up": Filter state lives in the parent (Cars.tsx)
// and is passed down via Props along with event handler callbacks.

import React from 'react';
import './CarFilters.css';

interface CarFiltersProps {
  searchQuery: string;
  selectedBrand: string;
  selectedType: string;
  selectedBudget: string;
  selectedPrice: string;
  availableBrands: string[];
  onSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBrandChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  onTypeChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  onBudgetChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  onPriceChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  onResetFilters: () => void;
}

function CarFilters({
  searchQuery,
  selectedBrand,
  selectedType,
  selectedBudget,
  selectedPrice,
  availableBrands,
  onSearchChange,
  onBrandChange,
  onTypeChange,
  onBudgetChange,
  onPriceChange,
  onResetFilters,
}: CarFiltersProps) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedBrand !== 'all' ||
    selectedType !== 'all' ||
    selectedBudget !== 'all' ||
    selectedPrice !== 'all';

  return (
    <aside className="filters-sidebar slide-in-right delay-100">
      <h3 className="filters-title">
        <i className="fa-solid fa-filter text-primary"></i> Filters &amp; Search
      </h3>

      {/* Controlled Search Bar Input */}
      <div className="form-group">
        <label className="form-label" htmlFor="carSearch">Search Vehicle</label>
        <input
          type="text"
          id="carSearch"
          className="form-control"
          placeholder="e.g. Swift, Creta, BMW..."
          value={searchQuery}
          onChange={onSearchChange}
        />
      </div>

      {/* Controlled Category / Car Type Select */}
      <div className="form-group">
        <label className="form-label" htmlFor="filterType">Category</label>
        <select
          className="form-control"
          id="filterType"
          value={selectedType}
          onChange={onTypeChange}
        >
          <option value="all">All Categories</option>
          <option value="budget">Budget</option>
          <option value="sedan">Sedan</option>
          <option value="suv">SUV</option>
          <option value="electric">Electric</option>
          <option value="luxury">Luxury</option>
          <option value="sports">Sports</option>
        </select>
      </div>

      {/* Controlled Budget Range Select */}
      <div className="form-group">
        <label className="form-label" htmlFor="filterBudget">Daily Budget</label>
        <select
          className="form-control"
          id="filterBudget"
          value={selectedBudget}
          onChange={onBudgetChange}
        >
          <option value="all">Any Budget</option>
          <option value="under60">Affordable (Under $60/day)</option>
          <option value="mid">Mid-Range ($60 - $130/day)</option>
          <option value="premium">Premium ($130+/day)</option>
        </select>
      </div>

      {/* Controlled Brand Select */}
      <div className="form-group">
        <label className="form-label" htmlFor="filterBrand">Brand</label>
        <select
          className="form-control"
          id="filterBrand"
          value={selectedBrand}
          onChange={onBrandChange}
        >
          <option value="all">All Brands</option>
          {availableBrands.map((brand) => (
            <option key={brand} value={brand.toLowerCase()}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      {/* Controlled Price Sort Select */}
      <div className="form-group" style={{ marginBottom: hasActiveFilters ? '1rem' : 0 }}>
        <label className="form-label" htmlFor="filterPrice">Sort by Price</label>
        <select
          className="form-control"
          id="filterPrice"
          value={selectedPrice}
          onChange={onPriceChange}
        >
          <option value="all">Recommended (All Tiers)</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          className="btn btn-outline"
          style={{ width: '100%', padding: '0.55rem 1rem', fontSize: '0.875rem' }}
          onClick={onResetFilters}
        >
          Reset Filters
        </button>
      )}
    </aside>
  );
}

export default CarFilters;
