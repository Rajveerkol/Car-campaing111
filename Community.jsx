import React, { useEffect } from 'react';

const Community = () => {
  useEffect(() => {
    // Scroll to the top of the page when the component is mounted
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold text-gray-600 mb-6 animate-pulse">
        Under Maintenance. Till then join Our Facebook Community!
      </h1>
      <a
        href="https://www.facebook.com/groups/580149545785912/" 
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-700 transition duration-300"
      >
        Join Now
      </a>
    </div>
  );
};

export default Community;