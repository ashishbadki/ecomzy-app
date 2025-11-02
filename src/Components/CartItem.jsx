import React from 'react'
import { AiOutlineDelete } from "react-icons/ai";
import { removeCart, increaseQty, decreaseQty } from '../Redux/Slices/CartSlice';
import { useDispatch } from 'react-redux';
import { toast } from "react-toastify"

function CartItem({data}) {

    const dispatch = useDispatch();

    const removeFromCart = () => {
        dispatch(removeCart(data.id));
        toast.error("Item Removed");
    }

    const onIncrease = () => {
        dispatch(increaseQty(data.id));
    }

    const onDecrease = () => {
        dispatch(decreaseQty(data.id));
    }
  return (
    <div className='flex flex-col md:flex-row items-center gap-6 m-auto rounded-xl shadow-lg border border-gray-200 p-4 mb-4'>
        <div className='flex-shrink-0'>
            <img className='w-[120px] h-[150px] object-contain' src={data.image} alt="Item-Img" />
        </div>

        <div className='flex-1 w-full'>
            <div>
                <h1 className='text-gray-900 font-semibold text-lg leading-6'> {data.title} </h1>
                <p className='text-slate-700 font-medium text-sm mt-1'> {data.description.split(" ").slice(0,14).join(" ") + "..."} </p>
            </div>

            <div className='mt-4 flex items-center justify-between'>
                <div className='flex items-center gap-3'>
                    <button onClick={onDecrease} className='w-8 h-8 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center justify-center'>-</button>
                    <div className='px-3 py-1 border rounded-md'>{data.qty || 1}</div>
                    <button onClick={onIncrease} className='w-8 h-8 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center justify-center'>+</button>
                </div>

                <div className='flex items-center gap-4'>
                    <p className='text-green-600 font-bold'> ${(data.price * (data.qty || 1)).toFixed(2)} </p>
                    <div className='cursor-pointer bg-red-500 hover:bg-red-600 transition-all duration-200 w-8 h-8 rounded-full flex justify-center items-center' onClick={removeFromCart}>
                        <AiOutlineDelete className='text-white' />
                    </div>
                </div>

            </div>

        </div> 
    </div>
  )
}

export default CartItem