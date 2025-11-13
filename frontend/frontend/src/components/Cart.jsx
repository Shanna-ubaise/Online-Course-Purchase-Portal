import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

export default function Cart() {
  const [items, setItems] = useState([]);

  const fetchCart = () => {
    API.get("/cart/").then((res) => setItems(res.data));
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const removeItem = async (id) => {
    await API.delete(`/cart/remove/${id}/`);
    fetchCart();
  };

  const clearCart = async () => {
    await API.post("/cart/clear/");
    fetchCart();
  };

  const placeOrder = async () => {
    const res = await API.post("/order/place/", { payment_status: "success" });
    alert("Order placed successfully!");
    fetchCart();
  };

  return (
    <div>
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        items.map((item) => (
          <div key={item.id}>
            <h4>{item.course.title}</h4>
            <button onClick={() => removeItem(item.id)}>Remove</button>
          </div>
        ))
      )}
      <button onClick={clearCart}>Clear Cart</button>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}
