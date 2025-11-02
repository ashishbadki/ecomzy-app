import React, { useEffect, useState } from 'react';
import {NavLink} from "react-router-dom";
import { useSelector} from 'react-redux';
import CartItem from './CartItem';

function Cart() {
  const {cart} = useSelector((state) => state);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    const total = cart.reduce((sum, item) => sum + (item.price * (item.qty || 1)), 0);
    setTotalAmount(Number(total.toFixed(2)));
  }, [cart]);

 
  return (
  
  <div>
    
    {
      (cart.length > 0 ? (
        <div className='max-w-6xl mx-auto mt-8 px-4 grid gap-8 md:grid-cols-3'>
          <div className='md:col-span-2 space-y-4'>
            {cart.map((data, index) => (
              <CartItem key={data.id} data={data} itemIndex={index} />
            ))}
          </div>

          <aside className='bg-white rounded-lg shadow-lg border border-gray-200 p-6 h-max'>
            <h2 className='text-2xl text-gray-900 font-bold mb-2'>Summary</h2>
            <p className='text-sm text-gray-600 mb-4'>Total Items: <span className='font-semibold text-gray-800'>{cart.reduce((s, it) => s + (it.qty || 1), 0)}</span></p>
            <div className='flex items-center justify-between mb-6'>
              <span className='text-lg font-bold'>Total</span>
              <span className='text-2xl text-green-600 font-extrabold'>${totalAmount}</span>
            </div>
            <button className='w-full py-3 bg-green-600 text-white rounded-md font-semibold hover:bg-green-700 transition-colors'>Checkout Now</button>
          </aside>
        </div>
      ) : (
        <div className='h-[70vh] flex flex-col justify-center items-center'>
          <h1 className='text-2xl font-semibold text-gray-800 italic mb-4'> Empty Cart </h1>
          <NavLink to={'/'}>
            <button className='text-white bg-blue-600 rounded-full font-semibold text-[12px] p-2 px-3 uppercase hover:bg-blue-700 transition duration-300 ease-in'> Shop Now </button>
          </NavLink>
        </div>
      ))

    }

    </div>

  )
}

export default Cart;