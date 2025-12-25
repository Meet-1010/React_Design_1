import React from 'react'

const Navbar = () => {
  return (
    <div className='navbar bg-[#060503] flex justify-between items-center px-4 py-3 mb-0'>
        <h1 className='font-stretch-50'>MEET</h1>
        <div className="navigation flex justify-between items-center gap-2.5">
            <h3 className='nav rounded font-stretch-50% bg-[#1e1e1e] px-2 py-1 '>COLLABS</h3>
            <h3 className='nav rounded font-stretch-50% bg-[#1e1e1e] px-2 py-1 '>DESIGNS</h3>
            <h3 className='nav rounded font-stretch-50% bg-[#1e1e1e] px-2 py-1 '>EVENTS</h3>
            <h3 className='nav rounded font-stretch-50% bg-[#1e1e1e] px-2 py-1 '>BLOG</h3>
            <h3 className='nav rounded font-stretch-50% bg-[#1e1e1e] px-2 py-1 '>CARD</h3>
            <h3 className='rounded text-black font-stretch-50% font-bold bg-[#ec6d57] px-2 py-1'>GET IN TOUCH</h3>
        </div>
    </div>
  )
}

export default Navbar