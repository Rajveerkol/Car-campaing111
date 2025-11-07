import React, { useEffect } from 'react';
import Body from '../components/Body';

const Home = () => {
  useEffect(() => {
    // Scroll to the top of the page when the component is mounted
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <Body />
    </div>
  );
};

export default Home;