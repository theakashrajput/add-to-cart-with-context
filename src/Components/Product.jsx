import { useCart } from "../Context/CartContext";

const Product = ({ id, productName, productPrice }) => {

  const { dispatch } = useCart();

  const addToCart = (id) => {
    dispatch({
      type: "ADD_TO_CART", payload: { id, productName, productPrice }
    });
  }

  return (
    <div className="bg-zinc-900 w-full rounded-xl flex flex-col p-4 aspect-square shadow-lg border border-zinc-800">
      {/* Product Name Container */}
      <div className="flex-1">
        <h4
          title={productName}
          className="text-lg font-semibold leading-tight text-zinc-100 line-clamp-2 lg:line-clamp-3 overflow-hidden text-ellipsis"
        >
          {productName}
        </h4>

        {/* Price Display */}
        <p className="text-blue-400 font-bold mt-2">
          ₹{productPrice}
        </p>
      </div>

      {/* Button stays at the bottom */}
      <button
        onClick={() => addToCart(id)}
        className="w-full bg-blue-600 text-white rounded-md py-2 text-sm font-medium transition-all duration-200 hover:bg-blue-500 active:scale-95 mt-4">
        Add to cart
      </button>
    </div>
  );
};

export default Product