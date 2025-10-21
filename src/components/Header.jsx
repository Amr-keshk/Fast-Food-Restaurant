import React from 'react'
import navLogo from "/logo-regular-free-img.png"

import MenuIcon from './MenuIcon';
import NavMenu from './NavMenu';

// import { Menu, House, X, Short } from 'lucide-react';
// npm i lucide-react // package for react icons
function Header() {

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const navRef = React.useRef(null);

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  

  return (
    <header ref={navRef} className='flex items-center justify-between fixed top-0 left-0 right-0 px-9 pt-3'>
    {/* Logo Image */}
      <img src={navLogo} alt="Burger Nation" />

    {/* Menu Icon */}
    <div onClick={() => setIsMenuOpen(prev => !prev)}>
      <MenuIcon />
    </div>

    {/* Main Menu */}
      <NavMenu isMenuOpen={isMenuOpen}/>
    </header>
  )
}

export default Header