import { Link } from "react-router-dom";

function Cart({ cart, updateQuantity, removeFromCart }) {
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (cart.length === 0) {
        return (
            <div className="empty-cart">

                <h1>Your Cart is Empty</h1>

                <p>
                    You haven't added any products to your cart yet.
                </p>

                <Link to="/" className="continue-button">
                    Continue Shopping
                </Link>

            </div>
        );
    }

    return (
        <div className="cart-page">

            <h1>Shopping Cart</h1>

            <div className="cart-items">

                {cart.map((item) => (

                    <div className="cart-item" key={item.id}>

                        <img
                            src={item.image}
                            alt={item.title}
                            className="cart-image"
                        />

                        <div className="cart-item-info">

                            <h3>{item.title}</h3>

                            <p>
                                Price: ${item.price.toFixed(2)}
                            </p>

                            <p>
                                Item Total: $
                                {(item.price * item.quantity).toFixed(2)}
                            </p>

                            <div className="quantity-controls">

                                <button
                                    onClick={() =>
                                        updateQuantity(item.id, -1)
                                    }
                                >
                                    -
                                </button>

                                <span>{item.quantity}</span>

                                <button
                                    onClick={() =>
                                        updateQuantity(item.id, 1)
                                    }
                                >
                                    +
                                </button>

                            </div>

                            <button
                                className="remove-button"
                                onClick={() => removeFromCart(item.id)}
                            >
                                Remove
                            </button>

                        </div>

                    </div>

                ))}

            </div>

            <div className="cart-summary">

                <h2>
                    Grand Total: ${total.toFixed(2)}
                </h2>

                <Link to="/" className="continue-button">
                    Continue Shopping
                </Link>

            </div>

        </div>
    );
}

export default Cart;