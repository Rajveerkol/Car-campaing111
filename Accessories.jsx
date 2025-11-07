import React, { useState, useEffect } from 'react';
import { accessories } from '../assets/assets'; // Directly import accessories
import { assets } from '../assets/assets'; // Import assets for the icon

const Accessories = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [filterAccessories, setFilterAccessories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]); // State to track selected categories

  // Scroll to the top of the page when the component is mounted
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Function to shuffle an array
  const shuffleArray = (array) => {
    return array
      .map((item) => ({ ...item, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map((item) => {
        const { sort, ...rest } = item; // Remove the temporary `sort` property
        return rest;
      });
  };

  useEffect(() => {
    // Shuffle accessories on initial load
    const shuffledAccessories = shuffleArray(accessories);

    // Filter accessories based on selected categories
    if (selectedCategories.length > 0) {
      setFilterAccessories(
        shuffledAccessories.filter((item) =>
          selectedCategories.includes(item.category)
        )
      );
    } else {
      setFilterAccessories(shuffledAccessories); // Show all shuffled accessories if no category is selected
    }
  }, [selectedCategories]);

  const handleCategoryChange = (category) => {
    // Toggle category selection
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((cat) => cat !== category) // Remove category if already selected
        : [...prev, category] // Add category if not selected
    );
  };

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      {/* Filters Section */}
      <div className="min-w-60">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 text-xl flex items-center cursor-pointer gap-2"
        >
          FILTERS
          <img
            className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`}
            src={assets.right_button_icon} // Use the right_button_icon from assets
            alt="Toggle Filters"
          />
        </p>
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${
            showFilter ? '' : 'hidden'
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            {['Kitchen', 'Camping', 'Electricity', 'Camera'].map((category) => (
              <p key={category} className="flex gap-2">
                <input
                  className="w-3"
                  type="checkbox"
                  value={category}
                  onChange={() => handleCategoryChange(category)}
                />
                {category}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Accessories Grid */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <h1>ALL ACCESSORIES</h1>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 gap-y-6">
          {filterAccessories.map((item, index) => (
            <div key={index} className="border p-4 rounded-lg">
              <a href={item.image[0]} target="_blank" rel="noopener noreferrer">
                <img
                  src={item.image[0]}
                  alt={item.name}
                  className="w-full h-100 w-100 object-cover rounded-md"
                />
              </a>
              <h3 className="text-lg font-bold mt-2">{item.name}</h3>
              <p className="text-sm text-gray-600">{item.description}</p>
              <a
                href={item.productLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 underline mt-2 block"
              >
                View Product
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Accessories;