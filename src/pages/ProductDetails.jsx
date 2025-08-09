import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <h1 className='text-center text-2xl font-bold mt-10'>Loading...</h1>;

  return (
    <div className='flex justify-center items-center min-h-screen bg-gray-100 p-6'>
      <div className='bg-white shadow-xl rounded-lg overflow-hidden max-w-4xl w-full flex flex-col md:flex-row'>
        {/* Product Image */}
        <div className='md:w-1/2 flex justify-center items-center p-6'>
          <img 
            src={product.image} 
            alt={product.title} 
            className='w-80 h-80 object-contain' 
          />
        </div>
        
        {/* Product Details */}
        <div className='md:w-1/2 p-6 flex flex-col justify-between'>
          <h1 className='text-2xl font-bold text-gray-800 mb-4'>{product.title}</h1>
          <p className='text-gray-600 text-sm mb-4'>{product.description}</p>
          <p className='text-xl font-semibold text-blue-600 mb-4'>${product.price}</p>
          <div className='flex items-center gap-4'>
            <button className='text-red-500 hover:text-red-700'>
              <Heart size={24} />
            </button>
            <button className='bg-blue-600 text-white text-lg py-2 px-6 rounded-md hover:bg-blue-700 transition duration-300 flex items-center gap-2'>
              <ShoppingCart size={20} /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

