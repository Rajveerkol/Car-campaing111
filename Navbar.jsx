import React from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'  

const Navbar = () => {
    const [visible, setVisible] = React.useState(false);
  return (
    <div className='flex items-center justify-between py-5 font-medium bg-yellow-300 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[7vw]'>
        <Link to='/' className='flex items-center gap-2'>
            <img src={assets.car_camping_india_logo} className='w-20 h-20 rounded-lg' alt="Car Camping India Logo" />
            <span className='text-xl font-bold leading-tight'>
                Car<br />
                Camping<br />
                India
            </span>
        </Link>
        <ul className='hidden sm:flex gap-5 text-lg text-gray-700'>
          <NavLink to='/' className='flex flex-col items-center gap-1'>
            <p>Home</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
          </NavLink>
          <NavLink to='/accessories' className='flex flex-col items-center gap-1'>
            <p>Accessories</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
          </NavLink>
          <NavLink to='/videos' className='flex flex-col items-center gap-1'>
            <p>Videos</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
          </NavLink>
          <NavLink to='/community' className='flex flex-col items-center gap-1'>
            <p>Community</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
          </NavLink>
          <NavLink to='/about' className='flex flex-col items-center gap-1'>
            <p>About</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
          </NavLink>
        </ul>

        <div className='flex items-center gap-6'>
          {/* <img src={assets.search_icon} className='w-5 cursor-pointer' alt="" /> */}
          <div className='group relative'>
            <img src={assets.search_icon} className='w-5 cursor-pointer' alt="" />
            <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4 '>
              <div className='flex flex-col gsp-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                <p className='cursor-pointer hover:text-black'>Coming Up!</p>
              </div>
            </div>
          </div>
          <div className='group relative'>
            <img className='w-5 cursor-pointer' src={assets.profile_icon} alt=""/>
            <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4 '>
              <div className='flex flex-col gsp-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                {/* <p className='cursor-pointer hover:text-black'>My Profile</p>
                <p className='cursor-pointer hover:text-black'>Logout</p> */}
                <p className='cursor-pointer hover:text-black'>Coming Up!</p>
              </div>
            </div>
          </div>

          <img onClick={()=>setVisible(true)} src={assets.menu_icon} className='w-5 cursor-pointer sm:hidden' alt=""/>
        </div>   
        <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
          <div className='flex flex-col text-gray-600'>
            <div onClick={()=>setVisible(false)} className='flex items-center gap-4 p-3'>
              <img className='h-4 rotate-180' src={assets.dropdown_icon} alt="" />
              <p>Back</p>
            </div>
            <NavLink onClick={()=>setVisible(false)} to='/' className='flex items-center gap-4 p-3'>Home</NavLink>
            <NavLink onClick={()=>setVisible(false)} to='/accessories' className='flex items-center gap-4 p-3'>Accessories</NavLink>
            <NavLink onClick={()=>setVisible(false)} to='/videos' className='flex items-center gap-4 p-3'>Videos</NavLink>
            <NavLink onClick={()=>setVisible(false)} to='/community' className='flex items-center gap-4 p-3'>Community</NavLink>
            <NavLink onClick={()=>setVisible(false)} to='/about' className='flex items-center gap-4 p-3'>About</NavLink>
          </div>
        </div>
    </div>
  )
}

export default Navbar

