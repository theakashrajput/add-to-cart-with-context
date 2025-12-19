import React from 'react'
import ProductCont from './Components/ProductCont'
import Cart from './Components/Cart'

const App = () => {
  return (
    <div className='bg-zinc-800 text-white min-h-screen w-full p-4 md:p-10 font-sans'>
      <header className='max-w-7xl mx-auto'>
        <h1 className='text-4xl font-black tracking-tight'>Naree Fashion <span className='text-blue-500'>Store</span></h1>
        <p className='text-zinc-400 mt-2'>Premium Sarees & Chaniyacholis</p>
        <hr className='my-8 border-zinc-700' />
      </header>

      <main className='max-w-7xl mx-auto flex flex-col md:flex-row gap-8 items-start'>
        <ProductCont />
        <Cart />
      </main>
    </div>
  )
}

export default App