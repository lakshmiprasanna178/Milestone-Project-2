import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
    return (
        <div className="product-card">

            <Link
                to={`/product/${product.id}`}
                className="product-image-link"
            >
                <img
                    src={product.image}
                    alt={product.title}
                    className="product-image"
                />
            </Link>

            <div className="product-info">

                <h3 className="product-title">
                    {product.title}
                </h3>

                <p className="product-category">
                    {product.category}
                </p>

                <p className="product-rating">
                    ⭐ {product.rating.rate}
                    <span>
                        ({product.rating.count} reviews)
                    </span>
                </p>

                <h3 className="product-price">
                    ${product.price.toFixed(2)}
                </h3>

                <div className="product-buttons">

                    <Link
                        to={`/product/${product.id}`}
                        className="details-button"
                    >
                        View Details
                    </Link>

                    <button
                        className="add-button"
                        onClick={() => addToCart(product)}
                    >
                        Add to Cart
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductCard;