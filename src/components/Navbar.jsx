import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { useSelector } from 'react-redux';

const Navbar = () => {
  const cartCount = useSelector(state => state.cart.items.length);  
  const favoritesCount = useSelector(state => state.favorites.items.length);


  return (
    <nav className="bg-blue-600 p-4 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wide hover:text-gray-200 transition">
          MyShop
        </Link>
        
        {/* Navigation Links */}
        <ul className="flex space-x-6 text-lg">
          <li>
            <Link to="/" className="hover:text-gray-200 transition">Home</Link>
          </li>
          <li>
            <Link to="/login" className="hover:text-gray-200 transition">Login</Link>
          </li>
           <li className="relative">
        <Link to="/cart" className="text-white">
          <ShoppingCart size={30} />
        </Link>

        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            {cartCount}
          </span>
        )}
          </li>
          <li>
          <Link to="/favorites" className="relative">
          <Heart size={28} />
          {favoritesCount > 0 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {favoritesCount}
            </span>
          )}
        </Link>          </li>
          
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
