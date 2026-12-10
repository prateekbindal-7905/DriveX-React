// src/components/Cars/Cars.tsx
import React, { useState, useEffect } from 'react';
import { Car } from '../../services/carService';
import { useCars } from '../../hooks/useCars';
import CarCard from '../CarCard/CarCard';
import CarFilters from '../CarFilters/CarFilters';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Cars.css';

const CATEGORY_TABS = [
  { label: 'All Vehicles', value: 'all' },
  { label: 'Budget', value: 'budget' },
  { label: 'Sedan', value: 'sedan' },
  { label: 'SUV', value: 'suv' },
  { label: 'Luxury', value: 'luxury' },
  { label: 'Electric', value: 'electric' },
  { label: 'Sports', value: 'sports' },
];

// Functional Component for Cars Listing Page
// Demonstrates "Lifting State Up": Filter state is kept here in the parent component (Cars)
// and shared between CarFilters (child) and the CarCard list (children).
function Cars() {
  // Custom Hook 1: Set browser title
  useDocumentTitle('DriveX | Our Fleet');

  // Custom Hook 2: Fetch cars using useEffect with loading and error states
  const { cars: allCars, isLoading, errorMessage } = useCars();

  // Filtered cars currently displayed on screen
  const [displayedCars, setDisplayedCars] = useState<Car[]>([]);

  // Lifted State: Search & filter values managed by parent Cars component
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedBudget, setSelectedBudget] = useState<string>('all');
  const [selectedPrice, setSelectedPrice] = useState<string>('all');

  // Collect sorted unique brand names for the Brand dropdown
  const brandSet: string[] = [];
  for (let i = 0; i < allCars.length; i++) {
    if (!brandSet.includes(allCars[i].brand)) {
      brandSet.push(allCars[i].brand);
    }
  }
  brandSet.sort();

  // useEffect: Filter and search whenever search, filter options, or fetched cars change
  useEffect(() => {
    let result = [...allCars];

    // Search filter: check car name, brand, or category
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter((car) => {
        const matchesName = car.name.toLowerCase().includes(query);
        const matchesBrand = car.brand.toLowerCase().includes(query);
        const matchesType = car.type.toLowerCase().includes(query);
        return matchesName || matchesBrand || matchesType;
      });
    }

    // Brand filter
    if (selectedBrand !== 'all') {
      result = result.filter((car) => {
        return car.brand.toLowerCase() === selectedBrand.toLowerCase();
      });
    }

    // Car category / type filter
    if (selectedType !== 'all') {
      result = result.filter((car) => {
        return car.type.toLowerCase() === selectedType.toLowerCase();
      });
    }

    // Daily budget range filter
    if (selectedBudget === 'under60') {
      result = result.filter((car) => car.pricePerDay < 60);
    } else if (selectedBudget === 'mid') {
      result = result.filter((car) => car.pricePerDay >= 60 && car.pricePerDay <= 130);
    } else if (selectedBudget === 'premium') {
      result = result.filter((car) => car.pricePerDay > 130);
    }

    // Price sorting using simple if/else
    if (selectedPrice === 'low') {
      result.sort((carA, carB) => carA.pricePerDay - carB.pricePerDay);
    } else if (selectedPrice === 'high') {
      result.sort((carA, carB) => carB.pricePerDay - carA.pricePerDay);
    }

    setDisplayedCars(result);
  }, [searchQuery, selectedBrand, selectedType, selectedBudget, selectedPrice, allCars]);

  // Separate Event Handlers passed down as Props to CarFilters
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleBrandChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedBrand(event.target.value);
  };

  const handleTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedType(event.target.value);
  };

  const handleBudgetChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedBudget(event.target.value);
  };

  const handlePriceChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedPrice(event.target.value);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedBrand('all');
    setSelectedType('all');
    setSelectedBudget('all');
    setSelectedPrice('all');
  };

  return (
    <div className="cars-page">
      {/* Page Header + Quick Category Filter Pills */}
      <section className="section cars-page-header">
        <div className="container text-center fade-in">
          <h1 className="section-title">Our <span className="text-primary">Fleet</span></h1>
          <p className="section-subtitle" style={{ marginBottom: '1rem' }}>
            From affordable daily hatchbacks and sedans to rugged SUVs and luxury rides.
          </p>

          <div className="cars-category-tabs">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                className={`cars-category-pill ${selectedType === tab.value ? 'active' : ''}`}
                onClick={() => setSelectedType(tab.value)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Section */}
      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div className="cars-layout">
            {/* Child Component receiving lifted state & callbacks via Props */}
            <CarFilters
              searchQuery={searchQuery}
              selectedBrand={selectedBrand}
              selectedType={selectedType}
              selectedBudget={selectedBudget}
              selectedPrice={selectedPrice}
              availableBrands={brandSet}
              onSearchChange={handleSearchChange}
              onBrandChange={handleBrandChange}
              onTypeChange={handleTypeChange}
              onBudgetChange={handleBudgetChange}
              onPriceChange={handlePriceChange}
              onResetFilters={handleResetFilters}
            />

            {/* Cars Grid */}
            <main>
              {!isLoading && !errorMessage && (
                <div className="cars-results-meta">
                  <span>Showing <strong>{displayedCars.length}</strong> of {allCars.length} vehicles</span>
                </div>
              )}

              {/* Conditional Rendering: Loading state */}
              {isLoading && (
                <div className="text-center" style={{ padding: '3rem', color: 'var(--color-text-muted)' }}>
                  <h3>Loading vehicles...</h3>
                </div>
              )}

              {/* Conditional Rendering: Error message */}
              {errorMessage && (
                <div className="text-center" style={{ padding: '3rem', color: '#ef4444' }}>
                  <h3>{errorMessage}</h3>
                </div>
              )}

              {/* Conditional Rendering: Cars list or Empty message */}
              {!isLoading && !errorMessage && (
                <div className="grid grid-cols-2 gap-lg" id="carsGrid">
                  {displayedCars.length === 0 ? (
                    <div className="no-cars-msg">
                      No cars match your search and filter criteria.
                    </div>
                  ) : (
                    displayedCars.map((car, index) => (
                      <CarCard key={car.id} car={car} index={index} />
                    ))
                  )}
                </div>
              )}
            </main>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Cars;
