import React from 'react'
import { useState } from "react";
import { Search, Menu, X, Star } from "lucide-react";


const Navbar = () => {

    const [open, setOpen] = useState(false);

  return (
    <div className='w-full h-18 bg-white shadow-md px-4 md:px-6 py-3 flex items-center justify-between ' >

        <div className='flex items-center gap-2 ' >
            <div className='w-8 h-8 rounded-full bg-purple-600 text-white text-sm font-bold flex items-center justify-center'>    
            <Star fill='white' size={16}/></div>
            <h2 className='text-lg font-semibold'>Review<span className="text-purple-600">&</span>RATE</h2>
        </div>

        <div className="hidden md:flex items-center border rounded-md px-3 py-1 w-[280px] lg:w-[320px]">
            <input 
            placeholder='Search...'
            className='flex-1 outline-none text-sm '
            type="text" />
            <Search className="text-purple-600" size={18} />
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button className='hover:text-purple-600'>SignUp</button>
            <button className='hover:text-purple-600'> Login </button>
        </div>

        <div className="md:hidden">
            <button onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>


        {open && (
            <div className="absolute top-14 left-0 w-full bg-white border-t shadow-md flex flex-col items-start px-4 py-4 gap-4 md:hidden">
          
                <div className="flex items-center border rounded-md px-3 py-1 w-full">
            <input
              placeholder="Search..."
              className="flex-1 outline-none text-sm"
              type="text"
            />
            <Search className="text-purple-600" size={18} />
                </div>

                <button className="hover:text-purple-600">SignUp</button>
                <button className="hover:text-purple-600">Login</button>
            </div>
        )}


        
    </div>
  )
}

export default Navbar

