import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromFavorites } from '../redux/favoritesSlice';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Favorites = () => {
  const favorites = useSelector(state => state.favorites.items);
  const dispatch = useDispatch();

  return (
    <div className="p-6">
      <h1 className="text-3xl bg-red-500 text-white text-center p-3 rounded-lg">Favorites</h1>

      {favorites.length === 0 ? (
        <p className="text-center mt-6 text-gray-600">No favorites added yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {favorites.map(product => (
            <div key={product.id} className="border rounded-lg shadow-lg p-4 flex flex-col items-center">
              <img src={product.image} alt={product.title} className="w-40 h-40 object-cover" />
              <h2 className="text-lg font-semibold mt-2 h-12 text-center">{product.title}</h2>
              <p className="text-gray-700 font-bold">${product.price}</p>

              <button 
                className="mt-3 text-red-500 hover:text-red-700 flex items-center gap-2"
                onClick={() => dispatch(removeFromFavorites(product.id))}
              >
                <Heart size={24} />
                Remove from Favorites
              </button>

              <Link
                to={`/product/${product.id}`}
                className="mt-3 text-white bg-black px-4 py-2 rounded-md hover:bg-gray-800"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
