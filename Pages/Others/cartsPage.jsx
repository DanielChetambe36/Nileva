import { useSelector } from "react-redux";

const CartPage = () => {

  const cartItems = useSelector(
    state => state.cart.cartItems
  );

  const totalPrice = useSelector(
    state => state.cart.totalPrice
  );

  return (
    <div>

      <h1>Cart</h1>

      {cartItems.map(item => (
        <div key={item.id}>
          {item.title}
        </div>
      ))}

      <h2>Total: {totalPrice}</h2>

    </div>
  );
};

export default CartPage