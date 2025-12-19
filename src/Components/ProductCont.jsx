import { useProduct } from '../Context/ProductContext'
import Product from './Product'
import "../index.css";

const ProductCont = () => {
  const { products } = useProduct();

  return (
    <div className='w-full md:w-2/3 bg-zinc-900/40 rounded-2xl p-6 
                    grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 
                    gap-6 h-fit max-h-[75vh] overflow-y-auto 
                    scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent'>
      {products.map((product) => (
        <Product 
        id={product.id}
          productName={product.productName} 
          productPrice={product.productPrice} 
          key={product.id} 
        />
      ))}
    </div>
  )
}

export default ProductCont