import { useEffect, useState } from "react";

export default function Items({ token }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/items")
      .then(res => res.json())
      .then(data => setItems(data));
  }, []);

  const addToCart = async (itemId) => {
    await fetch("http://localhost:8080/carts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token
      },
      body: JSON.stringify({ itemId })
    });

    window.alert("Item added to cart");
  };

  const showCart = async () => {
    const res = await fetch("http://localhost:8080/carts", {
      headers: {
        Authorization: token
      }
    });

    const data = await res.json();

    if (!data || data.length === 0) {
      window.alert("Cart is empty");
      return;
    }

    const cart = data[0];

    const msg = cart.items
      .map(i => `cart_id: ${cart._id}, item_id: ${i.item}`)
      .join("\n");

    window.alert(msg);
  };

  const showOrders = async () => {
    const res = await fetch("http://localhost:8080/orders", {
      headers: {
        Authorization: token
      }
    });

    const data = await res.json();

    if (!data || data.length === 0) {
      window.alert("No orders");
      return;
    }

    const msg = data.map(o => o._id).join("\n");

    window.alert(msg);
  };

  const checkout = async () => {
    const res = await fetch("http://localhost:8080/carts", {
      headers: {
        Authorization: token
      }
    });

    const carts = await res.json();

    if (!carts || carts.length === 0) {
      window.alert("No cart found");
      return;
    }

    const cartId = carts[0]._id;

    await fetch("http://localhost:8080/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token
      },
      body: JSON.stringify({ cartId })
    });

    window.alert("Order successful");
  };

  return (
    <div className="container">
    <h2>Products</h2>

    <div className="top-bar">
      <button onClick={checkout}>Checkout</button>
      <button onClick={showCart}>Cart</button>
      <button onClick={showOrders}>Order History</button>
    </div>

    <div className="grid">
      {items.map(item => (
        <div
          key={item._id}
          className="card"
          onClick={() => addToCart(item._id)}
        >
          <img src={item.image} alt={item.name} />
          <h4>{item.name}</h4>
          <div>₹ {item.price}</div>
          <small>Click to add</small>
        </div>
      ))}
    </div>
  </div>
  );
}
