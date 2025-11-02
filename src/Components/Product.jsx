import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { toast } from "react-toastify";
import { addCart, removeCart } from '../Redux/Slices/CartSlice';
import { NavLink } from 'react-router-dom';

function Product({ data }) {
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();

  const addToCart = () => {
    dispatch(addCart(data));
    toast.success("Item added to Cart");
  }

  const removeFromCart = () => {
    dispatch(removeCart(data.id));
    toast.error("Item Removed From Cart");
  }

  const inCart = cart.some((p) => p.id === data.id);

  return (
    <div className="max-w-xs bg-white rounded-xl shadow-lg border border-gray-200 p-4 hover:shadow-2xl transition-shadow duration-300">
      <div className="flex justify-center">
        <img className="w-36 h-40 object-contain" src={data.image} alt={data.title} />
      </div>

      <div className="mt-4">
        <h3 className="text-gray-900 font-semibold text-md leading-5 mb-1 truncate">{data.title}</h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-3">{data.description}</p>

        <div className="flex items-center justify-between">
          <p className="text-lg text-green-600 font-bold">${data.price}</p>

          <div>
            {inCart ? (
              <NavLink to="/cart" className="inline-block bg-sky-600 text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-sky-700">
                In Cart — View
              </NavLink>
            ) : (
              <button onClick={addToCart} className="bg-white border border-slate-300 text-slate-800 px-3 py-1 rounded-md hover:bg-slate-800 hover:text-white transition-colors">
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Product;


