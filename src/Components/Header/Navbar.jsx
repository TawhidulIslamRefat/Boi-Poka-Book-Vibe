import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
    const links = <>
    <NavLink to='/'><li className=' text-[18px] font-normal'>Home</li></NavLink>
    <NavLink to='/readlist'><li className='mx-8 text-[18px] font-normal'>Listed Books</li></NavLink>
    <NavLink to=''><li className=' text-[18px] font-normal'>Pages to Read</li></NavLink>
    </>
    return (
        <div className="navbar container mx-auto mt-2">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <a className="btn btn-ghost text-[28px] font-bold">Book Vibe</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {links}
    </ul>
  </div>
  <div className="navbar-end space-x-7">
    <a className="text-[18px] font-semibold bg-[#23BE0A] text-white px-6 py-3 rounded-[8px]">Sign In</a>
    <a className="text-[18px] font-semibold bg-[#59C6D2] text-white px-6 py-3 rounded-[8px]">Sign Up</a>
  </div>
</div>
    );
};

export default Navbar;