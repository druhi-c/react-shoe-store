import { useState } from "react";
import "./App.css";

const shoes = [
  { id: 1, name: "Campus Men's Sneakers", price: 50, image: "/images/shoe1.jpg" },
  { id: 2, name: "Campus Men's OG-03 Sneakers", price: 75, image: "/images/shoe2.jpg" },
  { id: 3, name: "White Casual Sneaker", price: 70, image: "/images/shoe3.jpg" },
  { id: 4, name: "MACTREE Men's Mid Top Ankle Boots", price: 90, image: "/images/shoe4.jpg" },
  { id: 5, name: "ASIAN Mens Thar-13 Sneaker", price: 120, image: "/images/shoe5.jpg" },
  { id: 6, name: "ASIAN Men's AIRWEAVE-02 Sports Shoes", price: 40, image: "/images/shoe6.jpg" },
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (shoe) => {
    const existing = cart.find((item) => item.id === shoe.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === shoe.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...shoe, quantity: 1 }]);
    }
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <nav className="navbar">
        <div className="logo">👟</div>
        <a href="#">Home</a>
        <a href="#">Categories</a>
        <a href="#">About Us</a>
      </nav>

      <div className="container">
        <div className="shoes">
          {shoes.map((shoe) => (
            <div className="shoe-card" key={shoe.id}>
              <img src={shoe.image} alt={shoe.name} />
              <div className="shoe-info">
                <h4>{shoe.name}</h4>
                <p>${shoe.price}</p>
                <button onClick={() => addToCart(shoe)}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart">
          <h3>Cart</h3>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-details">
                  <h5>{item.name}</h5>
                  <span>${item.price}</span>
                </div>
                <div className="qty">
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => addToCart(item)}>+</button>
                </div>
              </div>
            ))}
          </div>
          <h3 className="total">Total: ${total.toFixed(2)}</h3>
        </div>
      </div>
    </>
  );
}

export default App;