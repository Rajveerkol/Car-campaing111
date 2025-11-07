import React, { useState, useEffect } from 'react';
import { videos, assets } from '../assets/assets'; // Import the videos array

const Videos = () => {
  const [showFilter, setShowFilter] = useState(false); // State to toggle filter visibility
  const [selectedCategories, setSelectedCategories] = useState([]); // State to track selected categories
  const [selectedSubCategories, setSelectedSubCategories] = useState([]); // State to track selected subcategories
  const [shuffledVideos, setShuffledVideos] = useState([]); // State to store shuffled videos
  const [filteredVideos, setFilteredVideos] = useState([]); // State to store filtered videos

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

  // Function to extract YouTube video ID and construct thumbnail URL
  const getYouTubeThumbnail = (url) => {
    const videoId = url.split('v=')[1]?.split('&')[0]; // Extract video ID from URL
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`; // Construct thumbnail URL
  };

  useEffect(() => {
    // Shuffle videos only once when the component is mounted
    const shuffled = shuffleArray(videos);
    setShuffledVideos(shuffled);
    setFilteredVideos(shuffled); // Initially show all videos
  }, []);

  useEffect(() => {
    // Filter videos based on selected categories and subcategories
    let filtered = [...shuffledVideos];

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((video) =>
        selectedCategories.includes(video.category)
      );
    }

    if (selectedSubCategories.length > 0) {
      filtered = filtered.filter((video) =>
        selectedSubCategories.includes(video.subCategory)
      );
    }

    setFilteredVideos(filtered); // Update the filtered videos state
  }, [selectedCategories, selectedSubCategories, shuffledVideos]);

  const handleCategoryChange = (category) => {
    // Toggle category selection
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((cat) => cat !== category) // Remove category if already selected
        : [...prev, category] // Add category if not selected
    );

    // Reset subcategories if the parent category is deselected
    if (category === 'Places' && selectedCategories.includes(category)) {
      setSelectedSubCategories([]);
    }
  };

  const handleSubCategoryChange = (subCategory) => {
    // Toggle subcategory selection
    setSelectedSubCategories((prev) =>
      prev.includes(subCategory)
        ? prev.filter((sub) => sub !== subCategory) // Remove subcategory if already selected
        : [...prev, subCategory] // Add subcategory if not selected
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
            src={assets.right_button_icon} // Replace with the correct path to your icon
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
            {['Places', 'Setup', 'Introduction'].map((category) => (
              <p key={category} className="flex gap-2">
                <input
                  className="w-3"
                  type="checkbox"
                  value={category}
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                />
                {category}
              </p>
            ))}
          </div>

          {/* Subcategories for Places */}
          {selectedCategories.includes('Places') && (
            <div className="mt-4">
              <p className="mb-3 text-sm font-medium">SUBCATEGORIES</p>
              <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
                {[
                  'West Bengal',
                  'Jharkhand',
                  'Chhattisgarh',
                  'Odisha',
                  'Meghalaya',
                  'Bihar',
                ].map((subCategory) => (
                  <p key={subCategory} className="flex gap-2">
                    <input
                      className="w-3"
                      type="checkbox"
                      value={subCategory}
                      checked={selectedSubCategories.includes(subCategory)}
                      onChange={() => handleSubCategoryChange(subCategory)}
                    />
                    {subCategory}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Videos Grid */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <h1>ALL VIDEOS</h1>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 gap-y-6">
          {filteredVideos.map((video) => (
            <div key={video._id} className="border p-4 rounded-lg">
              <img
                src={getYouTubeThumbnail(video.videoLink)}
                alt={video.name}
                className="w-full h-40 object-cover rounded-md"
              />
              <h3 className="text-lg font-bold mt-2">{video.name}</h3>
              <p className="text-sm text-gray-600">{video.description}</p>
              <a
                href={video.videoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 underline mt-2 block"
              >
                Watch Video
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Videos;