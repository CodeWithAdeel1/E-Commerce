import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { addToFavorites, removeFromFavorites } from '../redux/favoritesSlice';

const Home = () => {
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.items);
  const favorites = useSelector(state => state.favorites.items);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const handleAddToCart = (product) => {
    if (!cart.some(item => item.id === product.id)) {
      dispatch(addToCart(product));
    }
  };

  const handleToggleFavorite = (product) => {
    if (favorites.some(item => item.id === product.id)) {
      dispatch(removeFromFavorites(product.id));
    } else {
      dispatch(addToFavorites(product));
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl bg-black text-white text-center p-3 rounded-lg">Home Page</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
        {products.map(product => {
          const isInCart = cart.some(item => item.id === product.id);
          const isFavorite = favorites.some(item => item.id === product.id);

          return (
            <div key={product.id} className="border rounded-lg shadow-lg p-4 flex flex-col items-center">
              <img src={product.image} alt={product.title} className="w-40 h-40 object-cover" />
              <h2 className="text-lg font-semibold mt-2 h-12 text-center">{product.title}</h2>
              <p className="text-gray-700 font-bold">${product.price}</p>

              <div className="flex gap-4 mt-3">
                <button 
                  className={`text-blue-500 hover:text-blue-700 ${isInCart ? 'opacity-50 cursor-not-allowed' : ''}`}
                  onClick={() => handleAddToCart(product)}
                  disabled={isInCart}
                >
                  <ShoppingCart size={24} />
                </button>
                
                <button 
                  className={`hover:text-red-700 ${isFavorite ? 'text-red-500' : 'text-gray-500'}`}
                  onClick={() => handleToggleFavorite(product)}
                >
                  <Heart size={24} />
                </button>
              </div>

              <Link
                to={`/product/${product.id}`}
                className="mt-3 text-white bg-black px-4 py-2 rounded-md hover:bg-gray-800"
              >
                View Details
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
