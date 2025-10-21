import React from 'react'
import { NavLink, Link } from 'react-router-dom'

const navItems = [
  {name: "home", path: "/"},
  {name: "our menu", path: "/ourmenu"},
  {name: "offers", path: "/offers"},
  {name: "about", path: "/about"},
  {name: "franchisee", path: "/franchisee"},
  {name: "contact", path: "/contact"},
]
function NavMenu({isMenuOpen}) {
  return (
    <nav className={`absolute top-0 end-0 bg-white h-screen ${isMenuOpen ? "w-11/12" : "w-0"} md:static md:text-white md:bg-transparent md:h-fit md:w-full md:flex md:justify-end`}>
      <ul className='flex items-start flex-col md:flex-row justify-center max-md:py-10 max-md:ps-4'>
        {
          navItems.map((item, index) => {
            return (
              <li key={item.name+index} className="flex-1 w-full">
                <NavLink className={({isActive}) => `${isActive ? "md:text-white" : "md:text-gray-200"} px-3.5 text-nowrap w-full font-semibold uppercase text-xl md:text-[14px] hover:text-[var(--red)] md:hover:text-white transition duration-200 py-6 inline-block`} to={item.path}>{item.name}</ NavLink>
              </li>
            )
          })
        }
      </ul>

      {/* App Button */}
      <button>
        <Link className='text-nowrap bg-[var(--orange)] max-md:hover:bg-[var(--red)] md:bg-white md:hover:text-[var(--red)] text-xs md:text-base uppercase font-bold tracking-widest text-white md:text-[var(--orange)] py-3 px-8 ms-4 rounded-full transition' target='_blank' to="https://www.googleplay.com">download app</Link>
      </button>

    </nav>
  )
}

export default NavMenu