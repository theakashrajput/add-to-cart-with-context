import React, { useState } from 'react'
import { useProduct } from '../Context/ProductContext';
import { useCart } from '../Context/CartContext';
import flattenColorPalette from 'tailwindcss/lib/util/flattenColorPalette';

const Cart = () => {
  const { state: { items, totalAmount }, dispatch } = useCart();

  const increaseItem = (id) => {
    dispatch({
      type: "UPDATE_QUANTITY", payload: { id, amount: 1 }
    });
  };

  const decreaseItem = (id) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, amount: -1 } })
  };

  const deleteItem = (id) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: { id } })
  }

  return (
    <div className='w-full md:w-1/3 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:sticky md:top-5 h-fit shadow-2xl'>
      <h2 className='text-2xl font-bold mb-4 flex items-center gap-2'>
        Your Cart 🛒
      </h2>
      <hr className='border-zinc-800 mb-5' />

      {/* Scrollable list of items in cart */}
      <div className='space-y-4 max-h-[32vh] overflow-y-auto custom-scrollbar mb-6'>
        {
          items
            ? (
              items.map((product) => (
                <div
                  key={product.id}
                  className='bg-zinc-700 px-5 py-3 rounded-md flex justify-between items-center'>
                  <div>
                    <h5 className='font-semibold'>{product.productName}</h5>
                    <p className="text-blue-400 text-sm font-bold mt-2">
                      ₹{product.productPrice}
                    </p>
                    <div className='flex items-center gap-3 pt-3'>
                      <button
                        onClick={() => decreaseItem(product.id)}
                        className='p-1 rounded-full border border-gray-200/50 text-xs cursor-pointer active:scale-90 duration-200 ease-in'>➖</button>
                      <span>{product.quantity}</span>
                      <button
                        onClick={() => increaseItem(product.id)}
                        className='p-1 rounded-full border border-gray-200/50 text-xs cursor-pointer active:scale-90 duration-200 ease-in'>➕</button>
                    </div>
                  </div>
                  <div>
                    <button
                      onClick={() => deleteItem(product.id)}
                      className='p-2 rounded-full text-sm border border-red-400/50 cursor-pointer active:scale-90 duration-200 ease-in'>❌</button>
                  </div>
                </div>
              ))
            )
            : <p className='text-zinc-500 text-center py-10'>Your cart is empty</p>
        }
      </div>

      <div className='bg-zinc-800/50 p-4 rounded-xl'>
        <div className='flex justify-between mb-2'>
          <span className='text-zinc-400'>Subtotal</span>
          <span>₹{totalAmount}</span>
        </div>
        <div className='flex justify-between font-bold text-lg'>
          <span>Total</span>
          <span className='text-blue-400'>₹{Math.ceil(totalAmount)}</span>
        </div>
        <button
          disabled={items.length == 0 && true}
          className='w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl mt-4 transition-all active:scale-95'>
          Checkout Now
        </button>
      </div>
    </div>
  )
}

export default Cart