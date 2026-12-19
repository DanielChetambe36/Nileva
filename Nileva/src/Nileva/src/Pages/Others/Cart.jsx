import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "./cartSlice";

const Cart = () => {

  // Read state
  const cartItems = useSelector(state => state.cart.cartItems);
  const totalQuantity = useSelector(
    state => state.cart.totalQuantity
  );

  // Dispatch actions
  const dispatch = useDispatch();

  const product = {
    id: 1,
    name: "Nike Shoes",
    price: 5000,
  };

  return (
    <div>

      <h1>Redux Cart</h1>

      <h2>Total Items: {totalQuantity}</h2>

      <button onClick={() => dispatch(addToCart(product))}>
        Add To Cart
      </button>

      <button onClick={() => dispatch(removeFromCart(1))}>
        Remove Item
      </button>

      <ul>
        {cartItems.map(item => (
          <li key={item.id}>
            {item.name} - Ksh {item.price}
          </li>
        ))}
      </ul>

    </div>
  );
};

export default Cart