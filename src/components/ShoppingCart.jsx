import { useState } from 'react'

function ShoppingCart({ initialItems = [] }) {
  const [cartItems, setCartItems] = useState(initialItems);
  const [couponCode, setCouponCode] = useState("");

  function increaseQuantity(id) {
    const updatedItems = cartItems.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity + 1 }
      }
      return item;
    });

    setCartItems(updatedItems);
  };

  function decreaseQuantity(id) {
    const updatedItems = cartItems.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity - 1 }
      }
      return item;
    }).filter(item => item.quantity > 0);

    setCartItems(updatedItems);
  };

  const total = cartItems.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);

  const isCouponApplied = couponCode.trim().toUpperCase() === "SAVE10";
  const discount = isCouponApplied ? total * 0.1 : 0;
  const finalTotal = total - discount;

  return (
    <div>
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p>Cart is Empty</p>
      ) : cartItems.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>Price: {item.price}</p>
          <p>Quatity: {item.quantity}</p>
          <button onClick={() => increaseQuantity(item.id)}>+</button>
          <button onClick={() => decreaseQuantity(item.id)}>-</button>
        </div>
      ))}

      <div>
        <label htmlFor='coupon'>Coupon Code</label>
        <input
          id="coupon"
          value={couponCode}
          onChange={(event) => setCouponCode(event.target.value)}
          placeholder='Enter coupon code'
        />
      </div>

      <h3>Total: {total}</h3>
      <h3>Discount: {discount}</h3>
      <h3>Final Total: {finalTotal}</h3>
      {isCouponApplied && <p>Coupon applied successfully!</p>}
    </div>
  )
}

export default ShoppingCart