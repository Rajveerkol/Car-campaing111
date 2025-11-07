import React from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink } from 'react-router-dom' 

const Footer = () => {
  return (
    <div>
        <div className='bg-gradient-to-t from-green-900 to-green-10 flex flex-col sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-14 pt-40 py-4 text-sm px-4'>

            <div>
                <Link to='/' className='flex items-center gap-2'>
                    <img src={assets.car_camping_india_logo} className='w-20 h-20 rounded-lg' alt="Car Camping India Logo" />
                    <span className='text-xl font-bold leading-tight'>
                        Car<br />
                        Camping<br />
                        India
                    </span>
                </Link>
                <p className='w-full md:w-2/3 py-4 text-black-200'>
                    Car Camping India is a community of car camping enthusiasts. We share our experiences, tips, and tricks to make your car camping experience better.
                </p>
            </div>

            <div>
                <p className='text-xl font-medium mb-5'>COMPANY</p>
                <ul className='flex flex-col gap-1 text-black-600'>
                    <li>
                        <Link to='/' className='hover:font-bold'>Home</Link>
                    </li>
                    <li>
                        <Link to='/about'className='hover:font-bold'>About Us</Link>
                    </li>
                </ul>
            </div>

            <div>
                <p className='text-xl font-medium mb-5'>RESOURCES</p>
                <ul className='flex flex-col gap-1 text-black-200'>
                    <li>
                        <Link to='/videos'className='hover:font-bold'>Videos</Link>
                    </li>
                    <li>
                        <Link to='/accessories'className='hover:font-bold'>Accessories</Link>
                    </li>
                </ul>
            </div>

            <div>
                <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-1 text-black-600'>
                    <li>+91-9163606445</li>
                    <li>partho12@gmail.com</li>
                </ul>
            </div>

            <div>
                <p className='text-xl font-medium mb-5'>FOLLOW</p>
                <ul className='flex flex-row gap-8 text-gray-600'>
                    <li>
                        <a href="https://www.youtube.com/@CarCampingIndia" target="_blank" rel="noopener noreferrer" className='flex items-center gap-2 hover:scale-110 transition-transform duration-200'>
                            <img src={assets.youtube_icon} alt="YouTube" className='w-10 h-10' />
                        </a>
                    </li>
                    <li>
                        <a href="https://www.facebook.com/people/Chala-Jaata-Hun/61555795858057/" target="_blank" rel="noopener noreferrer" className='flex items-center gap-2 hover:scale-110 transition-transform duration-200'>
                            <img src={assets.facebook_icon} alt="Facebook" className='w-10 h-10' />
                        </a>
                    </li>
                    <li>
                        <a href="https://www.instagram.com/chalajaata?igsh=ZjhkYnMzZmR0ajdy" target="_blank" rel="noopener noreferrer" className='flex items-center gap-2 hover:scale-110 transition-transform duration-200'>
                            <img src={assets.instagram_icon} alt="Instagram" className='w-10 h-10' />
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Footer