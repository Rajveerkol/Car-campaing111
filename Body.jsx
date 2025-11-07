import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Body = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const slides = [
    { src: assets.latest_display_1, link: "https://www.youtube.com/watch?v=HpIswjyX-hU" },
    { src: assets.latest_display_2, link: "https://www.youtube.com/watch?v=wp0HmIdwtmw&t=4s" },
    { src: assets.latest_display_3, link: "https://www.youtube.com/watch?v=pMDS2J55gos&t=3s" },
    { src: assets.latest_display_4, link: "https://www.youtube.com/watch?v=eqUfNQSGH60&t=5s" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setCurrentSlide((prevSlide) => (prevSlide + 1) % (slides.length + 1));
    }, 5000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    if (currentSlide === slides.length) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(0);
      }, 1000); // Duration of the transition
    }
  }, [currentSlide, slides.length]);

  const handleNextSlide = () => {
    setIsTransitioning(true);
    setCurrentSlide((prevSlide) => (prevSlide + 1) % (slides.length + 1));
  };

  return (
    <div>
      <div className='flex flex-col sm:flex-row border border-gray-400 px-4 py-4'>
        <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0'>
          <div className='text-[#414141]'>
            <div className='flex items-center gap-2'>
              <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p>
              <p className='font-medium text-sm md:text-base'>OUR BEST TRIPS</p>
            </div>
            <h1 className='text-3xl sm:py-3 lg:text-5xl leading-relaxed'>Latest Videos</h1>
            <div>
              <a href="https://www.youtube.com/@CarCampingIndia" target="_blank" rel="noopener noreferrer">
                <img src={assets.car_camping_india_youtube} alt="" className='w-80 h-50 rounded-lg' />
                <button className='bg-red-500 text-white font-semibold text-sm md:text-base py-2 px-4 rounded-lg hover:bg-red-600 hover:scale-105 transition-transform duration-200'>
                  WATCH NOW 
                </button>
              </a>
            </div>
          </div>
        </div>
        <div className='relative w-full sm:w-1/2 rounded-lg overflow-hidden'>
          <img className='w-full h-full object-cover' src={assets.car_camping_india_body} alt="" />
          <Link to="/accessories" className='absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-red-500 text-white font-semibold text-sm md:text-base py-2 px-4 rounded-lg hover:bg-red-600 transition-colors duration-200 animate-bounce'>
            Checkout Our Car Camping Accessories Here!
          </Link>
        </div>
      </div>
      <div className='py-16'>
        <h1 className='text-4xl font-bold text-gray-800 text-center'>What's up with Car Camping India?</h1>
        <h6 className='text-gray-800 text-center pb-8'>Stay tuned and see the latest videos on YouTube by Car Camping India</h6>
        <div className='flex justify-center overflow-hidden relative w-full'>
          <div
            className={`flex ${isTransitioning ? 'transition-transform duration-1000 ease-in-out' : ''}`}
            style={{ transform: `translateX(-${currentSlide * 100}%)`, width: `${(slides.length + 1) * 100}%` }}
          >
            {slides.map((slide, index) => (
              <a key={index} href={slide.link} target="_blank" rel="noopener noreferrer" className='w-full flex-shrink-0 px-2'>
                <img src={slide.src} alt="Latest Video" className='w-full h-64 rounded-lg object-cover' />
              </a>
            ))}
            {/* Duplicate the first slide for the seamless transition */}
            <a href={slides[0].link} target="_blank" rel="noopener noreferrer" className='w-full flex-shrink-0 px-2'>
              <img src={slides[0].src} alt="Latest Video" className='w-full h-64 rounded-lg object-cover' />
            </a>
          </div>
          <button
            onClick={handleNextSlide}
            className='absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full hover:bg-gray-700 transition-colors duration-200'
            style={{ background: 'none' }}
          >
            <img src={assets.right_button_icon} alt="Next" className='w-16 h-16' />
          </button>
        </div>
      </div>
      <div className='py-16'>
        <h1 className='text-4xl font-bold text-gray-800 text-center'>Car Camping India's Big Hits</h1>
        <h6 className='text-gray-800 text-center pb-8'>Watch videos of Car Camping India covering the exotic locations </h6>
        <div className='flex flex-col sm:grid grid-cols-4 items-center pt-8'>
          <div className='m-2 rounded-lg overflow-hidden'>
            <a href="https://www.youtube.com/watch?v=O-P6oOB6c4s" target="_blank" rel="noopener noreferrer">
              <img src={assets.best_display_1} alt="" className='w-full h-64 object-cover' />
              <div className='text-center bg-yellow-300 py-8 font-bold'>Mystic Meghalaya</div>
            </a>
          </div>
          <div className='m-2 rounded-lg overflow-hidden'>
            <a href="https://www.youtube.com/watch?v=Vj1pv7NZpns" target="_blank" rel="noopener noreferrer">
              <img src={assets.best_display_2} alt="" className='w-full h-64 object-cover' />
              <div className='text-center bg-yellow-300 py-8 font-bold'>For a Good Cause</div>
            </a>
          </div>
          <div className='m-2 rounded-lg overflow-hidden'>
            <a href="https://www.youtube.com/watch?v=CzQP2YwjXC8" target="_blank" rel="noopener noreferrer">
              <img src={assets.best_display_3} alt="" className='w-full h-64 object-cover' />
              <div className='text-center bg-yellow-300 py-8 font-bold'>At the Plateau Edge</div>
            </a>
          </div>
          <div className='m-2 rounded-lg overflow-hidden'>
            <a href="https://www.youtube.com/watch?v=7lAJmpa8py8" target="_blank" rel="noopener noreferrer">
              <img src={assets.best_display_4} alt="" className='w-full h-64 object-cover' />
              <div className='text-center bg-yellow-300 py-8 font-bold'>Awesome Odisha</div>
            </a>
          </div>
        </div>
      </div>
      <div className='py-16'>
        <h1 className='text-4xl font-bold text-green-800 text-center'>Join Our Facebook Community!</h1>
        <p className='mt-4 px-4 text-center text-green-800 pt-4 pb-8'>
          Love Car Camping, Join our growing community of Car Campers, Road Trippers, Outdoor Adventurers 🚗⛺. <br />
          Whether you’re a beginner or an experienced Overlander, <br />
          this space is for sharing experiences, campsite recommendations, DIY setups, and travel hacks.
        </p>
        <div className='flex flex-col sm:grid grid-cols-2 items-center pt-8'>
          <a href="https://www.facebook.com/people/Chala-Jaata-Hun/61555795858057/" target="_blank" rel="noopener noreferrer" className='flex flex-col items-center border-r border-gray-300 pr-4 bg-cover bg-center justify-center no-underline' style={{ backgroundImage: `url(${assets.car_camping_india_indian_community})`, minHeight: '400px' }}>
            <h1 className='text-2xl font-bold text-black-800 text-center mt-8'>Car Camping India Community</h1>
            <button className='bg-green-700 text-white font-semibold text-sm md:text-base py-2 px-4 rounded-lg hover:bg-green-900 hover:scale-110 transition-transform duration-200 mt-8'>
              Join
            </button>
            <p className='mt-8 px-4 text-center pb-8'>
              Explore Indian terrain. <br />
              Experience as an Indian Car Camper<br />
              this space is for sharing experiences, campsite recommendations.
            </p>
          </a>
          <a href="https://www.facebook.com/groups/580149545785912/?rdid=P9L6s73Iu13YPVL6&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2Fg%2F18sQyjZ6xg%2F#" target="_blank" rel="noopener noreferrer" className='flex flex-col items-center pl-4 bg-cover bg-center justify-center no-underline' style={{ backgroundImage: `url(${assets.car_camping_india_international_community})`, minHeight: '400px' }}>
            <h1 className='text-2xl font-bold text-black-800 text-center mt-8'>Join the International Group From India</h1>
            <button className='bg-green-700 text-white font-semibold text-sm md:text-base py-2 px-4 rounded-lg hover:bg-green-900 hover:scale-110 transition-transform duration-200 mt-8'>
              Join
            </button>
            <p className='mt-8 px-4 text-center text-white pb-8'>
              Get an International perspective on Car Camping.<br />
              Show your Car Camping Contents, Videos, Pics, and Blogs.<br />
              Connect Car Campers, sans, Boundaries.<br />
            </p>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Body