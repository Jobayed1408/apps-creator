import React from 'react';
import { Link, NavLink } from 'react-router';
import { FaGithub } from "react-icons/fa";


const Navbar = () => {

    const apps = <>
        <NavLink to={'/'} className='mr-3 font-semibold text-xl'>Home</NavLink>
        <NavLink to={'/apps'} className='mr-3 font-semibold text-xl'>Apps</NavLink>
        <NavLink to={'/installation'} className='mr-3 font-semibold text-xl'>Installation</NavLink>
    </>
    return (
        <div className="   bg-base-100 py-3">
            <div className=' navbar mx-auto max-w-[1180px]'>

                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">

                            {apps}

                        </ul>
                    </div>
                    <div >
                        <Link to='/' className='flex items-center'>
                            <img src="/assets/logo.png" className='h-[50px] w-[50px]' alt="" />
                            <p className='text-2xl font-bold'>HERO IO</p>
                        </Link>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {apps}
                    </ul>
                </div>
                <div className="navbar-end ">
                    <button className="flex items-center gap-1 px-5 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white py-3 font-bold rounded-xl shadow-md hover:scale-105 transition">
                        <FaGithub size={20} />
                        <a
                            href="https://github.com/Jobayed1408"
                            target="_blank"
                            
                            
                        >
                            Contribute
                        </a>
                    </button>

                </div>
            </div>
        </div>
    );
};

export default Navbar;
