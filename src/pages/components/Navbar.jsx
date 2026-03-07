import { useState } from 'react'
import {Link} from "react-router-dom";

function Navbar() {
  return (
    <>
        {/* A Navbar component taken from the DaisyUI library */}
        <div className="navbar bg-base-100 shadow-sm sticky">
            <div className="navbar-start">
                <div className="dropdown">
                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /> </svg>
                </div>
                <ul
                    tabIndex="-1"
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 z-2 shadow">
                    {/* Links to the different pages */}
                    <li><Link to="/loadout">Loadout</Link></li>
                    <li><Link to="/vehicles">Vehicles</Link></li>
                    <li><Link to="/customers">Customers</Link></li>
                </ul>
                </div>
            </div>
            <div className="navbar-center">
                <Link to="/loadout"><a className="btn btn-ghost text-xl title">rota</a></Link>
            </div>
            <div className="navbar-end">
            </div>
        </div>
    </>
  )
}

export default Navbar //Exports the navbar component