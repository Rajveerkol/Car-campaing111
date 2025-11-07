import React, { useEffect } from 'react';
import { assets } from '../assets/assets';

const About = () => {
  useEffect(() => {
    // Scroll to the top of the page when the component is mounted
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-3 items-center pt-8 pb-16'>
        <div className='flex justify-center pb-8'>
          <img src={assets.car_camping_india_about} alt="" className='w-100 h-80 rounded-full' />
        </div>
        <div>
          <h1 className='text-4xl font-bold text-green-800'>About Us</h1>
          <p className='mt-4 px-4'>
            We are Car Camping India, the creators behind the YouTube channel Car Camping India. Originally, named Chala Jaata Hun-Car Camping India, we later simplified it to Car Camping India for better clarity. Based in the Cultural City of Kolkata, our mission is to promote and expand the concept of Car Camping in India.

            Car camping is growing rapidly across the country, and we aim to enable and support fellow car campers by sharing knowledge on:
          </p>
          <ul className="list-disc list-inside px-4 mt-4">
            ✅How to start car camping<br />
            ✅Finding car camping-friendly locations<br />
            ✅Minimalist yet functional camping accessories<br />
            ✅Our own car camping experiences and adventures<br />
          </ul>
          <p className='mt-4 px-4'>
            <strong>Our Journey</strong><br /><br />
            Our YouTube channel was first conceptualised during the challenging days of the COVID-19 pandemic. However, it wasn’t until 2021 that we were finally able to embark on our first car camping trip. Since then, the incredible support from our subscribers has encouraged us to explore numerous destinations—and we still have many more on our bucket list!<br /><br />

            🚗 Follow & subscribe to our YouTube channel for regular updates on car camping adventures, tips, and recommendations.<br /><br />

            <strong>Building a Car Camping Community</strong><br /><br />
            We are active members of multiple Car Camping Groups on Facebook. One of our groups has even gone international, now boasting over 500,000 members—a daily source of inspiration and ideas.<br /><br />

            For more local discussions, please join our Explorer Car Campers or Overlanding Camping Groups on Facebook. We are building a vibrant community where car campers can interact, share ideas, and get answers from fellow enthusiasts.<br /><br />

            We’d love for you to be a part of this journey. Join us—and who knows? We might meet somewhere on the road soon! 🚙🏕️
          </p>
        </div>
        <div className='flex flex-col items-center px-4'>
          <h1 className='text-xl font-medium text-green-800'>Follow Us On</h1>
          <ul role="list" className='flex flex-col sm:flex-row gap-8 mt-8'>
            <li className='flex flex-col items-center'>
              <a href="https://www.youtube.com/@CarCampingIndia" target="_blank" rel="noopener noreferrer" className='no-underline hover:scale-110 transition-transform duration-200'>
                <img src={assets.youtube_icon} alt="YouTube" className='w-10 h-10' />
              </a>
            </li>
            <li className='flex flex-col items-center'>
              <a href="https://www.facebook.com/people/Chala-Jaata-Hun/61555795858057/" target="_blank" rel="noopener noreferrer" className='no-underline hover:scale-110 transition-transform duration-200'>
                <img src={assets.facebook_icon} alt="Facebook" className='w-10 h-10' />
              </a>
            </li>
            <li className='flex flex-col items-center'>
              <a href="https://www.instagram.com/chalajaata?igsh=ZjhkYnMzZmR0ajdy" target="_blank" rel="noopener noreferrer" className='no-underline hover:scale-110 transition-transform duration-200'>
                <img src={assets.instagram_icon} alt="Instagram" className='w-10 h-10' />
              </a>
            </li>
          </ul>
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
  );
};

export default About;